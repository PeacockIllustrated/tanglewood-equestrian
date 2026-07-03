"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

/*
  A masked word reveal for headings. Each word sits in its own overflow-hidden
  wrapper and rises into place through the clip, so lines appear to be set
  rather than faded in. Words wrap naturally because every wrapper is inline,
  and the spaces live outside the clipping spans so they are never trimmed.
  Segments allow mixed runs inside one heading, for example the italic orange
  phrase in the welcome statement.

  By default the reveal fires once when the heading scrolls into view. Passing
  `active` hands control to a parent timeline instead, which the hero uses to
  hold the headline until the preload gate opens. Under reduced motion the
  words render in place with no animation.
*/
export type WordSegment = { text: string; className?: string };

export function MaskedWords({
  segments,
  className,
  delay = 0,
  stagger = 0.055,
  active,
}: {
  segments: WordSegment[];
  className?: string;
  delay?: number;
  stagger?: number;
  /** When provided, animation is driven by this flag instead of viewport entry. */
  active?: boolean;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <span className={className}>
        {segments.map((s, i) => (
          <span key={i} className={s.className}>
            {s.text}
            {i < segments.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    );
  }

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const rise: Variants = {
    hidden: { y: "115%" },
    visible: { y: "0%", transition: { duration: 0.85, ease: EASE } },
  };

  return (
    <motion.span
      className={className}
      variants={container}
      initial="hidden"
      {...(active === undefined
        ? { whileInView: "visible", viewport: { once: true, margin: "0px 0px -10% 0px" } }
        : { animate: active ? "visible" : "hidden" })}
    >
      {segments.map((segment, si) => {
        const words = segment.text.split(" ");
        const lastSegment = si === segments.length - 1;
        return (
          <span key={si} className={segment.className}>
            {words.map((word, wi) => (
              <span key={wi}>
                <span
                  className="inline-block overflow-hidden pb-[0.13em] align-top"
                  style={{ marginBottom: "-0.13em" }}
                >
                  <motion.span variants={rise} className="inline-block will-change-transform">
                    {word}
                  </motion.span>
                </span>
                {wi < words.length - 1 || !lastSegment ? " " : null}
              </span>
            ))}
          </span>
        );
      })}
    </motion.span>
  );
}
