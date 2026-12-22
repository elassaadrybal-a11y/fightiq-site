"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { fontVars } from "./homeFonts";

// Shared pieces for the home page blocks (same look as the top block).
// Colours: paper white #F5F5F5 with grain, purple #7C3AED.

export const HOME_CSS = `
.hm{font-family:var(--fh-sans)}
.hm-d{font-family:var(--fh-display);font-weight:400;text-transform:uppercase;letter-spacing:-.005em;line-height:.9}
.hm-s{font-family:var(--fh-serif);font-style:italic;font-weight:400;letter-spacing:-.01em;line-height:1}
.hm-eyebrow{display:inline-flex;align-items:center;gap:.6rem;border:1px solid var(--fq-eb-line);border-radius:999px;padding:.45rem .95rem;
  font-size:.68rem;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--fq-eb-text);background:var(--fq-eb-bg)}
.hm-btn{display:inline-flex;align-items:center;gap:.7rem;height:3.25rem;padding:0 1.6rem;border-radius:999px;background:#7C3AED;color:#fff;
  font-weight:700;font-size:.9rem;letter-spacing:.06em;text-transform:uppercase;transition:transform .2s ease,box-shadow .2s ease}
.hm-notify{background:#88F9C0;color:#01010D}
.hm-notify:hover{box-shadow:0 10px 30px -10px rgba(136,249,192,.7)!important}
.hm-btn:hover{transform:translateY(-1px);box-shadow:0 10px 30px -10px rgba(124,58,237,.45)}
.hm-link{font-size:.85rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--fq-text);
  border-bottom:1px solid var(--fq-line);padding-bottom:2px}
.hm-link:hover{color:var(--fq-accent-text);border-color:var(--fq-accent)}
.hm-glow{position:absolute;pointer-events:none;border-radius:50%;filter:blur(60px);z-index:0;opacity:var(--fq-glow-o,1)}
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
      {children}
    </span>
  );
}

export function NotifyButton() {
  return (
    <Link href="/contact?topic=launch" className="hm-btn hm-notify">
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
      style={{ background: `radial-gradient(closest-side, rgba(168,85,247,${strength * 0.35}), transparent)` }}
    />
  );
}

// Big condensed word(s) and the italic serif accent used in every headline
export function D({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`hm-d fq-head ${className}`}>{children}</span>;
}
export function S({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`hm-s fq-accent ${className}`}>{children}</span>;
}
export function Dot() {
  return <span className="fq-accent">.</span>;
}

// Frame for the inner pages: same background, glow and fonts as the home page.
// dark = the app look (near-black purple, white text). Pages not converted yet stay light.
export function PageShell({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div className={`hm relative min-h-svh overflow-x-clip bg-transparent fq-head ${dark ? "fq-dark" : ""}`} style={fontVars}>
      <style>{HOME_CSS}</style>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[100svh] overflow-hidden">
        <div
          className="absolute -inset-[10%] blur-[40px] [mask-image:linear-gradient(to_bottom,#000_40%,transparent_90%)]"
          style={{
            background: dark
              ? "radial-gradient(60% 50% at 85% 8%, rgba(124,58,237,.38) 0%, rgba(124,58,237,.12) 45%, transparent 72%), radial-gradient(40% 35% at 0% 40%, rgba(124,58,237,.14) 0%, transparent 70%)"
              : "radial-gradient(55% 45% at 88% 25%, rgba(168,85,247,.14) 0%, rgba(124,58,237,.05) 45%, transparent 72%)",
          }}
        />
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
        <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed fq-body">{text}</p>
        {children && <div className="mt-8 flex flex-wrap items-center gap-6">{children}</div>}
      </Reveal>
    </section>
  );
}

// Headline sizes live in homeType.ts so server pages can use them too
export { H1_BIG, H1_SMALL, H2_BIG, H2_SMALL } from "./homeType";

