"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

// "Earn your belts": one belt in the middle, the next and previous ones faded at the sides.
// Swipe or scroll sideways (arrows on desktop). All belts are drawn at the same size.
// Belts 11 and 12 (Platinum, Diamond) are extra tiers that are not in the app yet.

type Belt = { id: number; name: string; min: number; glow: string };

const BELTS: Belt[] = [
  { id: 1, name: "Rookie", min: 0, glow: "#9a6a3a" },
  { id: 2, name: "Iron", min: 3, glow: "#8f98ad" },
  { id: 3, name: "Bronze", min: 8, glow: "#d98a3d" },
  { id: 4, name: "Silver", min: 15, glow: "#bcd3ee" },
  { id: 5, name: "Gold", min: 25, glow: "#f2c14e" },
  { id: 6, name: "Emerald", min: 40, glow: "#2fd28b" },
  { id: 7, name: "Sapphire", min: 60, glow: "#4a7bff" },
  { id: 8, name: "Ruby", min: 85, glow: "#ff3b57" },
  { id: 9, name: "Amethyst", min: 120, glow: "#a05cff" },
  { id: 10, name: "Obsidian", min: 160, glow: "#d8c9ff" },
  { id: 11, name: "Platinum", min: 220, glow: "#9fd4ff" },
  { id: 12, name: "Diamond", min: 300, glow: "#b9ecff" },
];

const START = 4; // Gold in the middle to begin with
const MINT = "#88F9C0";

export default function BeltCarousel() {
  const scroller = useRef<HTMLDivElement>(null);
  const slides = useRef<(HTMLDivElement | null)[]>([]);
  const raf = useRef(0);
  const [sel, setSel] = useState(START);

  const step = () => slides.current[0]?.offsetWidth ?? 1;

  const update = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const c = el.scrollLeft / step();
    slides.current.forEach((s, i) => {
      if (!s) return;
      const ad = Math.abs(i - c);
      s.style.opacity = String(ad < 1 ? 1 - ad * 0.62 : Math.max(0.12, 0.38 - (ad - 1) * 0.26));
    });
    setSel(Math.max(0, Math.min(BELTS.length - 1, Math.round(c))));
  }, []);

  const goTo = useCallback((i: number, smooth = true) => {
    const k = Math.max(0, Math.min(BELTS.length - 1, i));
    scroller.current?.scrollTo({ left: k * step(), behavior: smooth ? "smooth" : "auto" });
  }, []);

  useEffect(() => {
    goTo(START, false);
    update();
    const onResize = () => goTo(START, false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [goTo, update]);

  const b = BELTS[sel];

  return (
    <div className="relative mx-auto max-w-[1240px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[34%] h-[70%] w-[min(90%,720px)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[80px] transition-[background] duration-700"
        style={{ background: `radial-gradient(closest-side, ${b.glow}50, transparent)` }}
      />

      <div
        ref={scroller}
        onScroll={() => {
          cancelAnimationFrame(raf.current);
          raf.current = requestAnimationFrame(update);
        }}
        className="belt-scroll relative flex snap-x snap-mandatory overflow-x-auto"
        style={{
          scrollbarWidth: "none",
          WebkitMaskImage: "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
          maskImage: "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
        }}
      >
        <div className="shrink-0 basis-[calc((100%-min(88vw,600px))/2)]" aria-hidden="true" />
        {BELTS.map((belt, i) => (
          <div
            key={belt.id}
            ref={(n) => {
              slides.current[i] = n;
            }}
            onClick={() => goTo(i)}
            className="w-[min(88vw,600px)] shrink-0 cursor-pointer snap-center"
          >
            <Image
              src={`/belts/tier${belt.id}.webp`}
              alt={`${belt.name} belt`}
              width={1300}
              height={790}
              sizes="(max-width: 768px) 88vw, 600px"
              draggable={false}
              priority={i === START}
              className="h-auto w-full select-none"
            />
          </div>
        ))}
        <div className="shrink-0 basis-[calc((100%-min(88vw,600px))/2)]" aria-hidden="true" />
      </div>
      <style>{`.belt-scroll::-webkit-scrollbar{display:none}`}</style>

      <div className="relative mt-2 flex items-center justify-center gap-5 px-6 md:gap-8">
        <button
          type="button"
          aria-label="Previous belt"
          onClick={() => goTo(sel - 1)}
          disabled={sel === 0}
          className="fq-panel fq-head hidden h-11 w-11 items-center justify-center rounded-full transition hover:bg-white/10 disabled:opacity-30 md:flex"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 6l-6 6 6 6" /></svg>
        </button>

        <div className="min-w-[14rem] text-center">
          <p className="fq-dim text-[0.7rem] font-semibold uppercase tracking-[0.22em]">
            Belt {b.id} of {BELTS.length}
          </p>
          <h3 className="hm-d fq-head mt-2 text-[clamp(2.6rem,10vw,4rem)] leading-[0.95]">{b.name}</h3>
          <p className="mt-3 text-[0.95rem]" style={{ color: MINT }}>
            {b.min === 0 ? "Where every fighter starts" : `Unlocked at ${b.min} sessions`}
          </p>
        </div>

        <button
          type="button"
          aria-label="Next belt"
          onClick={() => goTo(sel + 1)}
          disabled={sel === BELTS.length - 1}
          className="fq-panel fq-head hidden h-11 w-11 items-center justify-center rounded-full transition hover:bg-white/10 disabled:opacity-30 md:flex"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
        </button>
      </div>

      <div className="relative mt-6 flex justify-center gap-2">
        {BELTS.map((belt, i) => (
          <button
            key={belt.id}
            type="button"
            aria-label={belt.name}
            onClick={() => goTo(i)}
            className="h-1.5 rounded-full transition-all"
            style={{ width: i === sel ? 22 : 6, background: i === sel ? MINT : "rgba(255,255,255,0.18)" }}
          />
        ))}
      </div>
    </div>
  );
}
