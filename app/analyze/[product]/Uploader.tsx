"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ref, uploadBytesResumable } from "firebase/storage";
import { getClientStorage } from "../../lib/firebaseClient";
import { D, Dot, Eyebrow, Reveal, S } from "../../components/mobile/homeUi";
import { H1_BIG, H1_SMALL } from "../../components/mobile/homeType";

const MAX_BYTES = 500 * 1024 * 1024;

const COPY = {
  sparring: {
    label: "Sparring Analysis",
    word: "Sparring",
    question: "Which fighter are you?",
    placeholder: "e.g. red gloves, black shorts",
  },
  opponent: {
    label: "Opponent Scanner",
    word: "Opponent",
    question: "Which fighter should we scout?",
    placeholder: "e.g. orange shorts",
  },
};

const STEPS = ["Upload your clip", "Pay once for your report", "Get your report at a private link"];

export default function Uploader({ product }: { product: "sparring" | "opponent" }) {
  const router = useRouter();
  const copy = COPY[product];
  const [file, setFile] = useState<File | null>(null);
  const [desc, setDesc] = useState("");
  const [consent, setConsent] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [pct, setPct] = useState(0);
  const [error, setError] = useState("");

  const canStart = !!file && consent && desc.trim().length >= 2 && !uploading;

  const start = async () => {
    if (!file) return;
    if (file.size > MAX_BYTES) {
      setError("That video is over 500 MB. Trim it to the rounds you want analysed and try again.");
      return;
    }
    setError("");
    setUploading(true);
    setPct(0);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product, personDescription: desc }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not start the upload.");

      await new Promise<void>((resolve, reject) => {
        const task = uploadBytesResumable(ref(getClientStorage(), data.uploadPath), file, {
          contentType: file.type && file.type.startsWith("video/") ? file.type : "video/mp4",
        });
        task.on(
          "state_changed",
          (s) => setPct(Math.round((s.bytesTransferred / s.totalBytes) * 100)),
          reject,
          () => resolve(),
        );
      });

      const done = await fetch(`/api/orders/${data.orderId}/uploaded`, { method: "POST" });
      if (!done.ok) {
        const info = await done.json().catch(() => ({}));
        throw new Error(info.error || "The upload finished but couldn't be confirmed.");
      }
      router.push(`/order/${data.orderId}`);
    } catch (e) {
      setUploading(false);
      setError(e instanceof Error && e.message ? e.message : "The upload failed. Check your connection and try again.");
    }
  };

  return (
    <div className="grid gap-12 md:grid-cols-[1fr_minmax(0,32rem)] md:gap-20">
      <Reveal>
        <Eyebrow>{copy.label}</Eyebrow>
        <h1 className="mt-6 leading-[0.9]">
          <D className={`block ${H1_BIG}`}>Upload</D>
          <S className={H1_SMALL}>your</S>{" "}
          <D className={H1_BIG}>
            {copy.word}
            <Dot />
          </D>
        </h1>
        <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-white/60">
          {"Upload first, pay only when you're happy to get the report."}
        </p>
        <ol className="mt-10 max-w-sm">
          {STEPS.map((step, i) => (
            <li key={step} className="flex items-center gap-4 border-b border-white/12 py-3.5">
              <span className="hm-d w-6 text-[1.4rem] text-[#88F9C0]">{i + 1}</span>
              <span className="text-[0.95rem] text-white/80">{step}</span>
            </li>
          ))}
        </ol>
        <Link href="/products" className="hm-link mt-10 inline-block">
          Back to products
        </Link>
      </Reveal>

      <Reveal>
        <div className="space-y-6 rounded-[1.75rem] border border-white/10 bg-white/[0.025] p-6 md:p-8">
          <label
            className={`flex min-h-44 cursor-pointer flex-col items-start justify-center rounded-3xl border border-dashed p-6 transition ${
              file ? "border-[#88F9C0]/60 bg-[#88F9C0]/[0.05]" : "border-white/20 hover:border-white/40"
            }`}
          >
            <input
              type="file"
              accept="video/*"
              className="sr-only"
              disabled={uploading}
              onChange={(e) => {
                setError("");
                setFile(e.target.files?.[0] ?? null);
              }}
            />
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-full ${file ? "bg-[#88F9C0] text-[#01010D]" : "bg-white/[0.07] text-white"}`}
            >
              {file ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 12.5l5 5L20 6.5" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 16V4M6 10l6-6 6 6M4 20h16" />
                </svg>
              )}
            </span>
            {file ? (
              <>
                <span className="mt-4 break-all text-base font-semibold">{file.name}</span>
                <span className="mt-1 text-sm text-white/50">{`${(file.size / (1024 * 1024)).toFixed(0)} MB · tap to change`}</span>
              </>
            ) : (
              <>
                <span className="mt-4 text-base font-semibold">Choose a video</span>
                <span className="mt-1 text-sm text-white/50">A few rounds is plenty. Up to 500 MB.</span>
              </>
            )}
          </label>

          <div>
            <label htmlFor="desc" className="block text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-white/55">
              {copy.question}
            </label>
            <input
              id="desc"
              type="text"
              maxLength={100}
              value={desc}
              disabled={uploading}
              onChange={(e) => setDesc(e.target.value)}
              placeholder={copy.placeholder}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-base text-white placeholder:text-white/30 focus:border-[#a855f7]/70 focus:outline-none"
            />
          </div>

          <label className="flex items-start gap-3 text-sm leading-relaxed text-white/60">
            <input
              type="checkbox"
              checked={consent}
              disabled={uploading}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 accent-[#88F9C0]"
            />
            <span>
              I have permission from the people in this video to upload it. The footage is deleted once the report is made, or after 24 hours if
              no report is bought.
            </span>
          </label>

          {uploading ? (
            <div>
              <div className="flex justify-between text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-white/70">
                <span>Uploading</span>
                <span>{pct}%</span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-[#88F9C0] transition-all" style={{ width: `${pct}%` }} />
              </div>
              <p className="mt-3 text-sm text-white/50">Keep this page open until it finishes.</p>
            </div>
          ) : (
            <button
              type="button"
              onClick={start}
              disabled={!canStart}
              className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-[#88F9C0] text-[0.9rem] font-bold uppercase tracking-[0.08em] text-[#01010D] transition hover:shadow-[0_10px_30px_-10px_rgba(136,249,192,0.6)] disabled:opacity-35 disabled:hover:shadow-none"
            >
              Upload
            </button>
          )}

          {error && <p className="text-sm text-red-300">{error}</p>}
        </div>
      </Reveal>
    </div>
  );
}
