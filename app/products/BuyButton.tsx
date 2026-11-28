import Link from "next/link";

const ENABLED = process.env.NEXT_PUBLIC_CHECKOUT_ENABLED === "true";

export default function BuyButton({ product }: { product: "sparring" | "opponent" }) {
  if (!ENABLED) {
    return (
      <span
        aria-disabled="true"
        className="flex h-13 w-full items-center justify-center rounded-full bg-white/[0.06] text-[0.85rem] font-semibold uppercase tracking-[0.08em] text-white/45"
      >
        Checkout opens at launch
      </span>
    );
  }
  return (
    <Link
      href={`/analyze/${product}`}
      className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-[#88F9C0] text-[0.85rem] font-bold uppercase tracking-[0.08em] text-[#01010D] transition hover:shadow-[0_10px_30px_-10px_rgba(136,249,192,0.6)]"
    >
      Upload your footage
    </Link>
  );
}
