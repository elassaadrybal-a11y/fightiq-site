import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import MobileHeader from "../../components/mobile/MobileHeader";
import { db } from "../../lib/firebaseAdmin";
import { isOrderId, publicOrder } from "../../lib/orders";
import { getStripe } from "../../lib/stripe";
import OrderView from "./OrderView";
import { display, mono, sans } from "../../products/fonts";
import { D, Dot, PageShell, S } from "../../components/mobile/homeUi";
import { H1_BIG, H1_SMALL } from "../../components/mobile/homeType";

export const metadata: Metadata = { title: "Your order", robots: { index: false, follow: false } };

function NotFound() {
  return (
    <div>
      <h1 className="leading-[0.9]">
        <D className={`block ${H1_BIG}`}>Order</D>
        <S className={H1_SMALL}>not</S>{" "}
        <D className={H1_BIG}>
          Found<Dot />
        </D>
      </h1>
      <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-[#2a1f45]/60">This link doesn&apos;t match an order.</p>
      <Link href="/products" className="hm-btn mt-8">
        Back to products
      </Link>
    </div>
  );
}

async function OrderContent({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await connection(); // always run on request, never prerendered
  const { id } = await params;
  const sp = await searchParams;
  const sessionId = typeof sp.session_id === "string" ? sp.session_id : "";
  if (!isOrderId(id)) return <NotFound />;

  const ref = db().collection("web_orders").doc(id);
  let snap = await ref.get();
  if (!snap.exists) return <NotFound />;

  // Back from Stripe: confirm the payment and start the analysis
  if (sessionId && snap.data()?.status === "uploaded") {
    try {
      const session = await getStripe().checkout.sessions.retrieve(sessionId);
      if (session.payment_status === "paid" && session.metadata?.orderId === id) {
        await db().runTransaction(async (tx) => {
          const current = await tx.get(ref);
          if (current.data()?.status === "uploaded") {
            tx.update(ref, {
              status: "queued",
              paid: true,
              email: session.customer_details?.email ?? "",
              stripeSessionId: session.id,
              paidAt: FieldValue.serverTimestamp(),
            });
          }
        });
        snap = await ref.get();
      }
    } catch (err) {
      console.error("Payment check failed", err);
    }
  }

  return <OrderView initial={publicOrder(id, snap.data() ?? {})} />;
}

export default function OrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <>
      <Suspense fallback={null}>
        <MobileHeader />
      </Suspense>
      <main className={`${display.variable} ${sans.variable} ${mono.variable}`}>
        <PageShell>
          <div className="mx-auto max-w-[1240px] px-6 pb-24 pt-36 md:px-12 md:pb-32 md:pt-44">
            <Suspense fallback={<p className="text-lg text-[#2a1f45]/60">Loading your order...</p>}>
              <OrderContent params={params} searchParams={searchParams} />
            </Suspense>
          </div>
        </PageShell>
      </main>
    </>
  );
}
