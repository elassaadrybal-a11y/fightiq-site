"use client";

import Image from "next/image";
import { Eyebrow, Glow, Reveal } from "./homeUi";

// Opal-style feature rows: a label, a big heading, a short paragraph,
// and the app screen on a tilted iPhone. Phone and text swap sides each row.
// The phone pictures are pre-rendered WebP files in /public/home (no 3D in the browser).

export type FeatureRow = {
  label: string;
  big: string;
  small: string;
  body: string;
  img: string;
  alt: string;
};

// Each picture is pre-rendered leaning one way: even rows lean right (phone on the right),
// odd rows lean left (phone on the left). Order: home, sparring (L), scanner (R), ranks (L).
const ROWS: FeatureRow[] = [
  {
    label: "Training Score",
    big: "Progress",
    small: "you can see.",
    body: "Log every session and watch your score climb week by week, with an AI insight on what to work on next.",
    img: "/home/phone-score.webp",
    alt: "Fight IQ app: home screen with training score",
  },
  {
    label: "Sparring Analysis",
    big: "Every round",
    small: "broken down.",
    body: "Upload your sparring and get a coach-level report: your strengths, the mistakes you keep repeating, key moments and drills to fix them.",
    img: "/home/phone-sparring.webp",
    alt: "Fight IQ app: sparring analysis report with fight rating",
  },
  {
    label: "Opponent Scanner",
    big: "Know them",
    small: "before the bell.",
    body: "Upload footage of your next opponent. Fight IQ maps their habits and openings, then hands you a game plan to beat them.",
    img: "/home/phone-scanner.webp",
    alt: "Fight IQ app: opponent report with distance preferences and combos",
  },
  {
    label: "Team Leaderboards",
    big: "Train",
    small: "with your team.",
    body: "Create a team with your gym, climb the leaderboard together and keep each other accountable.",
    img: "/home/phone-teams.webp",
    alt: "Fight IQ app: team leaderboard screen",
  },
];

export default function FeatureRows({ rows = ROWS }: { rows?: FeatureRow[] }) {
  return (
    <section className="relative py-10 md:py-20">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-24 px-6 md:gap-10 md:px-12">
        {rows.map((r, i) => {
          const phoneRight = i % 2 === 0;
          return (
            <div key={r.label} className="relative grid items-center gap-10 md:grid-cols-2 md:gap-16">
              <Reveal className={`relative z-10 ${phoneRight ? "md:order-1" : "md:order-2"}`}>
                <Eyebrow>{r.label}</Eyebrow>
                <h2 className="mt-6">
                  <span className="hm-d fq-head block text-[clamp(3.6rem,17vw,6.5rem)] md:text-[clamp(4.5rem,7vw,7rem)]">{r.big}</span>
                  <span className="hm-s mt-1 block text-[clamp(2.6rem,12vw,4.5rem)] fq-accent md:text-[clamp(3rem,4.8vw,4.8rem)]">
                    {r.small}
                  </span>
                </h2>
                <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed fq-body">{r.body}</p>
              </Reveal>

              <Reveal className={`relative ${phoneRight ? "md:order-2" : "md:order-1"}`}>
                <Glow className={`left-1/2 top-1/2 h-[90%] w-[110%] -translate-x-1/2 -translate-y-1/2`} strength={0.4} />
                {/* Phones: straight front shot */}
                <Image
                  src={r.img.replace("/phone-", "/phone-front-")}
                  alt={r.alt}
                  width={630}
                  height={1288}
                  sizes="75vw"
                  className="relative z-10 mx-auto h-auto w-[72%] max-w-[320px] md:hidden"
                  style={{
                    maskImage: "linear-gradient(to bottom, #000 70%, transparent 98%)",
                    WebkitMaskImage: "linear-gradient(to bottom, #000 70%, transparent 98%)",
                  }}
                />
                {/* Desktop: tilted phone (unchanged) */}
                <Image
                  src={r.img}
                  alt={r.alt}
                  width={767}
                  height={1245}
                  sizes="40vw"
                  className={`relative z-10 hidden h-auto w-[82%] max-w-[440px] ${phoneRight ? "ml-auto" : "mr-auto"} md:mx-auto md:block`}
                  style={{
                    maskImage: "linear-gradient(to bottom, #000 62%, transparent 98%)",
                    WebkitMaskImage: "linear-gradient(to bottom, #000 62%, transparent 98%)",
                  }}
                />
              </Reveal>
            </div>
          );
        })}
      </div>
    </section>
  );
}
