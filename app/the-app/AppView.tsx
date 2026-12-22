"use client";

import Link from "next/link";
import FeatureRows, { type FeatureRow } from "../components/mobile/FeatureRows";
import { D, Dot, Glow, H1_BIG, H1_SMALL, H2_BIG, H2_SMALL, NotifyButton, PageHero, PageShell, Reveal, S } from "../components/mobile/homeUi";

// Phone pictures lean right on even rows and left on odd rows (see FeatureRows). Order: home, sparring, scanner, ranks, timeline.
const SCREENS: FeatureRow[] = [
  {
    label: "Dashboard",
    big: "Your training",
    small: "at a glance.",
    body: "Log sessions and see the score for each one, so you know whether the work is adding up.",
    img: "/home/phone-score.webp",
    alt: "Fight IQ app: dashboard with training score",
  },
  {
    label: "Sparring Analysis",
    big: "Every round",
    small: "broken down.",
    body: "Upload a spar and get a coach-style breakdown of your strengths, habits and mistakes.",
    img: "/home/phone-sparring.webp",
    alt: "Fight IQ app: sparring analysis report with fight rating",
  },
  {
    label: "Opponent Scanner",
    big: "Know them",
    small: "before the bell.",
    body: "Upload your next opponent's footage and get a scouting report you can train against.",
    img: "/home/phone-scanner.webp",
    alt: "Fight IQ app: opponent report with distance preferences and combos",
  },
  {
    label: "Leaderboard Teams",
    big: "Train together,",
    small: "compete together.",
    body: "Create a team with other fighters. Your team ranks everyone by their training score, so you always know who's putting in the work.",
    img: "/home/phone-teams.webp",
    alt: "Fight IQ app: team leaderboard screen",
  },
  {
    label: "Timeline",
    big: "See how",
    small: "far you've come.",
    body: "Every training session, sparring report and opponent scan lives in one timeline, so you can follow your progress.",
    img: "/home/phone-profile.webp",
    alt: "Fight IQ app: timeline of training sessions, sparring and scans",
  },
];

export default function AppView() {
  return (
    <PageShell dark>
      <PageHero
        eyebrow="The App"
        title={
          <>
            <D className={H1_BIG}>Inside</D>{" "}
            <S className={H1_SMALL}>fight</S>
            <D className={`block ${H1_BIG}`}>
              IQ<Dot />
            </D>
          </>
        }
        text="A look at the main screens of the app, coming soon to iPhone."
      >
        <NotifyButton />
        <Link href="/products" className="hm-link">
          Try a report now
        </Link>
      </PageHero>

      <FeatureRows rows={SCREENS} />

      <section className="relative mx-auto max-w-[1240px] px-6 pb-24 pt-16 md:px-12 md:pb-32 md:pt-24">
        <Glow className="-left-[20vw] bottom-0 h-[70vh] w-[80vw]" strength={0.3} />
        <Reveal className="relative">
          <h2 className="leading-[0.9]">
            <D className={`block ${H2_BIG}`}>Coming soon</D>
            <S className={H2_SMALL}>to</S>{" "}
            <D className={H2_BIG}>
              iPhone<Dot />
            </D>
          </h2>
          <p className="mt-5 max-w-md text-[1.02rem] leading-relaxed fq-body">
            {"Leave your email and we'll tell you the day Fight IQ lands on the App Store."}
          </p>
          <div className="mt-8">
            <NotifyButton />
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}
