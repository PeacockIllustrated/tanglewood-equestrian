import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/eyebrow";
import { MaskedWords } from "@/components/masked-words";
import hub from "@/public/images/hub.jpg";
import hubHero from "@/public/images/hub-hero.jpg";

export const metadata: Metadata = {
  title: "The communal hub at Tanglewood Equestrian",
  description:
    "The heart of the Barn: kitchen, comfortable seating and facilities for the Tanglewood community, available for private and business hire near Morpeth.",
};

/*
  The communal hub page, from the welcome pack: what the space is for, what
  it offers day to day, and the private hire offer. The client discount code
  from the pack is deliberately not published here; the preferential client
  rate is mentioned without figures.
*/
const USES = [
  {
    title: "Relaxation and socialising",
    body: "Somewhere warm to land after riding, and the natural gathering point of the yard's community.",
  },
  {
    title: "Flexible working",
    body: "A calm place to open a laptop between the school run and evening stables.",
  },
  {
    title: "Shelter for family and visitors",
    body: "Comfort for the people who come to watch, whatever Northumberland's weather is doing.",
  },
] as const;

export default function HubPage() {
  return (
    <>
      <PageHeader
        eyebrow="The communal hub"
        title={[{ text: "The heart of the Barn" }]}
        sub="Designed as a central part of the Tanglewood experience."
      />

      <section className="bg-paper py-[clamp(80px,13vh,150px)]">
        <div className="mx-auto grid w-full max-w-[var(--container-page)] items-center gap-[clamp(40px,6vw,90px)] px-pad lg:grid-cols-2">
          <Reveal>
            <Eyebrow>The space</Eyebrow>
            <h2 className="mb-[24px] mt-[14px] font-serif text-[clamp(26px,4vw,46px)] font-normal leading-[1.1] tracking-[0.03em] text-charcoal">
              <MaskedWords segments={[{ text: "A place the community keeps" }]} />
            </h2>
            <p className="max-w-[46ch] text-[clamp(15px,1.5vw,17px)] leading-[1.78] text-grey">
              The communal space sits at the heart of the Barn, and it is
              there for everyone: the kitchen, comfortable seating, shower and
              toilet facilities are available to all clients throughout the
              day.
            </p>
            <div className="mt-[30px] border-t border-hair">
              {USES.map((u, i) => (
                <div key={u.title} className="border-b border-hair py-[16px]">
                  <p className="font-display text-[12px] font-medium text-orange">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-[4px] font-display text-[17px] font-semibold text-charcoal">
                    {u.title}
                  </h3>
                  <p className="mt-[4px] max-w-[48ch] font-body text-[14px] leading-[1.65] text-grey">
                    {u.body}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/5] overflow-hidden bg-cream">
              <Image
                src={hub}
                alt="Inside the communal hub in the Barn, with kitchen and seating."
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                placeholder="blur"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Private hire, on the charcoal ground. */}
      <section className="relative overflow-hidden bg-charcoal">
        <div aria-hidden="true" className="absolute inset-0">
          <Image
            src={hubHero}
            alt=""
            fill
            sizes="100vw"
            placeholder="blur"
            className="object-cover opacity-[0.36]"
          />
        </div>
        <div className="relative z-[2] mx-auto w-full max-w-[var(--container-page)] px-pad py-[clamp(96px,15vh,170px)]">
          <Reveal>
            <p className="flex items-center gap-[14px] font-body text-[11px] font-semibold uppercase tracking-[0.32em] text-orange-soft">
              <span aria-hidden="true" className="h-px w-[42px] bg-orange-soft" />
              Private hire
            </p>
            <h2 className="mt-[18px] max-w-[15ch] font-serif text-[clamp(28px,4.6vw,54px)] font-normal leading-[1.08] tracking-[0.03em] text-snow">
              <MaskedWords segments={[{ text: "Yours for the evening" }]} />
            </h2>
            <p className="mt-[18px] max-w-[48ch] font-body text-[clamp(15px,1.5vw,17px)] leading-[1.78] text-cream/90">
              The hub is also available for private and business hire, from
              birthdays to meetings away from the office, and livery clients
              enjoy a preferential rate. To book, call Nicolle on{" "}
              <a
                href="tel:+447815953873"
                className="group relative inline-block text-orange-soft transition-colors duration-300 hover:text-orange"
              >
                07815 953 873
                <span
                  aria-hidden="true"
                  className="absolute bottom-[1px] left-0 h-px w-0 bg-orange transition-[width] duration-[450ms] ease-out-quint group-hover:w-full"
                />
              </a>{" "}
              or use the enquiry form below.
            </p>
            <Link
              href="#visit"
              className="group relative mt-[30px] inline-flex items-center overflow-hidden bg-cream px-[28px] py-[13px] font-display text-[14px] font-medium tracking-[0.02em] text-charcoal"
            >
              <span className="relative z-[1]">Enquire about hire</span>
              <span
                aria-hidden="true"
                className="absolute inset-0 z-0 translate-y-full bg-orange transition-transform duration-[450ms] ease-out-quint group-hover:translate-y-0"
              />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
