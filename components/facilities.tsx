"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/eyebrow";
import { MaskedWords } from "@/components/masked-words";
import arena from "@/public/images/arena.jpg";
import stables from "@/public/images/stables.jpg";
import walker from "@/public/images/walker.jpg";
import hacking from "@/public/images/hacking.jpg";
import hub from "@/public/images/hub.jpg";

/*
  Signature two. The five facilities, each defined once and reused across the
  desktop reveal panel and the mobile cards. Names and captions are verbatim
  from CONTENT.md; the image mapping follows it exactly.

  On desktop the gallery pins for a few viewport-heights and scroll progress
  scrubs through the facilities, so simply moving down the page plays the
  whole set. Hovering, focusing or clicking a name still takes over
  immediately, exactly as before, and hands back to the scrub when the
  pointer leaves. Under reduced motion there is no pinning and no scrub, just
  the hover and focus driven crossfade in normal document flow. On mobile the
  split is dropped for stacked full-bleed cards.
*/
type Facility = {
  name: string;
  caption: string;
  image: StaticImageData;
  alt: string;
};

const FACILITIES: Facility[] = [
  {
    name: "Floodlit arena",
    caption: "An Olympic-sized, floodlit arena with a full set of show jumps.",
    image: arena,
    alt: "A rider schooling in the Olympic-sized floodlit arena.",
  },
  {
    name: "Indoor stables",
    caption: "Spacious indoor stables, with stable CCTV access for peace of mind.",
    image: stables,
    alt: "Spacious indoor stabling at Tanglewood Equestrian.",
  },
  {
    name: "Horse walker and lunge pen",
    caption: "A powered horse walker and dedicated lunge pen for measured exercise.",
    image: walker,
    alt: "The powered horse walker and dedicated lunge pen.",
  },
  {
    name: "Off-road hacking",
    caption: "A private, off-road hacking route through a beautiful nature reserve.",
    image: hacking,
    alt: "The private off-road hacking route through the nature reserve.",
  },
  {
    name: "The communal hub",
    caption: "A communal hub in the Barn, with kitchen and seating, available for private hire.",
    image: hub,
    alt: "The communal hub in the Barn, with kitchen and seating.",
  },
];

const idx = (i: number) => String(i + 1).padStart(2, "0");

