"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { OpponentReport, SparringReport } from "./Reports";
import BuyButton from "./BuyButton";
import { D, Dot, H1_BIG, H1_SMALL, H2_BIG, H2_SMALL, Eyebrow, PageHero, PageShell, Reveal, S } from "../components/mobile/homeUi";

const CHECKOUT_OPEN = process.env.NEXT_PUBLIC_CHECKOUT_ENABLED === "true";

type ProductId = "sparring" | "opponent";

type Product = {
  id: ProductId;
  label: string;
  title: string;
  text: string;
  points: string[];
  glow: string;
};

const PRODUCTS: Product[] = [
  {
    id: "sparring",
    label: "Sparring Analysis",
    title: "Break down your own rounds",
    text: "Upload your sparring footage and get a coach-style breakdown of your strengths, habits and recurring mistakes.",
    points: ["Strengths and weaknesses", "Round-by-round breakdown", "Drills built from your footage"],
    glow: "#a855f7",
  },
  {
    id: "opponent",
    label: "Opponent Scanner",
    title: "Scout your next opponent",
    text: "Upload footage of your next opponent and get a scouting report you can train against.",
    points: ["Tendencies and habits", "Openings to exploit", "A game plan and counters"],
    glow: "#7c3aed",
  },
];

/* ---------- Small bits ---------- */

function Check() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
      <path d="M4 12.5l5 5L20 6.5" fill="none" stroke="#7C3AED" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ProductIcon({ id }: { id: ProductId }) {
  if (id === "sparring") {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="#7C3AED" strokeWidth="1.8" />
        <path d="M10 9.5v5l4.5-2.5z" fill="#7C3AED" />
      </svg>
    );
  }
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="7.5" fill="none" stroke="#7C3AED" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="2.5" fill="#7C3AED" />
      <path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4" stroke="#7C3AED" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/* ---------- Product cards ---------- */

