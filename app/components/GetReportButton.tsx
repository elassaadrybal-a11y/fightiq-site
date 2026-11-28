"use client";

import { REPORT_PRICE } from "../pricing";
import { useState } from "react";

export default function GetReportButton({ orderId }: { orderId: string }) {
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [agreed, setAgreed] = useState(false);

  const go = async () => {
    if (!agreed) return;
    setState("loading");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, agreed: true }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error || "Checkout failed");
      window.location.href = data.url;
    } catch {
      setState("error");
    }
  };

  return (
    <>
      <label className="mb-5 flex items-start gap-3 text-left text-sm leading-relaxed text-[#2a1f45]/60">
        <input
          type="checkbox"
          checked={agreed}
          disabled={state === "loading"}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 accent-[#7C3AED]"
        />
        <span>
          I agree to the{" "}
          <a href="/terms" target="_blank" className="text-[#7C3AED] underline underline-offset-2">
            Terms
          </a>{" "}
          and{" "}
          <a href="/refunds" target="_blank" className="text-[#7C3AED] underline underline-offset-2">
            Refund Policy
          </a>
          . I ask for my analysis to start straight after payment, and I understand I lose my right of withdrawal once it has started.
        </span>
      </label>
      <button
        type="button"
        onClick={go}
        disabled={state === "loading" || !agreed}
        className="flex h-13 w-full items-center justify-center rounded-full bg-[#7C3AED] text-[0.9rem] font-bold uppercase tracking-[0.08em] text-white transition hover:shadow-[0_10px_30px_-10px_rgba(124,58,237,0.45)] disabled:opacity-35 disabled:hover:shadow-none"
      >
        {state === "loading" ? "Opening checkout..." : `Get your report \u00b7 ${REPORT_PRICE}`}
      </button>
      {state === "error" && <p className="mt-3 text-sm text-red-600">{"Checkout couldn't open. Try again in a moment."}</p>}
    </>
  );
}
