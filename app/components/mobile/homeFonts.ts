import { Anton, Instrument_Serif, Inter } from "next/font/google";

// Fonts for the home page: tall condensed headlines, italic serif accents, clean sans for text.
export const display = Anton({ weight: "400", subsets: ["latin"], display: "swap" });
export const serif = Instrument_Serif({ weight: "400", style: "italic", subsets: ["latin"], display: "swap" });
export const sans = Inter({ subsets: ["latin"], display: "swap" });

// Put these on the page wrapper so every block can use var(--fh-display) etc.
export const fontVars = {
  "--fh-display": display.style.fontFamily,
  "--fh-serif": serif.style.fontFamily,
  "--fh-sans": sans.style.fontFamily,
} as React.CSSProperties;

