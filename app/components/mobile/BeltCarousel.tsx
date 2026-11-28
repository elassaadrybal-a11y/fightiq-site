import { useId, type ReactNode } from "react";

// Championship belts for the "Earn your belts" block.
// Every belt is built from its own parts: plate shape, centre stone, engraving,
// side plates, strap finish and a topper, so no two look alike.

type Plate = "octagon" | "shield" | "round" | "rosette" | "hex" | "oval" | "cushion";
type Stone = "oval" | "brilliant" | "emerald" | "pear" | "marquise" | "trillion";
type Engrave = "laurel" | "rays" | "filigree" | "stars";
type Side = "rect" | "shield" | "oval" | "diamond";
type Strap = "stitch" | "studs" | "tooled" | "weave";
type Topper = "crown" | "wings" | "star" | "none";

type Belt = {
  name: string;
  metal: [string, string, string]; // light, mid, dark
  gem: [string, string]; // light, dark
  strap: [string, string]; // top, bottom
  glow: string;
  plate: Plate;
  stone: Stone;
  engrave: Engrave;
  side: Side;
  strapStyle: Strap;
  topper: Topper;
};

const BELTS: Belt[] = [
  { name: "Diamond Belt", metal: ["#ffffff", "#cfd8e3", "#6b7785"], gem: ["#e0f7ff", "#5ccff5"], strap: ["#1f2937", "#090c12"], glow: "#7dd3fc", plate: "rosette", stone: "brilliant", engrave: "rays", side: "shield", strapStyle: "stitch", topper: "crown" },
  { name: "Gold Belt", metal: ["#fff6c2", "#f5c542", "#9a6a08"], gem: ["#fecaca", "#b91c1c"], strap: ["#1c1917", "#080706"], glow: "#facc15", plate: "octagon", stone: "oval", engrave: "laurel", side: "rect", strapStyle: "studs", topper: "wings" },
  { name: "Amethyst Belt", metal: ["#f5ebff", "#c084fc", "#5b1a91"], gem: ["#f3e8ff", "#7e22ce"], strap: ["#2e1065", "#10031f"], glow: "#a855f7", plate: "hex", stone: "emerald", engrave: "filigree", side: "diamond", strapStyle: "tooled", topper: "star" },
  { name: "Emerald Belt", metal: ["#fff6c2", "#e8b931", "#7f5306"], gem: ["#d1fae5", "#047857"], strap: ["#064e3b", "#011a14"], glow: "#10b981", plate: "shield", stone: "emerald", engrave: "laurel", side: "oval", strapStyle: "weave", topper: "crown" },
  { name: "Ruby Belt", metal: ["#ffffff", "#e2e8f0", "#7c8798"], gem: ["#ffe4e6", "#be123c"], strap: ["#4c0519", "#1a0208"], glow: "#f43f5e", plate: "round", stone: "pear", engrave: "rays", side: "shield", strapStyle: "stitch", topper: "wings" },
  { name: "Sapphire Belt", metal: ["#f0f9ff", "#93c5fd", "#1e3a8a"], gem: ["#dbeafe", "#1d4ed8"], strap: ["#172554", "#070c26"], glow: "#3b82f6", plate: "oval", stone: "brilliant", engrave: "stars", side: "rect", strapStyle: "studs", topper: "star" },
  { name: "Rose Gold Belt", metal: ["#fff1f2", "#f4a5ae", "#a3525d"], gem: ["#ffffff", "#fb7185"], strap: ["#3f1d24", "#14070a"], glow: "#fb7185", plate: "rosette", stone: "pear", engrave: "filigree", side: "oval", strapStyle: "tooled", topper: "none" },
  { name: "Topaz Belt", metal: ["#fff8d6", "#fbbf24", "#a54a06"], gem: ["#fef3c7", "#ea580c"], strap: ["#431407", "#160501"], glow: "#f97316", plate: "octagon", stone: "trillion", engrave: "rays", side: "diamond", strapStyle: "stitch", topper: "crown" },
  { name: "Platinum Belt", metal: ["#ffffff", "#d4d4d8", "#63636b"], gem: ["#eef2ff", "#6366f1"], strap: ["#18181b", "#050506"], glow: "#a5b4fc", plate: "cushion", stone: "brilliant", engrave: "laurel", side: "shield", strapStyle: "weave", topper: "wings" },
  { name: "Obsidian Belt", metal: ["#b4b4bd", "#3f3f46", "#050507"], gem: ["#ede9fe", "#5b21b6"], strap: ["#0b0b0f", "#000000"], glow: "#8b5cf6", plate: "hex", stone: "marquise", engrave: "rays", side: "rect", strapStyle: "studs", topper: "none" },
  { name: "Aquamarine Belt", metal: ["#ffffff", "#ccfbf1", "#4b8d86"], gem: ["#ccfbf1", "#0d9488"], strap: ["#042f2e", "#010f0e"], glow: "#2dd4bf", plate: "oval", stone: "oval", engrave: "filigree", side: "diamond", strapStyle: "stitch", topper: "star" },
  { name: "Black Gold Belt", metal: ["#fff3b0", "#d4a017", "#5c3d00"], gem: ["#f5f5f5", "#18181b"], strap: ["#0a0a0a", "#000000"], glow: "#eab308", plate: "shield", stone: "emerald", engrave: "laurel", side: "oval", strapStyle: "tooled", topper: "crown" },
];

