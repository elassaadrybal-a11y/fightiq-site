"use client";

import Image from "next/image";
import Link from "next/link";
import MobileHeader from "./MobileHeader";
import HeroV2 from "./HeroV2";
import FeatureRows from "./FeatureRows";
import BeltCarousel from "./BeltCarousel";
import { fontVars } from "./homeFonts";
import { Eyebrow, Glow, HOME_CSS, NotifyButton, Reveal } from "./homeUi";

const STATS = [
  { big: "2", title: "Ways to analyse", body: "Your own sparring and your opponent's footage, in one app." },
  { big: "1", title: "Score per session", body: "Log a training session and get a score, so progress is something you can see." },
];

const INSIDE = ["Sparring analysis", "Opponent scan", "Training log with session scores", "Progress history on your profile", "Leaderboards"];

export default function MobileLanding() {
  return (
    <div className="hm relative overflow-x-clip bg-transparent text-[#7C3AED]" style={fontVars}>
      <style>{HOME_CSS}</style>
      <MobileHeader />

      {/* Top block */}
      <HeroV2 />

      {/* App features, Opal style */}
      <div className="relative">
        <Glow className="-left-[30vw] top-[20%] h-[70vh] w-[70vw]" strength={0.18} />
        <Glow className="-right-[30vw] top-[60%] h-[70vh] w-[70vw]" strength={0.18} />
        <FeatureRows />
      </div>

      {/* Belts (not in the app yet) */}
      <section className="relative py-20 md:py-28">
        <Glow className="left-1/2 top-1/3 h-[60vh] w-[90vw] -translate-x-1/2" strength={0.22} />
        <Reveal className="relative mx-auto max-w-[1240px] px-6 md:px-12">
          <Eyebrow>Coming soon</Eyebrow>
          <h2 className="mt-6 leading-[0.9]">
            <span className="hm-d text-[clamp(3.6rem,17vw,6.5rem)] md:text-[clamp(4.5rem,7vw,7rem)]">Earn</span>{" "}
            <span className="hm-s text-[clamp(2.6rem,12vw,4.5rem)] text-[#7C3AED] md:text-[clamp(3rem,4.8vw,4.8rem)]">your</span>{" "}
            <span className="hm-d text-[clamp(3.6rem,17vw,6.5rem)] md:text-[clamp(4.5rem,7vw,7rem)]">
              Belts<span className="text-[#7C3AED]">.</span>
            </span>
          </h2>
          <p className="mt-5 max-w-md text-[1.02rem] leading-relaxed text-[#2a1f45]/60">
            Hit milestones in your training and unlock championship belts, from gold to diamond.
          </p>
        </Reveal>
        <div className="relative mt-12">
          <BeltCarousel />
        </div>
      </section>

      {/* One app, stats and what's inside */}
      <section className="relative py-20 md:py-28">
        <Glow className="-right-[25vw] top-0 h-[70vh] w-[70vw]" strength={0.25} />
        <div className="relative mx-auto max-w-[1240px] px-6 md:px-12">
          <Reveal>
            <h2>
              <span className="hm-d block text-[clamp(3.6rem,17vw,6.5rem)] md:text-[clamp(4.5rem,7vw,7rem)]">One app.</span>
              <span className="hm-s mt-1 block text-[clamp(2.6rem,12vw,4.5rem)] text-[#7C3AED] md:text-[clamp(3rem,4.8vw,4.8rem)]">
                your whole game.
              </span>
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-14 md:grid-cols-[1fr_20rem] md:gap-20">
            <Reveal className="grid gap-0 sm:grid-cols-2">
              {STATS.map((s, i) => (
                <div
                  key={s.title}
                  className={`border-t border-[#7C3AED]/17 py-8 sm:pr-8 ${i > 0 ? "sm:border-l sm:pl-8" : ""}`}
                >
                  <div className="hm-d text-[6rem] leading-none text-[#7C3AED]">{s.big}</div>
                  <div className="mt-4 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-[#7C3AED]">{s.title}</div>
                  <p className="mt-3 max-w-xs text-[0.98rem] leading-relaxed text-[#2a1f45]/55">{s.body}</p>
                </div>
              ))}
            </Reveal>

            <Reveal>
              <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#2a1f45]/45">{"What's inside"}</h3>
              <ul className="mt-3">
                {INSIDE.map((item) => (
                  <li key={item} className="flex items-center gap-4 border-b border-[#7C3AED]/17 py-3.5 text-[0.98rem] text-[#7C3AED]">
                    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
                      <path d="M4 12.5l5 5L20 6.5" fill="none" stroke="#7C3AED" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Coming soon + final call to action */}
      <section className="relative pb-24 pt-16 md:pb-32 md:pt-24">
        <Glow className="-left-[20vw] bottom-0 h-[80vh] w-[80vw]" strength={0.35} />
        <Reveal className="relative mx-auto max-w-[1240px] px-6 md:px-12">
          <div className="flex h-16 w-16 items-center justify-center rounded-[1.1rem] border border-[#7C3AED]/14 bg-white shadow-[0_12px_32px_-12px_rgba(124,58,237,0.35)]">
            <Image src="/logo-small-purple.png" alt="" width={40} height={40} className="h-9 w-auto" />
          </div>
          <h2 className="mt-8 leading-[0.9]">
            <span className="hm-d block text-[clamp(3.6rem,17vw,6.5rem)] md:text-[clamp(5rem,8vw,8rem)]">Coming soon</span>
            <span className="hm-s text-[clamp(2.6rem,12vw,4.5rem)] text-[#7C3AED] md:text-[clamp(3.2rem,5.2vw,5.2rem)]">to</span>{" "}
            <span className="hm-d text-[clamp(3.6rem,17vw,6.5rem)] md:text-[clamp(5rem,8vw,8rem)]">
              iPhone<span className="text-[#7C3AED]">.</span>
            </span>
          </h2>
          <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-[#2a1f45]/60">
            {"Fight IQ is in the final stretch before launch. Leave your email and we'll tell you the day it lands."}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <NotifyButton />
            <Link href="/products" className="hm-link">
              Try a report now
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
