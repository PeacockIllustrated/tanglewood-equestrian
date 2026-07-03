import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/eyebrow";
import { MaskedWords } from "@/components/masked-words";
import riderArena from "@/public/images/rider-arena.jpg";

export const metadata: Metadata = {
  title: "Coaching and psychology at Tanglewood Equestrian",
  description:
    "Mind and method: coaching planned around you and your horse, with performance psychology support from an HCPC registered practitioner.",
};

/*
  The coaching and psychology page, from the welcome pack's mind and method
  section. Dr Philippa's name and registration are the trust signals; her
  personal contact details from the client pack are deliberately not
  published, and enquiries route through the yard instead.
*/
const COACHING = [
  {
    title: "Private lessons",
    body: "One-to-one sessions, planned around you and your horse.",
  },
  {
    title: "Group sessions",
    body: "Ride and learn alongside the Tanglewood community.",
  },
  {
    title: "Specialist clinics",
    body: "Focused clinics, and we are happy to advise on local instructors.",
  },
] as const;

const PSYCHOLOGY = [
  "Rider confidence and mindset support",
  "Competition preparation",
  "Individual and team sessions",
] as const;

export default function CoachingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Psychology and coaching"
        title={[{ text: "Mind and method" }]}
        sub="Exceptional support for every rider."
      />

      {/* Performance psychology. */}
      <section className="bg-paper py-[clamp(80px,13vh,150px)]">
        <div className="mx-auto grid w-full max-w-[var(--container-page)] items-center gap-[clamp(40px,6vw,90px)] px-pad lg:grid-cols-2">
          <Reveal>
            <Eyebrow>Performance psychology</Eyebrow>
            <h2 className="mb-[24px] mt-[14px] font-serif text-[clamp(26px,4vw,46px)] font-normal leading-[1.1] tracking-[0.03em] text-charcoal">
              <MaskedWords segments={[{ text: "Confidence, built in the arena" }]} />
            </h2>
            <p className="max-w-[46ch] text-[clamp(15px,1.5vw,17px)] leading-[1.78] text-grey">
              Tanglewood offers access to a genuinely unusual range of
              expertise: performance psychology support is available to all
              clients through Dr Philippa McGregor, an HCPC registered
              practitioner, for riders looking to build confidence and focus.
            </p>
            <ul className="mt-[26px] max-w-[46ch] border-t border-hair">
              {PSYCHOLOGY.map((p) => (
                <li
                  key={p}
                  className="flex items-baseline gap-[12px] border-b border-hair py-[11px] font-display text-[15px] font-medium text-charcoal"
                >
                  <span aria-hidden="true" className="h-[6px] w-[6px] shrink-0 self-center bg-orange" />
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-[22px] max-w-[46ch] font-quote text-[14.5px] italic leading-[1.6] text-grey">
              Sessions are arranged through the yard; ask Nicolle, or use the
              enquiry form below.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/5] overflow-hidden bg-cream">
              <Image
                src={riderArena}
                alt="A rider leaning forward to pat a grey horse in the Tanglewood arena."
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                placeholder="blur"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Coaching formats. */}
      <section className="bg-cream py-[clamp(80px,13vh,150px)]">
        <div className="mx-auto w-full max-w-[var(--container-page)] px-pad">
          <Reveal>
            <Eyebrow>Coaching</Eyebrow>
            <h2 className="mt-[14px] max-w-[20ch] font-serif text-[clamp(26px,4vw,46px)] font-normal leading-[1.1] tracking-[0.03em] text-charcoal">
              <MaskedWords segments={[{ text: "Planned, prepared, progressing" }]} />
            </h2>
            <p className="mt-[22px] max-w-[54ch] text-[clamp(15px,1.5vw,17px)] leading-[1.78] text-grey">
              From flatwork and schooling to competition preparation, the
              environment is built around doing things properly, and the
              coaching follows the same principle.
            </p>
          </Reveal>
          <div className="mt-[clamp(36px,6vh,56px)] grid gap-[clamp(18px,2.5vw,28px)] md:grid-cols-3">
            {COACHING.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <div className="h-full border border-hair bg-paper p-[clamp(22px,3vw,32px)]">
                  <p className="font-display text-[12px] font-medium text-orange">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-[10px] font-display text-[19px] font-semibold text-charcoal">
                    {c.title}
                  </h3>
                  <p className="mt-[8px] font-body text-[14.5px] leading-[1.7] text-grey">
                    {c.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <blockquote className="mt-[clamp(44px,7vh,70px)] max-w-[44ch] border-l-2 border-orange pl-[clamp(20px,3vw,34px)] font-quote text-[clamp(20px,3vw,32px)] italic leading-[1.45] text-charcoal">
              We provide the facilities, and the{" "}
              <em className="italic text-orange">support</em>, so you can
              focus on the riding.
            </blockquote>
            <Link
              href="#visit"
              className="group relative mt-[34px] inline-flex items-center gap-[8px] font-display text-[14px] font-medium text-charcoal transition-colors duration-300 hover:text-orange"
            >
              Ask about coaching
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
    </>
  );
}
