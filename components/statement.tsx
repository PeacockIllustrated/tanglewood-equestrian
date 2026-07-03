import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/eyebrow";
import { MaskedWords } from "@/components/masked-words";

/*
  Welcome and philosophy. The premium statement. The heading is Inter Tight,
  not Trajan, because it is a long sentence; the two words "without compromise"
  carry in EB Garamond italic and orange. Copy is verbatim from CONTENT.md.
  The heading sets itself word by word through a masked reveal; the eyebrow
  and body keep the quieter rise so the heading stays the loudest thing here.
*/
export function Statement() {
  return (
    <section
      id="the-yard"
      className="scroll-mt-24 bg-paper py-[clamp(90px,16vh,180px)]"
    >
      <div className="mx-auto w-full max-w-[var(--container-page)] px-pad">
        <Reveal>
          <Eyebrow>Welcome to Tanglewood</Eyebrow>
        </Reveal>
        <h2 className="mt-[28px] max-w-[18ch] font-display text-[clamp(27px,4.4vw,52px)] font-medium leading-[1.16] tracking-[-0.02em] text-charcoal">
          <MaskedWords
            segments={[
              { text: "A premium home for horse and rider, built" },
              {
                text: "without compromise",
                className: "font-quote font-normal italic text-orange",
              },
              { text: "in the Northumberland countryside." },
            ]}
          />
        </h2>
        <Reveal delay={0.25}>
          <p className="mt-[34px] max-w-[54ch] text-[clamp(15px,1.5vw,17.5px)] leading-[1.78] text-grey">
            Outstanding facilities, beautiful surroundings, and a calm,
            professional environment near Morpeth. Whether you are here for
            training, for leisure, or simply to enjoy time with your horse,
            every detail is considered, so that each visit feels seamless,
            supportive and genuinely enjoyable.
          </p>
          <Link
            href="/livery"
            className="group relative mt-[26px] inline-flex items-center gap-[8px] font-display text-[14px] font-medium text-charcoal transition-colors duration-300 hover:text-orange"
          >
            Livery at Tanglewood
            <span
              aria-hidden="true"
              className="transition-transform duration-300 ease-out-quint group-hover:translate-x-[4px]"
            >
              &rarr;
            </span>
            <span className="absolute bottom-[-3px] left-0 h-px w-0 bg-orange transition-[width] duration-300 ease-out-quint group-hover:w-full" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
