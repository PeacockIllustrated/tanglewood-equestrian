import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/eyebrow";
import { MaskedWords } from "@/components/masked-words";

/*
  Approach: mind, method and care. Covers the coaching planning and the
  registered performance psychology support. Copy verbatim from CONTENT.md,
  with the single word "support" carried in orange in the pull-quote.
*/
export function Approach() {
  return (
    <section
      id="approach"
      className="scroll-mt-24 bg-cream py-[clamp(80px,13vh,150px)]"
    >
      <div className="mx-auto grid w-full max-w-[var(--container-page)] grid-cols-1 items-center gap-[clamp(40px,6vw,90px)] px-pad md:grid-cols-2">
        <Reveal>
          <Eyebrow>Approach</Eyebrow>
          <h2 className="mb-[26px] mt-[14px] font-serif text-[clamp(28px,4.4vw,52px)] font-normal leading-[1.08] tracking-[0.03em] text-charcoal">
            <MaskedWords segments={[{ text: "Mind, method and care" }]} />
          </h2>
          <p className="max-w-[46ch] text-[clamp(15px,1.5vw,17px)] leading-[1.78] text-grey">
            Our aim is to provide exceptional facilities for riders, and the
            support to help you plan, prepare and progress. From flatwork and
            schooling to competition preparation, the environment is built
            around doing things properly.
          </p>
          <p className="mt-[18px] max-w-[46ch] text-[clamp(15px,1.5vw,17px)] leading-[1.78] text-grey">
            Alongside the yard, performance psychology support is available
            through a registered practitioner, for riders looking to build
            confidence and focus.
          </p>
          <Link
            href="/coaching"
            className="group relative mt-[26px] inline-flex items-center gap-[8px] font-display text-[14px] font-medium text-charcoal transition-colors duration-300 hover:text-orange"
          >
            Coaching and psychology, in full
            <span
              aria-hidden="true"
              className="transition-transform duration-300 ease-out-quint group-hover:translate-x-[4px]"
            >
              &rarr;
            </span>
            <span className="absolute bottom-[-3px] left-0 h-px w-0 bg-orange transition-[width] duration-300 ease-out-quint group-hover:w-full" />
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <blockquote className="border-l-2 border-orange pl-[clamp(20px,3vw,34px)] font-quote text-[clamp(22px,3.4vw,40px)] italic leading-[1.4] text-charcoal">
            We provide the facilities, and the{" "}
            <em className="italic text-orange">support</em>, so you
            can focus on the riding.
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