/* ---------------- shapes ---------------- */

// Rounded sine/cosine: the server and the browser compute these slightly
// differently in the last decimals, which React flags as a mismatch.
const cos = (a: number) => Math.round(Math.cos(a) * 1e6) / 1e6;
const sin = (a: number) => Math.round(Math.sin(a) * 1e6) / 1e6;

const CX = 120;
const CY = 80;

const poly = (pts: [number, number][]) => "M" + pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join(" L") + " Z";
const ellipse = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx} ${cy} a${rx} ${ry} 0 1 0 ${rx * 2} 0 a${rx} ${ry} 0 1 0 ${-rx * 2} 0 Z`;

function platePath(p: Plate): string {
  switch (p) {
    case "octagon":
      return "M120 16 L161 31 L173 80 L161 129 L120 144 L79 129 L67 80 L79 31 Z";
    case "shield":
      return "M120 14 C138 22 156 24 170 22 C174 62 168 96 154 116 C142 132 130 140 120 146 C110 140 98 132 86 116 C72 96 66 62 70 22 C84 24 102 22 120 14 Z";
    case "round":
      return ellipse(CX, CY, 60, 62);
    case "oval":
      return ellipse(CX, CY, 52, 66);
    case "hex": {
      const pts: [number, number][] = [];
      for (let i = 0; i < 6; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 3;
        pts.push([CX + cos(a) * 58, CY + sin(a) * 68]);
      }
      return poly(pts);
    }
    case "rosette": {
      const pts: [number, number][] = [];
      for (let i = 0; i < 160; i++) {
        const a = (i / 160) * Math.PI * 2;
        const r = 1 + 0.06 * cos(a * 14);
        pts.push([CX + cos(a) * 56 * r, CY + sin(a) * 64 * r]);
      }
      return poly(pts);
    }
    case "cushion":
      return "M90 16 L150 16 Q172 16 172 38 L172 122 Q172 144 150 144 L90 144 Q68 144 68 122 L68 38 Q68 16 90 16 Z";
  }
}

// scale a shape around the plate centre
const inset = (s: number) => `translate(${CX} ${CY}) scale(${s}) translate(${-CX} ${-CY})`;

function sidePath(kind: Side, x: number, y: number): string {
  const w = 26;
  const h = 38;
  const l = x - w / 2;
  const t = y - h / 2;
  switch (kind) {
    case "rect":
      return `M${l + 6} ${t} L${l + w - 6} ${t} Q${l + w} ${t} ${l + w} ${t + 6} L${l + w} ${t + h - 6} Q${l + w} ${t + h} ${l + w - 6} ${t + h} L${l + 6} ${t + h} Q${l} ${t + h} ${l} ${t + h - 6} L${l} ${t + 6} Q${l} ${t} ${l + 6} ${t} Z`;
    case "shield":
      return `M${x} ${t} L${l + w} ${t + 5} Q${l + w} ${t + h - 10} ${x} ${t + h} Q${l} ${t + h - 10} ${l} ${t + 5} Z`;
    case "oval":
      return ellipse(x, y, w / 2, h / 2);
    case "diamond":
      return poly([
        [x, t - 2],
        [l + w + 2, y],
        [x, t + h + 2],
        [l - 2, y],
      ]);
  }
}

/* ---------------- centre stones ---------------- */

function StoneArt({ kind, fill, rim }: { kind: Stone; fill: string; rim: string }) {
  const facet = { fill: "none", stroke: "#ffffff", strokeOpacity: 0.45, strokeWidth: 0.8 } as const;
  const prongs = (pts: [number, number][]) =>
    pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.1} fill={rim} stroke="#00000055" strokeWidth={0.5} />);

  switch (kind) {
    case "oval":
      return (
        <g>
          <ellipse cx={CX} cy={CY} rx={17} ry={21} fill="none" stroke={rim} strokeWidth={3.5} />
          <ellipse cx={CX} cy={CY} rx={15} ry={19} fill={fill} />
          <ellipse cx={CX - 5} cy={CY - 8} rx={5} ry={7} fill="#ffffff" opacity={0.55} transform={`rotate(-20 ${CX - 5} ${CY - 8})`} />
          <ellipse cx={CX + 6} cy={CY + 10} rx={4} ry={2.5} fill="#ffffff" opacity={0.18} />
        </g>
      );
    case "brilliant": {
      const rim8: [number, number][] = [];
      const table: [number, number][] = [];
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        rim8.push([CX + cos(a) * 18, CY + sin(a) * 18]);
        table.push([CX + cos(a) * 8.5, CY + sin(a) * 8.5]);
      }
      return (
        <g>
          <circle cx={CX} cy={CY} r={19.5} fill={fill} stroke={rim} strokeWidth={2.4} />
          <path d={poly(table)} {...facet} />
          {table.map(([x, y], i) => (
            <path key={i} d={`M${x} ${y} L${rim8[i][0]} ${rim8[i][1]} M${x} ${y} L${rim8[(i + 1) % 8][0]} ${rim8[(i + 1) % 8][1]}`} {...facet} />
          ))}
          <path d={`M${CX - 7} ${CY - 6} L${CX - 1} ${CY - 9} L${CX - 4} ${CY - 2} Z`} fill="#ffffff" opacity={0.8} />
          {prongs([
            [CX, CY - 20],
            [CX + 20, CY],
            [CX, CY + 20],
            [CX - 20, CY],
          ])}
        </g>
      );
    }
    case "emerald": {
      const step = (w: number, h: number, c: number) =>
        poly([
          [CX - w + c, CY - h],
          [CX + w - c, CY - h],
          [CX + w, CY - h + c],
          [CX + w, CY + h - c],
          [CX + w - c, CY + h],
          [CX - w + c, CY + h],
          [CX - w, CY + h - c],
          [CX - w, CY - h + c],
        ]);
      return (
        <g>
          <path d={step(17, 22, 6)} fill={fill} stroke={rim} strokeWidth={2.6} strokeLinejoin="round" />
          <path d={step(12, 17, 4.5)} {...facet} />
          <path d={step(7, 12, 3)} {...facet} />
          <path d={`M${CX - 17} ${CY - 16} L${CX - 7} ${CY - 9} M${CX + 17} ${CY - 16} L${CX + 7} ${CY - 9} M${CX - 17} ${CY + 16} L${CX - 7} ${CY + 9} M${CX + 17} ${CY + 16} L${CX + 7} ${CY + 9}`} {...facet} />
          <rect x={CX - 9} y={CY - 13} width={5} height={10} fill="#ffffff" opacity={0.5} />
          {prongs([
            [CX - 13, CY - 20],
            [CX + 13, CY - 20],
            [CX + 13, CY + 20],
            [CX - 13, CY + 20],
          ])}
        </g>
      );
    }
    case "pear":
      return (
        <g>
          <path d="M120 54 C133 68 140 82 138 93 C136 103 128 108 120 108 C112 108 104 103 102 93 C100 82 107 68 120 54 Z" fill={fill} stroke={rim} strokeWidth={2.6} />
          <path d="M120 62 L120 100 M108 88 L120 74 L132 88 M106 96 L120 100 L134 96 M120 74 L113 62" {...facet} />
          <path d="M112 74 C114 68 117 64 120 61 C118 68 116 74 113 80 Z" fill="#ffffff" opacity={0.65} />
          {prongs([
            [120, 53],
            [139, 95],
            [101, 95],
          ])}
        </g>
      );
    case "marquise":
      return (
        <g>
          <path d="M120 52 Q146 80 120 108 Q94 80 120 52 Z" fill={fill} stroke={rim} strokeWidth={2.6} />
          <path d="M120 52 L120 108 M108 80 L132 80 M120 64 L111 80 L120 96 L129 80 Z" {...facet} />
          <path d="M114 66 Q116 60 120 56 Q118 66 116 74 Z" fill="#ffffff" opacity={0.65} />
          {prongs([
            [120, 51],
            [120, 109],
          ])}
        </g>
      );
    case "trillion":
      return (
        <g>
          <path d="M120 56 Q123 56 141 96 Q142 100 138 100 L102 100 Q98 100 99 96 Q117 56 120 56 Z" fill={fill} stroke={rim} strokeWidth={2.6} strokeLinejoin="round" />
          <path d="M120 70 L130 92 L110 92 Z M120 56 L120 70 M141 98 L130 92 M99 98 L110 92" {...facet} />
          <path d="M115 72 L120 62 L118 78 Z" fill="#ffffff" opacity={0.7} />
          {prongs([
            [120, 55],
            [141, 99],
            [99, 99],
          ])}
        </g>
      );
  }
}

/* ---------------- engraving on the plate face ---------------- */

function Engraving({ kind, light, dark }: { kind: Engrave; light: string; dark: string }) {
  // each mark is drawn twice, dark then light, slightly offset, so it looks cut into the metal
  const twice = (node: (color: string, dy: number) => ReactNode) => (
    <>
      <g opacity={0.55}>{node(dark, 0.7)}</g>
      <g opacity={0.75}>{node(light, 0)}</g>
    </>
  );
  switch (kind) {
    case "laurel":
      return twice((c, dy) => (
        <g transform={`translate(0 ${dy})`} fill={c}>
          {[-1, 1].map((side) =>
            Array.from({ length: 9 }, (_, i) => {
              const a = Math.PI / 2 + side * (0.45 + i * 0.27);
              const x = CX + cos(a) * 33;
              const y = CY + sin(a) * 39;
              const rot = (a * 180) / Math.PI + (side > 0 ? 125 : 55);
              return <ellipse key={`${side}${i}`} cx={x} cy={y} rx={1.7} ry={4.4} transform={`rotate(${rot} ${x} ${y})`} />;
            }),
          )}
        </g>
      ));
    case "rays":
      return twice((c, dy) => (
        <g transform={`translate(0 ${dy})`} stroke={c} strokeWidth={0.7}>
          {Array.from({ length: 48 }, (_, i) => {
            const a = (i / 48) * Math.PI * 2;
            return <line key={i} x1={CX + cos(a) * 26} y1={CY + sin(a) * 30} x2={CX + cos(a) * 46} y2={CY + sin(a) * 54} />;
          })}
        </g>
      ));
    case "filigree":
      return twice((c, dy) => (
        <g transform={`translate(0 ${dy})`} fill="none" stroke={c} strokeWidth={0.9} strokeLinecap="round">
          {[0, 90, 180, 270].map((r) => (
            <g key={r} transform={`rotate(${r} ${CX} ${CY})`}>
              <path d="M120 44 C128 42 134 48 130 53 C127 57 121 54 123 50 M120 44 C112 42 106 48 110 53 C113 57 119 54 117 50" />
              <circle cx={120} cy={41} r={1.3} fill={c} stroke="none" />
            </g>
          ))}
          {[45, 135, 225, 315].map((r) => (
            <path key={r} transform={`rotate(${r} ${CX} ${CY})`} d="M120 48 Q123 42 120 36 Q117 42 120 48" />
          ))}
        </g>
      ));
    case "stars":
      return twice((c, dy) => (
        <g transform={`translate(0 ${dy})`} fill={c}>
          {Array.from({ length: 10 }, (_, i) => {
            const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
            const x = CX + cos(a) * 36;
            const y = CY + sin(a) * 42;
            const s = i % 2 ? 2.2 : 3.4;
            return <path key={i} d={`M${x} ${y - s} L${x + s * 0.3} ${y - s * 0.3} L${x + s} ${y} L${x + s * 0.3} ${y + s * 0.3} L${x} ${y + s} L${x - s * 0.3} ${y + s * 0.3} L${x - s} ${y} L${x - s * 0.3} ${y - s * 0.3} Z`} />;
          })}
        </g>
      ));
  }
}

/* ---------------- toppers ---------------- */

function TopperArt({ kind, metal, dark, gem, light }: { kind: Topper; metal: string; dark: string; gem: string; light: string }) {
  if (kind === "crown")
    return (
      <g>
        <path d="M101 22 L104 4 L112 14 L120 -2 L128 14 L136 4 L139 22 Z" fill={metal} stroke={dark} strokeWidth={1.2} strokeLinejoin="round" />
        <path d="M101 22 L139 22 L138 27 L102 27 Z" fill={metal} stroke={dark} strokeWidth={1} />
        <path d="M105 18 L112 17 M128 17 L135 18" stroke={light} strokeWidth={0.8} opacity={0.7} />
        {[
          [104, 4],
          [120, -2],
          [136, 4],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r={2.4} fill={gem} stroke={dark} strokeWidth={0.6} />
        ))}
        <circle cx={120} cy={13} r={2.6} fill={gem} />
      </g>
    );
  if (kind === "star")
    return (
      <g>
        <path d="M120 -4 L125 8 L138 9 L128 17 L131 30 L120 23 L109 30 L112 17 L102 9 L115 8 Z" fill={metal} stroke={dark} strokeWidth={1.2} strokeLinejoin="round" />
        <path d="M120 2 L123 10 L120 20 L117 10 Z" fill={light} opacity={0.6} />
        <circle cx={120} cy={14} r={2.4} fill={gem} />
      </g>
    );
  if (kind === "wings") {
    const wing = (
      <g fill={metal} stroke={dark} strokeWidth={1} strokeLinejoin="round">
        <path d="M78 58 C66 44 50 34 30 30 C42 38 50 44 56 50 C44 46 34 46 24 48 C38 52 48 56 58 62 C48 62 40 64 32 68 C46 70 58 70 74 68 Z" />
        <path d="M74 60 C62 52 50 46 38 42 M72 64 C60 60 48 58 36 58" fill="none" stroke={light} strokeOpacity={0.6} strokeWidth={0.8} />
      </g>
    );
    return (
      <g>
        {wing}
        <g transform="translate(240 0) scale(-1 1)">{wing}</g>
      </g>
    );
  }
  return null;
}

/* ---------------- strap finishes ---------------- */

function StrapFinish({ kind, light, mid, id }: { kind: Strap; light: string; mid: string; id: (n: string) => string }) {
  if (kind === "stitch")
    return (
      <g fill="none" stroke={light} strokeOpacity={0.5} strokeWidth={1} strokeDasharray="3 3">
        <path d="M8 68 Q120 53 232 68" />
        <path d="M8 92 Q120 107 232 92" />
      </g>
    );
  if (kind === "studs")
    return (
      <g>
        {[14, 24, 210, 220].map((x) => (
          <g key={x}>
            <circle cx={x} cy={80} r={2.6} fill={mid} />
            <circle cx={x - 0.8} cy={79.2} r={0.9} fill="#fff" opacity={0.8} />
          </g>
        ))}
        <g fill="none" stroke={light} strokeOpacity={0.35} strokeWidth={0.8} strokeDasharray="2 3">
          <path d="M8 69 Q120 54 232 69" />
          <path d="M8 91 Q120 106 232 91" />
        </g>
      </g>
    );
  if (kind === "tooled")
    return (
      <g clipPath={`url(#${id("strapClip")})`} opacity={0.35}>
        {Array.from({ length: 30 }, (_, i) => {
          const x = 4 + i * 8;
          return <path key={i} d={`M${x} 80 L${x + 4} 74 L${x + 8} 80 L${x + 4} 86 Z`} fill="none" stroke={light} strokeWidth={0.7} />;
        })}
      </g>
    );
  return (
    <g clipPath={`url(#${id("strapClip")})`} opacity={0.22} stroke={light} strokeWidth={0.7}>
      {Array.from({ length: 50 }, (_, i) => (
        <line key={i} x1={i * 6 - 30} y1={110} x2={i * 6 + 10} y2={50} />
      ))}
    </g>
  );
}

