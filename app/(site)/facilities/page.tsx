import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/eyebrow";
import { MaskedWords } from "@/components/masked-words";
import riderArena from "@/public/images/rider-arena.jpg";
import stablesFinished from "@/public/images/stables-finished.jpg";
import walkerLunge from "@/public/images/walker-lunge.jpg";
import hubHero from "@/public/images/hub-hero.jpg";
import hacking from "@/public/images/hacking.jpg";

export const metadata: Metadata = {
  title: "Facilities at Tanglewood Equestrian",
  description:
    "The full complement: an Olympic-sized floodlit arena, large indoor stables, horse walker and lunge pen, wash bays and solarium, and private off-road hacking.",
};

/*
  The facilities page, following the welcome pack's four groups: ride and
  train, stable and care, practical, explore and unwind, with the hacking
  route given the feature treatment it earns. Facility claims are verbatim
  from the pack; nothing is embellished.
*/
const GROUPS = [
  {
    eyebrow: "Ride and train",
    title: "Where the work happens",
    body: "An Olympic-sized, floodlit arena with a full set of show jumps, alongside a powered horse walker and a dedicated lunge pen for measured exercise, whatever the light is doing.",
    items: ["Olympic-sized floodlit arena", "Horse walker and lunge pen", "Full set of show jumps"],
    image: riderArena,
    alt: "A rider and grey horse in the sand arena at Tanglewood.",
  },
  {
    eyebrow: "Stable and care",
    title: "Comfort as standard",
    body: "Large indoor stables fitted with automatic water drinkers and rubber flooring, with stable CCTV access for peace of mind, and wash bays, a hot shower and a solarium for everything after the ride.",
    items: [
      "Large indoor stables",
      "Stable CCTV access",
      "Wash bays, hot shower and solarium",
      "Automatic drinkers and rubber flooring",
    ],
    image: stablesFinished,
    alt: "The indoor stables at Tanglewood, brick pillars and timber-and-steel fronts.",
  },
  {
    eyebrow: "Practical",
    title: "The unglamorous things, done properly",
    body: "A secure tack locker and a dedicated feed area in the feed cabin for every client, and horsebox and trailer parking on site, so the everyday logistics simply work.",
    items: ["Secure tack lockers and feed cabin", "Horsebox and trailer parking"],
    image: walkerLunge,
    alt: "The horse walker and lunge pen at Tanglewood.",
  },
  {
    eyebrow: "Explore and unwind",
    title: "Beyond the schooling",
    body: "The communal hub at the heart of the Barn, and woodland and nature reserve access from the yard itself. The hub has a page of its own; the hacking speaks for itself below.",
    items: ["Communal hub at the Barn", "Woodland and nature reserve access"],
    image: hubHero,
    alt: "The Barn at Tanglewood at dusk, floodlights on.",
    link: { href: "/hub", label: "The communal hub" },
  },
] as const;

export default function FacilitiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Facilities"
        title={[{ text: "The full complement" }]}
        sub="Designed and built without compromise."
      />

      {GROUPS.map((g, i) => {
        const even = i % 2 === 0;
        return (
          <section
            key={g.eyebrow}
            className={`${even ? "bg-paper" : "bg-cream"} py-[clamp(70px,11vh,130px)]`}
          >
            <div
              className={`mx-auto grid w-full max-w-[var(--container-page)] items-center gap-[clamp(40px,6vw,90px)] px-pad lg:grid-cols-2`}
            >
              <Reveal className={even ? "" : "lg:order-2"}>
                <div className="relative aspect-[4/3] overflow-hidden bg-cream">
                  <Image
                    src={g.image}
                    alt={g.alt}
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    placeholder="blur"
                    className="object-cover"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.1} className={even ? "" : "lg:order-1"}>
                <Eyebrow>{g.eyebrow}</Eyebrow>
                <h2 className="mb-[22px] mt-[14px] font-serif text-[clamp(25px,3.8vw,44px)] font-normal leading-[1.1] tracking-[0.03em] text-charcoal">
                  <MaskedWords segments={[{ text: g.title }]} />
                </h2>
                <p className="max-w-[46ch] text-[clamp(15px,1.5vw,17px)] leading-[1.78] text-grey">
                  {g.body}
                </p>
                <ul className="mt-[24px] max-w-[46ch] border-t border-hair">
                  {g.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-[12px] border-b border-hair py-[11px] font-display text-[15px] font-medium text-charcoal"
                    >
                      <span aria-hidden="true" className="h-[6px] w-[6px] shrink-0 self-center bg-orange" />
                      {item}
                    </li>
                  ))}
                </ul>
                {"link" in g && g.link ? (
                  <Link
                    href={g.link.href}
                    className="group relative mt-[22px] inline-flex items-center gap-[8px] font-display text-[14px] font-medium text-charcoal transition-colors duration-300 hover:text-orange"
                  >
                    {g.link.label}
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 ease-out-quint group-hover:translate-x-[4px]"
                    >
                      &rarr;
                    </span>
                    <span className="absolute bottom-[-3px] left-0 h-px w-0 bg-orange transition-[width] duration-300 ease-out-quint group-hover:w-full" />
                  </Link>
                ) : null}
              </Reveal>
            </div>
          </section>
        );
      })}

      {/* The hacking, given the room it deserves. */}
      <section className="relative overflow-hidden bg-charcoal">
        <div aria-hidden="true" className="absolute inset-0">
          <Image
            src={hacking}
            alt=""
            fill
            sizes="100vw"
            placeholder="blur"
            className="object-cover opacity-[0.42]"
          />
        </div>
        <div className="relative z-[2] mx-auto w-full max-w-[var(--container-page)] px-pad py-[clamp(96px,16vh,180px)]">
          <Reveal>
            <p className="flex items-center gap-[14px] font-body text-[11px] font-semibold uppercase tracking-[0.32em] text-orange-soft">
              <span aria-hidden="true" className="h-px w-[42px] bg-orange-soft" />
              Ride out
            </p>
            <h2 className="mt-[18px] max-w-[14ch] font-serif text-[clamp(30px,5vw,58px)] font-normal leading-[1.08] tracking-[0.03em] text-snow">
              <MaskedWords segments={[{ text: "Hacking, off the road entirely" }]} />
            </h2>
            <p className="mt-[18px] max-w-[46ch] font-quote text-[clamp(16px,1.9vw,20px)] italic leading-[1.6] text-cream/90">
              A unique off-road route through private access to a beautiful
              nature reserve. Ridden quietly, in small groups, with the
              reserve treated with the respect it deserves.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