export function Facilities() {
  const reduceMotion = useReducedMotion();

  // The scrub index follows scroll while pinned; an override from hover,
  // focus or click wins while it is present, and crossing a scrub step
  // boundary hands control back to the scroll so a resting pointer can never
  // deaden the pinned travel.
  const [scrollIndex, setScrollIndex] = useState(0);
  const [override, setOverride] = useState<number | null>(null);

  const pinRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const finePointer = useRef(false);
  const lastStep = useRef(0);

  const { scrollYProgress } = useScroll({
    target: pinRef,
    offset: ["start start", "end end"],
  });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(
      FACILITIES.length - 1,
      Math.max(0, Math.floor(v * FACILITIES.length))
    );
    if (next !== lastStep.current) {
      lastStep.current = next;
      setScrollIndex(next);
      setOverride(null);
    }
  });

  // The pinning itself is pure CSS (see .fac-pin in globals.css), applied
  // only at md-and-up without reduced motion, so the server markup is
  // identical for everyone. The scrub index is likewise ignored under
  // reduced motion, where hover and focus alone drive the panel.
  const scrubbing = !reduceMotion;
  const active = override ?? (scrubbing ? scrollIndex : 0);

  // Pointer parallax only on devices with a fine pointer, and never under
  // reduced motion, so it cannot interfere with touch scrolling.
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    finePointer.current = fine && !calm;
  }, []);

  const select = (i: number) => {
    setOverride(i);
    imageRefs.current.forEach((el) => {
      if (el) el.style.transform = "";
    });
  };

  const release = () => {
    if (scrubbing) setOverride(null);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!finePointer.current) return;
    const panel = panelRef.current;
    const el = imageRefs.current[active];
    if (!panel || !el) return;
    const r = panel.getBoundingClientRect();
    const dx = (e.clientX - r.left) / r.width - 0.5;
    const dy = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `scale(1.06) translate(${dx * -10}px, ${dy * -10}px)`;
  };

  const onPointerLeave = () => {
    const el = imageRefs.current[active];
    if (el) el.style.transform = "";
  };

  const gallery = (
    <div className="hidden w-full grid-cols-[1.05fr_0.95fr] items-center gap-[clamp(36px,5vw,80px)] md:grid">
      <ul className="flex flex-col" onMouseLeave={release} onBlur={release}>
        {FACILITIES.map((f, i) => {
          const isActive = i === active;
          return (
            <li key={f.name} className="border-t border-hair last:border-b">
              <button
                type="button"
                onMouseEnter={() => select(i)}
                onMouseMove={() => select(i)}
                onFocus={() => select(i)}
                onClick={() => select(i)}
                aria-pressed={isActive}
                className={[
                  "flex w-full items-baseline gap-[20px] py-[26px] text-left transition-[padding,color] duration-[450ms] ease-out-quint",
                  isActive ? "pl-[12px] text-orange" : "text-charcoal hover:text-orange",
                ].join(" ")}
              >
                <span
                  className={[
                    "min-w-[26px] font-display text-[13px] font-medium transition-colors duration-[450ms]",
                    isActive ? "text-orange" : "text-grey",
                  ].join(" ")}
                >
                  {idx(i)}
                </span>
                <span className="font-display text-[clamp(21px,2.7vw,32px)] font-medium leading-[1.05] tracking-[-0.018em]">
                  {f.name}
                </span>
                <span
                  aria-hidden="true"
                  className={[
                    "ml-auto self-center text-[20px] text-orange transition-all duration-[450ms] ease-out-quint",
                    isActive ? "translate-x-0 opacity-100" : "-translate-x-[8px] opacity-0",
                  ].join(" ")}
                >
                  &rarr;
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div
        ref={panelRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="relative aspect-[4/5] max-h-[76svh] w-full overflow-hidden bg-cream"
      >
        {FACILITIES.map((f, i) => {
          const isActive = i === active;
          return (
            <div
              key={f.name}
              ref={(el) => {
                imageRefs.current[i] = el;
              }}
              className={[
                "absolute inset-0 transition-[opacity,transform] duration-[800ms] ease-out-quint will-change-transform",
                isActive ? "opacity-100" : "scale-[1.08] opacity-0",
              ].join(" ")}
              aria-hidden={!isActive}
            >
              <Image
                src={f.image}
                alt={f.alt}
                fill
                sizes="(min-width: 768px) 45vw, 0px"
                placeholder="blur"
                // The first facility fronts the gallery the moment it pins,
                // so it loads eagerly; the rest wait their turn.
                loading={i === 0 ? "eager" : undefined}
                className="object-cover"
              />
            </div>
          );
        })}

        {/* Caption overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[2]"
          style={{
            background:
              "linear-gradient(to top, rgba(46,43,40,0.78) 0%, rgba(46,43,40,0) 100%)",
          }}
        >
          <div className="relative px-[28px] pb-[26px] pt-[60px]">
            {FACILITIES.map((f, i) => (
              <p
                key={f.name}
                className={[
                  "font-quote text-[clamp(14px,1.5vw,18px)] italic leading-[1.5] text-cream transition-all duration-[600ms] ease-out-quint",
                  i === active
                    ? "relative opacity-100"
                    : "pointer-events-none absolute inset-x-[28px] bottom-[26px] translate-y-[10px] opacity-0",
                ].join(" ")}
              >
                {f.caption}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section id="facilities" className="scroll-mt-24 bg-paper py-[clamp(80px,13vh,150px)]">
      <div className="mx-auto w-full max-w-[var(--container-page)] px-pad">
        {/* Head */}
        <div className="mb-[clamp(40px,6vh,60px)] flex flex-wrap items-end justify-between gap-[24px]">
          <div>
            <Reveal>
              <Eyebrow>Facilities</Eyebrow>
            </Reveal>
            <h2 className="mt-[16px] font-serif text-[clamp(30px,5vw,62px)] font-normal leading-[1.06] tracking-[0.03em] text-charcoal">
              <MaskedWords segments={[{ text: "Everything your horse deserves" }]} />
            </h2>
          </div>
          <Reveal delay={0.3} className="flex flex-col items-start gap-[8px] sm:items-end">
            <p className="font-display text-[13px] font-medium tracking-[0.04em] text-grey">
              Five reasons to visit
            </p>
            <Link
              href="/facilities"
              className="group relative inline-flex items-center gap-[8px] font-display text-[13.5px] font-medium text-charcoal transition-colors duration-300 hover:text-orange"
            >
              The full complement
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

        {/* Desktop: pinned and scroll-scrubbed via the .fac-pin media query,
            which stands down under reduced motion and below md. */}
        <div ref={pinRef} className="fac-pin hidden md:block">
          <div className="fac-sticky">{gallery}</div>
        </div>

        {/* Mobile cards */}
        <div className="flex flex-col gap-[34px] md:hidden">
          {FACILITIES.map((f, i) => (
            <Reveal as="figure" key={f.name}>
              <div className="relative aspect-[3/4] overflow-hidden bg-cream">
                <Image
                  src={f.image}
                  alt={f.alt}
                  fill
                  sizes="(max-width: 767px) 100vw, 0px"
                  placeholder="blur"
                  loading={i === 0 ? "eager" : undefined}
                  className="object-cover"
                />
              </div>
              <figcaption className="pt-[18px]">
                <span className="font-display text-[12px] font-medium tracking-[0.04em] text-orange">
                  {idx(i)}
                </span>
                <p className="mb-[8px] mt-[6px] font-display text-[clamp(22px,6vw,30px)] font-medium tracking-[-0.018em] text-charcoal">
                  {f.name}
                </p>
                <p className="max-w-[42ch] font-quote text-[15.5px] italic leading-[1.5] text-grey">
                  {f.caption}
                </p>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
