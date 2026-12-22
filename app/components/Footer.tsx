import Link from "next/link";
import { site } from "../site";
import { fontVars } from "./mobile/homeFonts";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/the-app", label: "The App" },
];

const head = "fq-dim text-[0.68rem] font-semibold uppercase tracking-[0.22em]";
const link = "fq-text text-[0.95rem] opacity-80 transition hover:opacity-100";

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden bg-transparent px-6 pb-[calc(env(safe-area-inset-bottom)+2.5rem)] pt-14 fq-head md:px-12"
      style={{ ...fontVars, fontFamily: "var(--fh-sans)" }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1/2 -right-1/4 h-[120%] w-[80%] rounded-full blur-[60px]"
        style={{ background: "radial-gradient(closest-side, rgba(139,92,246,0.12), transparent)" }}
      />
      <div className="relative mx-auto max-w-[1144px] fq-bt pt-12">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <Link href="/" aria-label={`${site.name} home`} className="inline-flex items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/fightiq-logo.png" alt={site.name} className="h-5 w-auto" />
            </Link>
            <p className="mt-5 text-[0.95rem] leading-relaxed fq-body">
              AI breakdowns of your sparring and your next opponent.
            </p>
            <Link
              href="/contact?topic=launch"
              className="mt-6 inline-flex h-11 items-center rounded-full bg-[#88F9C0] px-5 text-[0.78rem] font-bold uppercase tracking-[0.08em] text-[#01010D]"
            >
              Get notified
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-20">
            <nav aria-label="Footer">
              <p className={head}>Explore</p>
              <ul className="mt-4 space-y-3">
                {LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={link}>
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a href="/contact" className={link}>
                    Contact us
                  </a>
                </li>
              </ul>
            </nav>
            <div>
              <p className={head}>Get in touch</p>
              <ul className="mt-4 space-y-3">
                <li>
                  <a href="/contact" className={link}>
                    Send a message
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.contactEmail}`} className={link}>
                    {site.contactEmail}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 fq-dim text-[0.8rem] md:flex-row md:items-center md:justify-between">
          <p>{`© 2026 ${site.name}. All rights reserved.`}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="/terms" className="transition hover:opacity-100 hover:text-[var(--fq-head)]">
              Terms
            </a>
            <a href="/privacy" className="transition hover:opacity-100 hover:text-[var(--fq-head)]">
              Privacy
            </a>
            <a href="/refunds" className="transition hover:opacity-100 hover:text-[var(--fq-head)]">
              Refunds
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

