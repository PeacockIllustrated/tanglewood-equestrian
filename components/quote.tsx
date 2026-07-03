"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import { HorseMark } from "@/components/horse-mark";

const EASE = [0.22, 1, 0.36, 1] as const;

// Soft elliptical mask so the watermark dissolves into the charcoal rather than
// cropping at a hard edge.
const MASK = "radial-gradient(ellipse 58% 58% at 50% 50%, #000 32%, transparent 74%)";

/*
  The community pull-quote on charcoal. A large horse mark watermark in
  orange-soft sits behind the words, masked so it melts into the ground and
  drifting gently on scroll. The quote, an orange opening mark, a hairline rule
  and the citation reveal in sequence. The full Tanglewood name stays in this
  emotional moment, per CLAUDE.md.
*/
export function Quote() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const markY = useTransform(scrollYProgress, [0, 1], ["-5%", "7%"]);

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.14, delayChildren: 0.05 } },
  };
  const rise: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
  };
  const pop: Variants = {
    hidden: { opacity: 0, scale: 0.82 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: EASE } },
  };
  const ruleGrow: Variants = {
    hidden: { scaleX: 0 },
    visible: { scaleX: 1, transition: { duration: 0.7, ease: EASE } },
  };

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-charcoal py-[clamp(104px,18vh,200px)] text-center text-cream"
    >
      {/* Ghost mark watermark, decorative. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/2 w-[clamp(440px,64vw,1080px)] -translate-x-1/2 -translate-y-1/2">
          <motion.div
            style={{
              y: reduceMotion ? undefined : markY,
              WebkitMaskImage: MASK,
              maskImage: MASK,
            }}
            className="opacity-[0.09]"
          >
            <HorseMark
              orangeColor="#F0A07E"
              bodyColor="#F0A07E"
              className="h-auto w-full"
            />
          </motion.div>
        </div>
      </div>

      <motion.div
        variants={reduceMotion ? undefined : container}
        initial={reduceMotion ? false : "hidden"}
        whileInView={reduceMotion ? undefined : "visible"}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        className="relative z-[2] mx-auto flex max-w-[50rem] flex-col items-center px-pad"
      >
        <motion.span
          variants={reduceMotion ? undefined : pop}
          aria-hidden="true"
          className="block font-quote text-[clamp(48px,6vw,92px)] italic leading-[0.5] text-orange-soft"
        >
          &ldquo;
        </motion.span>
        <motion.blockquote
          variants={reduceMotion ? undefined : rise}
          className="mt-[clamp(6px,1.6vh,16px)] font-serif text-[clamp(24px,3vw,40px)] font-normal leading-[1.22] tracking-[0.02em] text-cream"
        >
          Tanglewood is more than a yard. It is a community of like-minded
          individuals who value quality, care, and connection.
        </motion.blockquote>
        <motion.span
          variants={reduceMotion ? undefined : ruleGrow}
          aria-hidden="true"
          className="mt-[clamp(30px,4.5vh,48px)] h-px w-[48px] origin-center bg-orange"
        />
        <motion.cite
          variants={reduceMotion ? undefined : rise}
          className="mt-[22px] block font-body text-[11px] font-semibold uppercase not-italic tracking-[0.3em] text-orange-soft"
        >
          A supportive, respectful environment
        </motion.cite>
      </motion.div>
    </section>
  );
}
