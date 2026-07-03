import type { Metadata } from "next";
import Link from "next/link";
import { YardNav } from "@/components/yard/yard-nav";

/*
  The yard preview shell. This whole section is an unlisted, noindexed
  demonstration for the client: a pick and mix of working ideas built on
  example data, so Tanglewood can point at what would genuinely help and we
  can then build that properly. It deliberately carries a quieter, app-like
  chrome instead of the marketing site's nav and footer.
*/
export const metadata: Metadata = {
  title: "TWE Yard, a working preview",
  robots: { index: false, follow: false },
};

export default function YardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-[100svh] flex-col bg-paper">
      <header className="border-b border-hair">
        <div className="mx-auto flex w-full max-w-[1080px] items-center justify-between gap-[18px] px-pad pt-[16px]">
          <Link href="/yard" className="flex items-center gap-[12px] pb-[12px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logos/twe-icon.svg" alt="" aria-hidden="true" className="h-[30px] w-auto" />
            <span className="font-display text-[15px] font-semibold tracking-[0.01em] text-charcoal">
              TWE Yard
            </span>
            <span className="hidden border border-hair px-[8px] py-[3px] font-body text-[9.5px] font-semibold uppercase tracking-[0.18em] text-grey sm:inline-block">
              Working preview
            </span>
          </Link>
          <Link
            href="/"
            className="group relative pb-[12px] font-body text-[12px] font-medium text-grey transition-colors duration-300 hover:text-orange"
          >
            tanglewoodequestrian.co.uk
            <span className="absolute bottom-[10px] left-0 h-px w-0 bg-orange transition-[width] duration-300 ease-out-quint group-hover:w-full" />
          </Link>
        </div>
        <div className="mx-auto w-full max-w-[1080px] px-pad">
          <YardNav />
        </div>
      </header>

      {/* The honesty strip: everything below is example data, nothing is a
          price, a promise or a saved record. */}
      <p className="border-b border-hair bg-cream px-pad py-[9px] text-center font-body text-[11.5px] leading-[1.5] text-grey">
        A working preview with invented horses, owners and example prices.
        Nothing here is saved, and nothing here is a commitment.
      </p>

      <main id="main" className="mx-auto w-full max-w-[1080px] flex-1 px-pad pb-[80px]">
        {children}
      </main>

      <footer className="border-t border-hair">
        <div className="mx-auto flex w-full max-w-[1080px] flex-col items-start justify-between gap-[8px] px-pad py-[18px] sm:flex-row sm:items-center">
          <p className="font-body text-[11px] text-grey">
            Built as a conversation piece for Tanglewood Equestrian. Pick what
            earns its place; the rest goes.
          </p>
          <p className="font-body text-[10.5px] uppercase tracking-[0.18em] text-grey/80">
            Tom.Peacock.Design
          </p>
        </div>
      </footer>
    </div>
  );
}
