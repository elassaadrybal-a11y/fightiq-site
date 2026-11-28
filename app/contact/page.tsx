import type { Metadata } from "next";
import MobileHeader from "../components/mobile/MobileHeader";
import ContactForm from "./ContactForm";
import { site } from "../site";
import { D, Dot, Eyebrow, PageShell, Reveal, S } from "../components/mobile/homeUi";
import { H1_BIG, H1_SMALL } from "../components/mobile/homeType";

export const metadata: Metadata = {
  title: `Contact us | ${site.name}`,
};

export default function ContactPage() {
  return (
    <>
      <MobileHeader />
      <main>
        <PageShell>
          <section className="mx-auto grid max-w-[1240px] gap-12 px-6 pb-24 pt-36 md:grid-cols-[1fr_minmax(0,30rem)] md:gap-20 md:px-12 md:pb-32 md:pt-44">
            <Reveal>
              <Eyebrow>Contact</Eyebrow>
              <h1 className="mt-6 leading-[0.9]">
                <D className={`block ${H1_BIG}`}>Get</D>
                <S className={H1_SMALL}>in</S>{" "}
                <D className={H1_BIG}>
                  Touch<Dot />
                </D>
              </h1>
              <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-[#2a1f45]/60">
                {"Questions, feedback or launch updates. Send us a message and we'll get back to you by email."}
              </p>
              <div className="mt-10 max-w-xs border-t border-[#7C3AED]/17 pt-5">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#2a1f45]/45">Or email us directly</p>
                <a href={`mailto:${site.contactEmail}`} className="mt-2 inline-block break-all text-[1rem] text-[#7C3AED] underline-offset-4 hover:underline">
                  {site.contactEmail}
                </a>
              </div>
            </Reveal>
            <Reveal>
              <ContactForm />
            </Reveal>
          </section>
        </PageShell>
      </main>
    </>
  );
}
