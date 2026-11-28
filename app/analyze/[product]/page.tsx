import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import MobileHeader from "../../components/mobile/MobileHeader";
import { PageShell } from "../../components/mobile/homeUi";
import Uploader from "./Uploader";

export const metadata: Metadata = { title: "Upload your footage", robots: { index: false, follow: false } };

export function generateStaticParams() {
  return [{ product: "sparring" }, { product: "opponent" }];
}

async function UploaderForProduct({ params }: { params: Promise<{ product: string }> }) {
  const { product } = await params;
  if (product !== "sparring" && product !== "opponent") notFound();
  return <Uploader product={product} />;
}

export default function AnalyzePage({ params }: { params: Promise<{ product: string }> }) {
  return (
    <>
      <MobileHeader />
      <main>
        <PageShell>
          <div className="mx-auto max-w-[1240px] px-6 pb-24 pt-36 md:px-12 md:pb-32 md:pt-44">
            <Suspense fallback={<p className="text-lg text-[#2a1f45]/60">Loading...</p>}>
              <UploaderForProduct params={params} />
            </Suspense>
          </div>
        </PageShell>
      </main>
    </>
  );
}
