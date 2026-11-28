"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { OpponentReport, SparringReport, toOpponentData, toSparringData, type ReportAction } from "../../products/Reports";
import GetReportButton from "../../components/GetReportButton";
import type { PublicOrder } from "../../lib/orders";
import { REPORT_PRICE } from "../../pricing";
import { D, Dot, Eyebrow, Reveal, S } from "../../components/mobile/homeUi";
import { H1_BIG, H1_SMALL } from "../../components/mobile/homeType";

const LABELS: Record<string, string> = { sparring: "Sparring Analysis", opponent: "Opponent Scanner" };

// Printing: hide the site header and buttons, keep the dark colours, no page margins
const PRINT_CSS =
  "@media print{@page{margin:0}html,body,main{background:#F5F5F5!important}header,footer,.fiq-noprint{display:none!important}main{padding:0!important}*{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}}";

// Three-line headline: BIG / italic + BIG.
function Title({ top, small, bottom }: { top: string; small: string; bottom: string }) {
  return (
    <h1 className="leading-[0.9]">
      <D className={`block ${H1_BIG}`}>{top}</D>
      <S className={H1_SMALL}>{small}</S>{" "}
      <D className={H1_BIG}>
        {bottom}
        <Dot />
      </D>
    </h1>
  );
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-[#2a1f45]/60">{children}</p>;
}

const CARD = "rounded-[1.75rem] border border-[#7C3AED]/14 bg-white shadow-[0_12px_32px_-16px_rgba(60,30,120,0.18)] p-6 md:p-8";

function FullReport({ order }: { order: PublicOrder }) {
  const [shareLabel, setShareLabel] = useState("Share Report");
  const isOpponent = order.product === "opponent";
  const title = isOpponent ? "Fight IQ - Opponent Intelligence Report" : "Fight IQ - Sparring Analysis";

  const download = () => {
    // The browser's print window has "Save as PDF"; the title becomes the file name
    const previous = document.title;
    document.title = title;
    window.print();
    document.title = previous;
  };

  const share = async () => {
    const url = window.location.href.split("?")[0];
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setShareLabel("Link copied");
      setTimeout(() => setShareLabel("Share Report"), 2500);
    } catch {
      // closed the share sheet, nothing to do
    }
  };

  const actions: ReportAction[] = [
    { label: "Download PDF", icon: "download", onClick: download },
    { label: shareLabel, icon: "share", onClick: share },
    { label: "Back To Fight IQ", icon: "home", href: "/" },
  ];

  return (
    <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,36rem)] md:gap-16">
      <style>{PRINT_CSS}</style>
      <div className="fiq-noprint">
        <div className="md:sticky md:top-36">
          <Eyebrow>Report ready</Eyebrow>
          <div className="mt-6">
            <Title top="Your" small="full" bottom="Report" />
          </div>
          <Lead>Your report stays at this link. Bookmark it to come back any time, or save it as a PDF.</Lead>
        </div>
      </div>
      <div className="-mx-6 sm:mx-0">
        {isOpponent ? (
          <OpponentReport data={toOpponentData(order.report, order.personDescription, order.completedAt)} actions={actions} edge />
        ) : (
          <SparringReport data={toSparringData(order.analysis, order.completedAt)} actions={actions} edge />
        )}
      </div>
    </div>
  );
}

export default function OrderView({ initial }: { initial: PublicOrder }) {
  const [order, setOrder] = useState(initial);
  const label = LABELS[order.product] ?? "report";
  const working = order.status === "queued" || order.status === "processing";

  // While the analysis runs, check for updates every few seconds
  useEffect(() => {
    if (!working) return;
    const timer = setInterval(async () => {
      try {
        const res = await fetch(`/api/orders/${order.id}`, { cache: "no-store" });
        if (res.ok) setOrder(await res.json());
      } catch {
        // try again on the next tick
      }
    }, 4000);
    return () => clearInterval(timer);
  }, [working, order.id]);

  if (order.status === "awaiting_upload") {
    return (
      <Reveal>
        <Eyebrow>{label}</Eyebrow>
        <div className="mt-6">
          <Title top="Upload" small="didn't" bottom="Finish" />
        </div>
        <Lead>Start again and keep the page open until the upload reaches 100%.</Lead>
        <Link href={`/analyze/${order.product}`} className="hm-btn mt-8">
          Upload again
        </Link>
      </Reveal>
    );
  }

  if (order.status === "uploaded") {
    return (
      <div className="grid gap-12 md:grid-cols-[1fr_minmax(0,30rem)] md:gap-20">
        <Reveal>
          <Eyebrow>Footage uploaded</Eyebrow>
          <div className="mt-6">
            <Title top="Ready" small="to" bottom="Analyse" />
          </div>
          <Lead>{`Your clip is in. Get your ${label} and the analysis starts straight after payment.`}</Lead>
        </Reveal>
        <Reveal>
          <div className={CARD}>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#2a1f45]/55">{label}</p>
            <p className="hm-d mt-3 text-[4.5rem] leading-none">{REPORT_PRICE}</p>
            <p className="mt-2 text-sm text-[#2a1f45]/50">One-time payment for this report</p>
            <div className="my-6 h-px bg-[#7C3AED]/10" />
            <GetReportButton orderId={order.id} />
            <p className="mt-4 text-sm leading-relaxed text-[#2a1f45]/45">
              {"If you don't continue, the footage is deleted automatically within 24 hours."}
            </p>
          </div>
        </Reveal>
      </div>
    );
  }

  if (working) {
    const pct = Math.max(5, Math.min(100, order.progress || 5));
    return (
      <div className="grid gap-12 md:grid-cols-[1fr_minmax(0,30rem)] md:gap-20">
        <Reveal>
          <Eyebrow>Payment confirmed</Eyebrow>
          <div className="mt-6">
            <Title top="Analysing" small="your" bottom="Footage" />
          </div>
          <Lead>This usually takes a few minutes. You can keep this page open or come back to this link later.</Lead>
        </Reveal>
        <Reveal>
          <div className={CARD}>
            <div className="flex items-end justify-between">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#2a1f45]/55">{label}</p>
              <p className="hm-d text-[3rem] leading-none">{`${pct}%`}</p>
            </div>
            <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-[#7C3AED]/10">
              <div className="h-full rounded-full bg-[#7C3AED] transition-all duration-700" style={{ width: `${pct}%` }} />
            </div>
            <ul className="mt-6">
              {["Footage received", "Watching every round", "Writing your report"].map((step, i) => {
                const done = pct >= [20, 45, 80][i];
                return (
                  <li key={step} className="flex items-center gap-3 border-b border-[#7C3AED]/14 py-3 text-[0.95rem]">
                    <span className={`h-2 w-2 rounded-full ${done ? "bg-[#7C3AED]" : "bg-white/20"}`} />
                    <span className={done ? "text-[#7C3AED]" : "text-[#2a1f45]/45"}>{step}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    );
  }

  if (order.status === "complete") return <FullReport order={order} />;

  return (
    <Reveal>
      <Eyebrow>Analysis failed</Eyebrow>
      <div className="mt-6">
        <Title top="Something" small="went" bottom="Wrong" />
      </div>
      <Lead>{"We couldn't finish this analysis. Send us a message and we'll sort it out or refund you."}</Lead>
      <a href={`/contact?topic=order&order=${order.id}`} className="hm-btn mt-8">
        Contact us
      </a>
    </Reveal>
  );
}
