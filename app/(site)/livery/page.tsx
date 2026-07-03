import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/eyebrow";
import { MaskedWords } from "@/components/masked-words";
import stablesFinished from "@/public/images/stables-finished.jpg";
import paddockSunset from "@/public/images/paddock-sunset.jpg";

export const metadata: Metadata = {
  title: "Livery at Tanglewood Equestrian",
  description:
    "A calm, professional home for your horse near Morpeth, Northumberland. Large indoor stables, considered care standards and a welcoming community.",
};

/*
  The livery page, drawn from the client welcome pack: the philosophy, the
  standards the yard keeps, the everyday practicalities, and the welcome that
  extends to family, friends and the local area. Client-only details from the
  pack (codes, internal contacts) deliberately do not appear here.
*/
const PHILOSOPHY = [
  { title: "Horses", body: "are cared for to the highest standard" },
  { title: "Riders", body: "feel supported, confident and inspired" },
  { title: "Community", body: "is valued, with privacy and professionalism respected" },
  { title: "Every detail", body: "contributes to a premium experience" },
] as const;

const STANDARDS = [
  {
    title: "Safe handling",
    body: "Horses are handled safely and considerately at all times.",
  },
  {
    title: "A tidy yard",
    body: "Yard areas are kept clean and tidy, and equipment stored correctly after use.",
  },
  {
    title: "Mutual respect",
    body: "Respect for other clients, horses and staff is essential.",
  },
  {
    title: "Care of facilities",
    body: "Facilities are used respectfully and safely, and left as you would wish to find them.",
  },
] as const;

const LOCAL = [
  { name: "Adam's", note: "Artisan café and bakery" },
  { name: "Carrs Billington, Morpeth", note: "Equestrian supplies" },
  { name: "HCH Equestrian", note: "Equestrian supplies" },
  { name: "The Running Fox", note: "Homemade food and artisan bakes" },
] as const;

