import Link from "next/link";
import { HorseMark } from "@/components/horse-mark";

/*
  The 404 page, kept in the brand system: charcoal ground, the ghost mark at
  low opacity, Trajan for the ceremonial line and the Garamond italic for the
  soft one. The link home carries the same fill-sweep as the other calls to
  action. It renders in the bare root layout, so it is fully self-contained,
  and carries the #main landmark itself for the skip link.
*/
export default function NotFound() {
  return (
    <main
      id="main"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-charcoal px-pad text-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 w-[clamp(360px,54vw,820px)] -translate-x-1/2 -translate-y-1/2 opacity-[0.08]"
      >
        <HorseMark orangeColor="#F0A07E" bodyColor="#F0A07E" className="h-auto w-full" />
      </div>

      <div className="relative z-[2] flex flex-col items-center">
        <p className="font-body text-[11px] font-semibold uppercase tracking-[0.34em] text-orange-soft">
          404
        </p>
        <h1 className="mt-[18px] font-serif text-[clamp(30px,5vw,64px)] font-normal leading-[1.1] tracking-[0.03em] text-snow">
          Page not found
        </h1>
        <p className="mt-[14px] max-w-[36ch] font-quote text-[clamp(16px,1.9vw,21px)] italic leading-[1.6] text-cream/90">
          This route has wandered off the map.
        </p>
        <Link
          href="/"
          className="group relative mt-[38px] inline-flex items-center overflow-hidden bg-cream px-[28px] py-[13px] font-display text-[14px] font-medium tracking-[0.02em] text-charcoal"
        >
          <span className="relative z-[1]">Back to the yard</span>
          <span
            aria-hidden="true"
            className="absolute inset-0 z-0 translate-y-full bg-orange transition-transform duration-[450ms] ease-out-quint group-hover:translate-y-0"
          />
        </Link>
      </div>
    </main>
  );
}
