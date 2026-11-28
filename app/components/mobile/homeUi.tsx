"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { fontVars } from "./homeFonts";

// Shared pieces for the home page blocks (same look as the top block).
// Colours: Onyx Black #01010D, Purple #a855f7 (deep #7c3aed, #3b0764), Tropical Mint #88F9C0.

export const HOME_CSS = `
.hm{font-family:var(--fh-sans)}
.hm-d{font-family:var(--fh-display);font-weight:400;text-transform:uppercase;letter-spacing:-.005em;line-height:.9}
.hm-s{font-family:var(--fh-serif);font-style:italic;font-weight:400;letter-spacing:-.01em;line-height:1}
.hm-eyebrow{display:inline-flex;align-items:center;gap:.6rem;border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:.45rem .95rem;
  font-size:.68rem;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:rgba(255,255,255,.7);background:rgba(255,255,255,.03)}
.hm-dot{width:6px;height:6px;border-radius:50%;background:#88F9C0;box-shadow:0 0 10px rgba(136,249,192,.8)}
.hm-btn{display:inline-flex;align-items:center;gap:.7rem;height:3.25rem;padding:0 1.6rem;border-radius:999px;background:#88F9C0;color:#01010D;
  font-weight:700;font-size:.9rem;letter-spacing:.06em;text-transform:uppercase;transition:transform .2s ease,box-shadow .2s ease}
.hm-btn:hover{transform:translateY(-1px);box-shadow:0 10px 30px -10px rgba(136,249,192,.6)}
.hm-link{font-size:.85rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.75);
  border-bottom:1px solid rgba(255,255,255,.25);padding-bottom:2px}
.hm-link:hover{color:#fff;border-color:#fff}
.hm-glow{position:absolute;pointer-events:none;border-radius:50%;filter:blur(60px);z-index:0}
`;

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${shown ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"} ${className}`}
    >
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="hm-eyebrow">
      <span className="hm-dot" />
      {children}
    </span>
  );
}

export function NotifyButton() {
  return (
    <Link href="/contact?topic=launch" className="hm-btn">
      Get notified
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </Link>
  );
}

// Soft indigo light, used behind blocks so the whole page reads as one background
export function Glow({ className = "", strength = 0.35 }: { className?: string; strength?: number }) {
  return (
    <div
      aria-hidden="true"
      className={`hm-glow ${className}`}
      style={{ background: `radial-gradient(closest-side, rgba(168,85,247,${strength}), transparent)` }}
    />
  );
}

// Big condensed word(s) and the italic serif accent used in every headline
export function D({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`hm-d ${className}`}>{children}</span>;
}
export function S({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`hm-s text-white/90 ${className}`}>{children}</span>;
}
export function Dot() {
  return <span className="text-[#88F9C0]">.</span>;
}

// Frame for the inner pages: same background, glow and fonts as the home page
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="hm relative min-h-svh overflow-x-clip bg-[#01010D] text-white" style={fontVars}>
      <style>{HOME_CSS}</style>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[100svh] overflow-hidden">
        <div
          className="absolute -inset-[10%] blur-[40px]"
          style={{
            background:
              "radial-gradient(55% 45% at 88% 25%, rgba(168,85,247,.42) 0%, rgba(91,33,182,.18) 45%, transparent 72%), radial-gradient(35% 30% at 0% 90%, rgba(136,249,192,.05) 0%, transparent 70%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-[30vh] bg-linear-to-b from-transparent to-[#01010D]" />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

// Left-aligned page opener: label, headline, short text, optional buttons
export function PageHero({ eyebrow, title, text, children }: { eyebrow: string; title: ReactNode; text: ReactNode; children?: ReactNode }) {
  return (
    <section className="mx-auto max-w-[1240px] px-6 pb-14 pt-36 md:px-12 md:pb-20 md:pt-44">
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-6 leading-[0.9]">{title}</h1>
        <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-white/60">{text}</p>
        {children && <div className="mt-8 flex flex-wrap items-center gap-6">{children}</div>}
      </Reveal>
    </section>
  );
}

// Headline sizes live in homeType.ts so server pages can use them too
export { H1_BIG, H1_SMALL, H2_BIG, H2_SMALL } from "./homeType";