export default function LiveryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Livery"
        title={[{ text: "A home for your horse" }]}
        sub="Calm, professional and considered, every single day."
      />

      {/* The philosophy, from the welcome pack. */}
      <section className="bg-paper py-[clamp(80px,13vh,150px)]">
        <div className="mx-auto w-full max-w-[var(--container-page)] px-pad">
          <Reveal>
            <Eyebrow>Our philosophy</Eyebrow>
          </Reveal>
          <h2 className="mt-[24px] max-w-[22ch] font-display text-[clamp(26px,4vw,46px)] font-medium leading-[1.16] tracking-[-0.02em] text-charcoal">
            <MaskedWords
              segments={[
                { text: "Thoughtfully designed for an" },
                {
                  text: "exceptional experience,",
                  className: "font-quote font-normal italic text-orange",
                },
                { text: "for both horse and rider." },
              ]}
            />
          </h2>
          <Reveal delay={0.25}>
            <p className="mt-[30px] max-w-[56ch] text-[clamp(15px,1.5vw,17px)] leading-[1.78] text-grey">
              Whether you are here for training, for leisure, or simply to
              enjoy time with your horse, our aim is for your experience to be
              seamless, supportive and truly enjoyable. We take pride in the
              craftsmanship, quality and attention to detail across every part
              of the centre, and we ask everyone who joins us to help keep
              that standard.
            </p>
          </Reveal>

          <div className="mt-[clamp(44px,7vh,70px)] grid gap-[clamp(20px,3vw,36px)] border-t border-hair pt-[clamp(28px,4vh,44px)] sm:grid-cols-2 lg:grid-cols-4">
            {PHILOSOPHY.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <p className="font-display text-[12px] font-medium text-orange">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-[8px] font-display text-[18px] font-semibold text-charcoal">
                  {p.title}
                </h3>
                <p className="mt-[6px] max-w-[26ch] font-body text-[14px] leading-[1.65] text-grey">
                  {p.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The standard we keep. */}
      <section className="bg-cream py-[clamp(80px,13vh,150px)]">
        <div className="mx-auto grid w-full max-w-[var(--container-page)] gap-[clamp(40px,6vw,90px)] px-pad lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <Eyebrow>Horse care and yard standards</Eyebrow>
            <h2 className="mb-[24px] mt-[14px] font-serif text-[clamp(28px,4.4vw,52px)] font-normal leading-[1.08] tracking-[0.03em] text-charcoal">
              <MaskedWords segments={[{ text: "The standard we keep" }]} />
            </h2>
            <p className="max-w-[44ch] text-[clamp(15px,1.5vw,17px)] leading-[1.78] text-grey">
              We are committed to maintaining a calm, professional and safe
              environment, and the full detail lives in the livery agreement.
              Day to day, it comes down to four simple things.
            </p>
          </Reveal>
          <div className="grid gap-[clamp(18px,2.5vw,28px)] sm:grid-cols-2">
            {STANDARDS.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <div className="h-full border border-hair bg-paper p-[clamp(20px,2.5vw,28px)]">
                  <p className="font-display text-[12px] font-medium text-orange">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-[8px] font-display text-[17px] font-semibold text-charcoal">
                    {s.title}
                  </h3>
                  <p className="mt-[6px] font-body text-[14px] leading-[1.65] text-grey">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The everyday practicalities. */}
      <section className="bg-paper py-[clamp(80px,13vh,150px)]">
        <div className="mx-auto grid w-full max-w-[var(--container-page)] items-center gap-[clamp(40px,6vw,90px)] px-pad lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden bg-cream">
              <Image
                src={stablesFinished}
                alt="The finished indoor stables at Tanglewood, with brick pillars and timber-and-steel fronts."
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                placeholder="blur"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Eyebrow>Day to day</Eyebrow>
            <h2 className="mb-[24px] mt-[14px] font-serif text-[clamp(26px,4vw,46px)] font-normal leading-[1.1] tracking-[0.03em] text-charcoal">
              <MaskedWords segments={[{ text: "Settled in properly" }]} />
            </h2>
            <p className="max-w-[46ch] text-[clamp(15px,1.5vw,17px)] leading-[1.78] text-grey">
              The large indoor stables are fitted with automatic water
              drinkers and rubber flooring, with stable CCTV access for peace
              of mind. Every client is allocated a secure tack locker and a
              dedicated feed area within the feed cabin, and horsebox and
              trailer parking is available on site.
            </p>
            <p className="mt-[18px] max-w-[46ch] text-[clamp(15px,1.5vw,17px)] leading-[1.78] text-grey">
              Clients look after their own horse feed, and we are always happy
              to advise on trusted local suppliers. Wash bays, a hot shower
              and a solarium take care of the less glamorous days.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Visitors, and the area beyond the yard. */}
      <section className="bg-cream py-[clamp(80px,13vh,150px)]">
        <div className="mx-auto grid w-full max-w-[var(--container-page)] gap-[clamp(40px,6vw,90px)] px-pad lg:grid-cols-2">
          <Reveal>
            <Eyebrow>Visitors and guests</Eyebrow>
            <h2 className="mb-[24px] mt-[14px] font-serif text-[clamp(26px,4vw,46px)] font-normal leading-[1.1] tracking-[0.03em] text-charcoal">
              <MaskedWords segments={[{ text: "Always pleased to see you" }]} />
            </h2>
            <p className="max-w-[46ch] text-[clamp(15px,1.5vw,17px)] leading-[1.78] text-grey">
              Family and friends are very welcome at Tanglewood. We simply ask
              that visitors respect the yard&apos;s ways, that children are
              supervised at all times, and that dogs are kept under control
              and on a lead.
            </p>
            <div className="relative mt-[30px] aspect-[16/10] overflow-hidden bg-paper">
              <Image
                src={paddockSunset}
                alt="Horses grazing in the Tanglewood paddocks as the sun sets over Northumberland."
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                placeholder="blur"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Eyebrow>The local area</Eyebrow>
            <h2 className="mb-[24px] mt-[14px] font-serif text-[clamp(26px,4vw,46px)] font-normal leading-[1.1] tracking-[0.03em] text-charcoal">
              <MaskedWords segments={[{ text: "Worth the short drive" }]} />
            </h2>
            <p className="max-w-[46ch] text-[clamp(15px,1.5vw,17px)] leading-[1.78] text-grey">
              Morpeth town centre, the Northumberland coastline, and
              countryside walks and trails are all within easy reach, and we
              are proud to point people towards the local businesses we rate.
            </p>
            <ul className="mt-[26px] border-t border-hair">
              {LOCAL.map((l) => (
                <li key={l.name} className="border-b border-hair py-[14px]">
                  <p className="font-display text-[16px] font-semibold text-charcoal">
                    {l.name}
                  </p>
                  <p className="font-quote text-[13.5px] italic text-grey">{l.note}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
