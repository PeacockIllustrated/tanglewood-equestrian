import { MaskedWords, type WordSegment } from "@/components/masked-words";
import { HorseMark } from "@/components/horse-mark";

/*
  The header band for the inner pages: a charcoal ground with the ghost mark
  low in the corner, the eyebrow in orange-soft for contrast on dark, the
  Trajan title setting itself word by word, and the Garamond italic subline.
  It carries id="top" so the nav's transparent-over-dark state and logo swap
  behave exactly as they do over the landing hero.
*/
export function PageHeader({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: WordSegment[];
  sub: string;
}) {
  return (
    <section
      id="top"
      className="relative flex min-h-[46svh] items-end overflow-hidden bg-charcoal pb-[clamp(44px,7vh,76px)] pt-[140px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[6%] top-1/2 w-[clamp(300px,38vw,560px)] -translate-y-1/2 opacity-[0.07]"
      >
        <HorseMark orangeColor="#F0A07E" bodyColor="#F0A07E" className="h-auto w-full" />
      </div>

      <div className="relative z-[2] mx-auto w-full max-w-[var(--container-page)] px-pad">
        <p className="flex items-center gap-[14px] font-body text-[11px] font-semibold uppercase tracking-[0.32em] text-orange-soft">
          <span aria-hidden="true" className="h-px w-[42px] bg-orange-soft" />
          {eyebrow}
        </p>
        <h1 className="mt-[18px] max-w-[16ch] font-serif text-[clamp(32px,5.6vw,68px)] font-normal leading-[1.08] tracking-[0.03em] text-snow">
          <MaskedWords segments={title} />
        </h1>
        <p className="mt-[14px] max-w-[46ch] font-quote text-[clamp(16px,1.9vw,21px)] italic leading-[1.55] text-cream/90">
          {sub}
        </p>
      </div>
    </section>
  );
}