function ProductCard({ p, onSample }: { p: Product; onSample: (id: ProductId) => void }) {
  return (
    <div
      className="relative h-full overflow-hidden rounded-[1.75rem] border border-[#7C3AED]/14 bg-white shadow-[0_12px_32px_-16px_rgba(60,30,120,0.18)] p-7 md:p-9"
      style={{ backgroundImage: `radial-gradient(70% 55% at 0% 0%, ${p.glow}30 0%, transparent 70%)` }}
    >
      <div
        className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#7C3AED]/14 bg-[#7C3AED]/[0.06]"
        style={{ boxShadow: `0 0 40px ${p.glow}55` }}
      >
        <ProductIcon id={p.id} />
      </div>
      <p className="mt-7 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#2a1f45]/55">{p.label}</p>
      <h3 className="hm-d mt-3 text-[clamp(2.4rem,11vw,3.4rem)]">{p.title}</h3>
      <p className="mt-4 text-[1rem] leading-relaxed text-[#2a1f45]/60">{p.text}</p>
      <ul className="mt-6">
        {p.points.map((pt) => (
          <li key={pt} className="flex items-center gap-3 border-b border-[#7C3AED]/14 py-3 text-[0.98rem] text-[#7C3AED]">
            <Check />
            {pt}
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <BuyButton product={p.id} />
        <button
          type="button"
          onClick={() => onSample(p.id)}
          className="mt-3 flex h-13 w-full items-center justify-center rounded-full border border-[#7C3AED]/21 text-[0.85rem] font-semibold uppercase tracking-[0.08em] text-[#7C3AED] transition hover:bg-[#7C3AED]/[0.07] active:bg-[#7C3AED]/10"
        >
          See a sample report
        </button>
      </div>
    </div>
  );
}

/* ---------- Report preview with "show more" ---------- */

function ReportPreview({ children }: { children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="relative">
      <div className={expanded ? "" : "max-h-[1100px] overflow-hidden"}>{children}</div>
      {!expanded && (
        <div className="absolute inset-x-0 bottom-0 flex h-48 items-end justify-center bg-linear-to-b from-transparent to-[#F5F5F5] pb-2">
          <button type="button" onClick={() => setExpanded(true)} className="hm-btn">
            Show the full report
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------- Page ---------- */

export default function ProductsView() {
  const [tab, setTab] = useState<ProductId>("sparring");

  const showSample = (id: ProductId) => {
    setTab(id);
    document.getElementById("sample")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <PageShell>
      <PageHero
        eyebrow="Products"
        title={
          <>
            <D className={`block ${H1_BIG}`}>Try it</D>
            <S className={H1_SMALL}>on your own</S>{" "}
            <D className={H1_BIG}>
              Footage<Dot />
            </D>
          </>
        }
        text="Pick a report, upload your clip and see exactly what Fight IQ finds."
      />

      {/* Products */}
      <section className="mx-auto max-w-[1240px] px-6 pb-6 md:px-12">
        <div className="grid gap-5 md:grid-cols-2">
          {PRODUCTS.map((p) => (
            <Reveal key={p.id} className="h-full">
              <ProductCard p={p} onSample={showSample} />
            </Reveal>
          ))}
        </div>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-[#2a1f45]/40">
          Reports are generated by AI from your footage. They support your training and do not replace a qualified coach.
        </p>
      </section>

      {/* See what you get */}
      <section id="sample" className="mx-auto max-w-[1240px] scroll-mt-24 px-6 py-20 md:px-12 md:py-28">
        <Reveal>
          <Eyebrow>See what you get</Eyebrow>
          <h2 className="mt-6 leading-[0.9]">
            <D className={H2_BIG}>The full</D> <S className={H2_SMALL}>report.</S>
          </h2>
          <p className="mt-5 max-w-md text-[1.02rem] leading-relaxed text-[#2a1f45]/60">
            An example of each report, shown exactly as it appears in the app.
          </p>
        </Reveal>

        <div className="mt-10 max-w-xl">
          <div className="flex w-full max-w-sm rounded-full border border-[#7C3AED]/14 bg-[#7C3AED]/[0.06] p-1" role="tablist">
            {PRODUCTS.map((p) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={tab === p.id}
                onClick={() => setTab(p.id)}
                className={`flex-1 rounded-full py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] transition ${
                  tab === p.id ? "bg-[#7C3AED] text-white" : "text-[#2a1f45]/60"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className="mt-6">
            <ReportPreview key={tab}>{tab === "sparring" ? <SparringReport /> : <OpponentReport />}</ReportPreview>
          </div>
        </div>
      </section>

      {/* Final call to action */}
      <section className="relative mx-auto max-w-[1240px] px-6 pb-24 pt-4 md:px-12 md:pb-32">
        <Reveal>
          <h2 className="leading-[0.9]">
            <D className={`block ${H2_BIG}`}>Ready</D>
            <S className={H2_SMALL}>when</S>{" "}
            <D className={H2_BIG}>
              You are<Dot />
            </D>
          </h2>
          <p className="mt-5 max-w-md text-[1.02rem] leading-relaxed text-[#2a1f45]/60">
            {CHECKOUT_OPEN
              ? "Upload your footage, check out, and get your full report. Got a question first? Send us a message."
              : "Got a question about the reports? Send us a message."}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            {CHECKOUT_OPEN && (
              <>
                <Link href="/analyze/sparring" className="hm-btn">
                  Analyse my sparring
                </Link>
                <Link
                  href="/analyze/opponent"
                  className="inline-flex h-13 items-center rounded-full border border-[#7C3AED]/21 px-6 text-[0.85rem] font-semibold uppercase tracking-[0.08em] text-[#7C3AED] transition hover:bg-[#7C3AED]/[0.07]"
                >
                  Scan an opponent
                </Link>
              </>
            )}
            <Link href="/contact" className={CHECKOUT_OPEN ? "hm-link ml-2" : "hm-btn"}>
              Contact us
            </Link>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}