/* ---------------- one belt ---------------- */

const SPARKLES: [number, number, number][] = [
  [80, 26, 0],
  [172, 44, 0.7],
  [60, 120, 1.4],
];
const STAR = "M0 -6 L1.4 -1.4 L6 0 L1.4 1.4 L0 6 L-1.4 1.4 L-6 0 L-1.4 -1.4 Z";

function BeltArt({ belt, delay }: { belt: Belt; delay: number }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (n: string) => `${n}${uid}`;
  const url = (n: string) => `url(#${id(n)})`;
  const [mLight, mMid, mDark] = belt.metal;
  const plate = platePath(belt.plate);
  const strapPath = "M6 62 Q120 46 234 62 L234 98 Q120 114 6 98 Z";

  const studs = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2;
    return { x: CX + cos(a) * 41, y: CY + sin(a) * 48, gem: i % 2 === 1 };
  });

  return (
    <svg viewBox="0 -8 240 168" className="h-auto w-full" aria-hidden="true">
      <defs>
        <linearGradient id={id("metal")} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor={mLight} />
          <stop offset="0.3" stopColor={mMid} />
          <stop offset="0.48" stopColor={mLight} />
          <stop offset="0.72" stopColor={mDark} />
          <stop offset="1" stopColor={mMid} />
        </linearGradient>
        <linearGradient id={id("bevel")} x1="0.2" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={mLight} />
          <stop offset="0.45" stopColor={mMid} />
          <stop offset="1" stopColor={mDark} />
        </linearGradient>
        <radialGradient id={id("face")} cx="0.4" cy="0.3" r="0.85">
          <stop offset="0" stopColor={mLight} />
          <stop offset="0.55" stopColor={mMid} />
          <stop offset="1" stopColor={mDark} />
        </radialGradient>
        <linearGradient id={id("strap")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={belt.strap[0]} />
          <stop offset="1" stopColor={belt.strap[1]} />
        </linearGradient>
        <radialGradient id={id("gem")} cx="0.38" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.22" stopColor={belt.gem[0]} />
          <stop offset="0.75" stopColor={belt.gem[1]} />
          <stop offset="1" stopColor="#000000" stopOpacity="0.6" />
        </radialGradient>
        <radialGradient id={id("stud")} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.4" stopColor={mLight} />
          <stop offset="1" stopColor={mDark} />
        </radialGradient>
        <linearGradient id={id("shine")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={id("clip")}>
          <path d={plate} />
        </clipPath>
        <clipPath id={id("faceClip")}>
          <path d={plate} transform={inset(0.82)} />
        </clipPath>
        <clipPath id={id("strapClip")}>
          <path d={strapPath} />
        </clipPath>
      </defs>

      {/* Wings sit behind everything */}
      {belt.topper === "wings" && <TopperArt kind="wings" metal={url("metal")} dark={mDark} gem={url("gem")} light={mLight} />}

      {/* Strap */}
      <path d={strapPath} fill={url("strap")} />
      <StrapFinish kind={belt.strapStyle} light={mLight} mid={url("stud")} id={id} />
      <path d="M6 62 Q120 46 234 62" fill="none" stroke={url("metal")} strokeWidth="2.4" />
      <path d="M6 98 Q120 114 234 98" fill="none" stroke={url("metal")} strokeWidth="2.4" />
      <path d="M6 63.5 Q120 47.5 234 63.5" fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="0.8" />

      {/* Side plates: bevelled metal, inner frame, small stone */}
      {[34, 206].map((x) => (
        <g key={x}>
          <path d={sidePath(belt.side, x, 80)} fill={url("metal")} stroke={mDark} strokeWidth="1.4" strokeLinejoin="round" />
          <path d={sidePath(belt.side, x, 80)} fill={url("bevel")} transform={`translate(${x} 80) scale(0.78) translate(${-x} -80)`} />
          <path d={sidePath(belt.side, x, 80)} fill="none" stroke={mLight} strokeOpacity="0.7" strokeWidth="0.9" transform={`translate(${x} 80) scale(0.62) translate(${-x} -80)`} />
          <circle cx={x} cy={80} r={5.2} fill={url("gem")} stroke={mDark} strokeWidth="0.8" />
          <circle cx={x - 1.6} cy={78.2} r={1.4} fill="#fff" opacity="0.8" />
        </g>
      ))}
      {[12, 228].map((x) => (
        <g key={x}>
          <circle cx={x} cy={80} r={3.2} fill={url("stud")} stroke={mDark} strokeWidth="0.6" />
        </g>
      ))}

      {/* Centre plate: outer rim, bevel, engraved face */}
      <path d={plate} fill={url("metal")} stroke={mDark} strokeWidth="2" strokeLinejoin="round" />
      <path d={plate} fill={url("bevel")} transform={inset(0.9)} />
      <path d={plate} fill={url("face")} transform={inset(0.82)} />
      <g clipPath={url("faceClip")}>
        <Engraving kind={belt.engrave} light={mLight} dark={mDark} />
      </g>
      <path d={plate} fill="none" stroke={mLight} strokeOpacity="0.8" strokeWidth="1.2" transform={inset(0.82)} strokeLinejoin="round" />
      <path d={plate} fill="none" stroke={mDark} strokeOpacity="0.5" strokeWidth="0.8" transform={inset(0.74)} strokeLinejoin="round" />

      {/* Ring of studs, alternating polished metal and stones */}
      {studs.map((s, i) => (
        <g key={i}>
          <circle cx={s.x} cy={s.y} r={s.gem ? 2.8 : 2.4} fill={s.gem ? url("gem") : url("stud")} stroke={mDark} strokeWidth="0.5" />
          <circle cx={s.x - 0.8} cy={s.y - 0.8} r={0.8} fill="#fff" opacity="0.85" />
        </g>
      ))}

      {/* Centre stone */}
      <StoneArt kind={belt.stone} fill={url("gem")} rim={url("metal")} />

      {/* Crown or star on top */}
      {(belt.topper === "crown" || belt.topper === "star") && (
        <TopperArt kind={belt.topper} metal={url("metal")} dark={mDark} gem={url("gem")} light={mLight} />
      )}

      {/* Shine sweeping across the plate */}
      <g clipPath={url("clip")}>
        <rect x="-60" y="0" width="30" height="160" fill={url("shine")} transform="skewX(-18)">
          <animate attributeName="x" values="-60;260" dur="3.4s" begin={`${delay}s`} repeatCount="indefinite" />
        </rect>
      </g>

      {/* Sparkles */}
      {SPARKLES.map(([x, y, d]) => (
        <path key={`${x}-${y}`} d={STAR} transform={`translate(${x} ${y})`} fill="#ffffff" opacity="0">
          <animate attributeName="opacity" values="0;1;0" dur="2.2s" begin={`${delay + d}s`} repeatCount="indefinite" />
        </path>
      ))}
    </svg>
  );
}

/* ---------------- carousel ---------------- */

function BeltCard({ belt, delay }: { belt: Belt; delay: number }) {
  return (
    <div className="shrink-0 px-3 md:px-4">
      <div
        className="relative flex aspect-[4/5] w-[54vw] max-w-[250px] flex-col items-center justify-center overflow-hidden rounded-[1.75rem] border border-[#7C3AED]/14 bg-white transition-transform duration-300 ease-out hover:scale-[1.05]"
        style={{ backgroundImage: `radial-gradient(circle at 50% 42%, ${belt.glow}38 0%, transparent 62%)` }}
      >
        <div className="w-[94%] -translate-y-3" style={{ filter: `drop-shadow(0 0 16px ${belt.glow}88)` }}>
          <BeltArt belt={belt} delay={delay} />
        </div>
        <span className="absolute inset-x-0 bottom-7 text-center text-[0.95rem] text-[#7C3AED]">{belt.name}</span>
      </div>
    </div>
  );
}

function BeltRow({ belts, duration, reverse = false }: { belts: Belt[]; duration: number; reverse?: boolean }) {
  // Two copies side by side, so the loop is seamless
  const items = [...belts, ...belts];
  return (
    <div className="overflow-hidden py-3">
      <div
        className="fiq-marquee flex w-max"
        style={{ animationDuration: `${duration}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {items.map((b, i) => (
          <BeltCard key={`${b.name}-${i}`} belt={b} delay={(i % belts.length) * 0.45} />
        ))}
      </div>
    </div>
  );
}

export default function BeltCarousel() {
  return (
    <div className="space-y-4" aria-hidden="true">
      <style>
        {
          "@keyframes fiqMarquee{from{transform:translate3d(0,0,0)}to{transform:translate3d(-50%,0,0)}}.fiq-marquee{animation-name:fiqMarquee;animation-timing-function:linear;animation-iteration-count:infinite;will-change:transform}@media (prefers-reduced-motion: reduce){.fiq-marquee{animation-play-state:paused}}"
        }
      </style>
      <BeltRow belts={BELTS.slice(0, 6)} duration={55} />
      <BeltRow belts={BELTS.slice(6)} duration={60} reverse />
    </div>
  );
}
