import Link from "next/link";
import { display, serif, sans } from "./homeFonts";

// Home page top block. Left-aligned, minimal.
// Colours: Onyx Black #01010D, Purple #a855f7 (deep #7c3aed, #3b0764), Tropical Mint #88F9C0.
// Fonts: Anton (tall condensed), Instrument Serif italic, Inter.


const FEATURES = ["Sparring analysis", "Opponent scanner", "Training score", "Team leaderboards"];

const CSS = `
.fh{position:relative;isolation:isolate;min-height:100svh;overflow:hidden;background:#01010D;color:#fff;font-family:var(--fh-sans)}
.fh-glow{position:absolute;inset:-10%;z-index:-2;pointer-events:none;filter:blur(40px);
  background:
    radial-gradient(55% 45% at 88% 30%, rgba(168,85,247,.50) 0%, rgba(91,33,182,.22) 45%, transparent 72%),
    radial-gradient(45% 35% at 105% 95%, rgba(124,58,237,.30) 0%, transparent 70%),
    radial-gradient(35% 30% at 0% 100%, rgba(136,249,192,.06) 0%, transparent 70%);
  animation:fhDrift 18s ease-in-out infinite alternate}
.fh::after{content:"";position:absolute;left:0;right:0;bottom:0;height:22vh;z-index:-1;pointer-events:none;background:linear-gradient(to bottom,rgba(1,1,13,0),#01010D)}
.fh-grain{position:absolute;inset:-50%;z-index:-1;pointer-events:none;opacity:.045;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.fh-in{position:relative;max-width:1240px;margin:0 auto;min-height:100svh;padding:8.5rem 24px 3rem;
  display:flex;flex-direction:column;justify-content:space-between;gap:3rem}
.fh-eyebrow{display:inline-flex;align-items:center;gap:.6rem;font-size:.72rem;font-weight:600;letter-spacing:.22em;text-transform:uppercase;color:rgba(255,255,255,.7)}
.fh-dot{width:7px;height:7px;border-radius:50%;background:#88F9C0;box-shadow:0 0 12px rgba(136,249,192,.8)}
.fh-h1{margin:1.4rem 0 0;font-weight:400;line-height:.86}
.fh-row{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:.18em}
.fh-d{font-family:var(--fh-display);font-size:clamp(5.6rem,27vw,12.5rem);letter-spacing:-.005em;text-transform:uppercase}
.fh-s{font-family:var(--fh-serif);font-style:italic;font-size:clamp(3.2rem,14vw,7rem);line-height:1;letter-spacing:-.01em;color:rgba(255,255,255,.92)}
.fh-mint{color:#88F9C0}
.fh-copy{margin-top:2rem;max-width:30rem}
.fh-lead{font-size:.95rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase;line-height:1.5}
.fh-sub{margin-top:.8rem;font-size:.95rem;line-height:1.6;color:rgba(255,255,255,.6)}
.fh-ctas{margin-top:2rem;display:flex;flex-wrap:wrap;align-items:center;gap:1.4rem}
.fh-btn{display:inline-flex;align-items:center;gap:.7rem;height:3.25rem;padding:0 1.6rem;border-radius:999px;background:#88F9C0;color:#01010D;font-weight:700;font-size:.9rem;letter-spacing:.06em;text-transform:uppercase;transition:transform .2s ease,box-shadow .2s ease}
.fh-btn:hover{transform:translateY(-1px);box-shadow:0 10px 30px -10px rgba(136,249,192,.6)}
.fh-link{font-size:.85rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.75);border-bottom:1px solid rgba(255,255,255,.25);padding-bottom:2px}
.fh-link:hover{color:#fff;border-color:#fff}
.fh-list{list-style:none;margin:0;padding:0;width:100%;max-width:17rem}
.fh-list li{display:flex;justify-content:space-between;gap:1rem;padding:.8rem 0;border-bottom:1px solid rgba(255,255,255,.14);font-size:.7rem;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.8)}
.fh-list li span:last-child{color:rgba(255,255,255,.35)}
.fh-side{display:flex;flex-direction:column;gap:1.2rem}
.fh-note{font-size:.68rem;font-weight:600;letter-spacing:.22em;text-transform:uppercase;color:rgba(255,255,255,.4)}
@keyframes fhDrift{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(-4%,3%,0) scale(1.08)}}
@media (min-width:900px){
  .fh-in{display:grid;grid-template-columns:minmax(0,1fr) 17rem;align-items:end;column-gap:4rem;padding:9rem 48px 4.5rem}
  .fh-d{font-size:clamp(7rem,10.5vw,10.5rem)}
  .fh-s{font-size:clamp(4rem,5.6vw,6rem)}
  .fh-copy{margin-top:1.8rem}
}
@media (prefers-reduced-motion:reduce){.fh-glow{animation:none}}
`;

export default function HeroV2() {
  return (
    <section
      className="fh"
      style={
        {
          "--fh-display": display.style.fontFamily,
          "--fh-serif": serif.style.fontFamily,
          "--fh-sans": sans.style.fontFamily,
        } as React.CSSProperties
      }
    >
      <style>{CSS}</style>
      <div className="fh-glow" aria-hidden="true" />
      <div className="fh-grain" aria-hidden="true" />

      <div className="fh-in">
        <div>
          <span className="fh-eyebrow">
            <span className="fh-dot" />
            AI boxing coach
          </span>

          <h1 className="fh-h1">
            <span className="fh-row">
              <span className="fh-d">Box</span>
              <span className="fh-s">with</span>
            </span>
            <span className="fh-row">
              <span className="fh-d">
                Insight<span className="fh-mint">.</span>
              </span>
            </span>
          </h1>

          <div className="fh-copy">
            <p className="fh-lead">Breaks down your sparring. Scouts your next opponent.</p>
            <p className="fh-sub">
              Upload a round and get a coach-level report in minutes. The full app is coming soon to iPhone.
            </p>
            <div className="fh-ctas">
              <Link href="/contact?topic=launch" className="fh-btn">
                Get notified
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link href="/products" className="fh-link">
                Try a report
              </Link>
            </div>
          </div>
        </div>

        <div className="fh-side">
          <p className="fh-note">Coming soon to the App Store</p>
          <ul className="fh-list">
            {FEATURES.map((f, i) => (
              <li key={f}>
                <span>{f}</span>
                <span>0{i + 1}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
