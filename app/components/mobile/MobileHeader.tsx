"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "../../site";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/the-app", label: "The App" },
];

const contactHref = "/contact";

export default function MobileHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-[calc(env(safe-area-inset-top)+12px)] md:pt-5">
      <div className="mx-auto max-w-5xl rounded-[28px] border border-[#7C3AED]/14 bg-white/75 shadow-[0_8px_30px_-12px_rgba(60,30,120,0.25)] backdrop-blur-xl">
        <div className="flex h-14 items-center justify-between pl-5 pr-2 md:h-16 md:pr-3">
          <Link href="/" onClick={close} aria-label={`${site.name} home`} className="flex items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/fightiq-purple.png" alt={site.name} className="h-7 w-auto" />
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-full px-4 py-2 text-sm transition hover:bg-[#7C3AED]/10 hover:text-[#7C3AED] ${
                  pathname === l.href ? "text-[#7C3AED]" : "text-[#2a1f45]/65"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <a href={contactHref} className="ml-2 rounded-full bg-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white">
              Contact us
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-11 w-11 items-center justify-center rounded-full md:hidden"
          >
            <span className="relative block h-3.5 w-6">
              <span className={`absolute left-0 h-0.5 w-6 rounded bg-[#7C3AED] transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-0.5 w-6 rounded bg-[#7C3AED] transition-opacity duration-200 ${open ? "opacity-0" : "opacity-100"}`} />
              <span className={`absolute left-0 h-0.5 w-6 rounded bg-[#7C3AED] transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>

        {open && (
          <nav id="mobile-menu" className="border-t border-[#7C3AED]/14 px-3 pb-3 pt-2 md:hidden" aria-label="Mobile">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} onClick={close} className="block rounded-2xl px-3 py-3 text-lg text-[#7C3AED] active:bg-[#7C3AED]/10">
                {l.label}
              </Link>
            ))}
            <a href={contactHref} onClick={close} className="mt-2 flex h-12 items-center justify-center rounded-full bg-[#7C3AED] text-base font-semibold text-white">
              Contact us
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
