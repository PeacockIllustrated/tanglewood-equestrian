"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import { MaskedWords } from "@/components/masked-words";
import heroImage from "@/public/images/hero.jpg";

const EASE = [0.22, 1, 0.36, 1] as const;

/*
  Signature one. The complete Tanglewood Equestrian lockup, the mark and the
  wordmark together, front and centre over a golden-hour landscape.

  The opening is gated: a server-rendered charcoal preload scrim with the
  horse mark holds the frame until the fonts and the hero image are ready
  (with a short minimum hold and a hard timeout), then slides away as the
  hero timeline fires. That way the reveal lands identically on every
  connection. The scrim has a pure-CSS self-destruct for the no-JavaScript
  case, and reduced motion skips both the scrim and the choreography.

  Depth comes from three scroll planes moving at different rates: the
  landscape translates down, the centre content rises and fades a little
  faster, and the scroll cue and location line, nearest the viewer, fade
  first. A charcoal wash deepens at the foot as the next section arrives.
*/
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  // The preload gate: the hero image plus a minimum hold, capped by a short
  // timeout so a slow network can never strand the scrim. The lockup that
  // leads the reveal is an SVG, so fonts are deliberately not waited on;
  // they are all but guaranteed to have arrived by the time the headline
  // rises a second and a half later.
  const [imgReady, setImgReady] = useState(false);
  const [minHold, setMinHold] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
    const hold = setTimeout(() => setMinHold(true), 800);
    const cap = setTimeout(() => setTimedOut(true), 2400);
    return () => {
      clearTimeout(hold);
      clearTimeout(cap);
    };
  }, []);

  const ready = Boolean(reduceMotion) || timedOut || (imgReady && minHold);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Three depth planes plus a settling wash, all disabled under reduced motion.
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-34%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const edgeOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const washOpacity = useTransform(scrollYProgress, [0.35, 1], [0, 0.45]);

  const fadeUp = (delay: number): Variants => ({
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE, delay } },
  });

  const animateTo = reduceMotion ? undefined : ready ? "visible" : "hidden";

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex h-[100svh] min-h-[640px] items-center justify-center overflow-hidden bg-charcoal"
    >
      {/* Farthest plane: parallax + slow-scale landscape. Only the hero is priority. */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ y: reduceMotion ? undefined : bgY }}
      >
        <motion.div
          className="absolute inset-0"
          initial={reduceMotion ? false : { scale: 1.08 }}
          animate={reduceMotion ? undefined : ready ? { scale: 1.16 } : { scale: 1.08 }}
          transition={{ duration: 9, ease: "easeOut" }}
        >
          <Image
            src={heroImage}
            alt="The Tanglewood Equestrian paddocks at golden hour, with the Northumberland countryside beyond."
            fill
            priority
            sizes="100vw"
            placeholder="blur"
            onLoad={() => setImgReady(true)}
            className="object-cover object-center"
          />
        </motion.div>
      </motion.div>

      {/* Scrim: a soft centre vignette keeps the lockup legible, with the usual
          top and bottom gradients for the nav and the scroll cue. */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 64% at 50% 46%, rgba(46,43,40,0.52) 0%, rgba(46,43,40,0) 70%), linear-gradient(to bottom, rgba(46,43,40,0.5) 0%, rgba(46,43,40,0) 24%, rgba(46,43,40,0) 60%, rgba(46,43,40,0.72) 100%)",
        }}
      />

      {/* A charcoal wash that deepens as the hero hands over to the page. */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 z-[2] bg-charcoal"
          style={{ opacity: washOpacity }}
        />
      )}

      {/* Middle plane: the centre content, rising and fading slightly ahead of
          the landscape for real depth. */}
      <motion.div
        className="relative z-[3] mx-auto flex w-full max-w-[var(--container-page)] flex-col items-center px-pad text-center"
        style={
          reduceMotion ? undefined : { y: contentY, opacity: contentOpacity }
        }
      >
        <motion.p
          variants={fadeUp(0.45)}
          initial={reduceMotion ? false : "hidden"}
          animate={animateTo}
          className="font-body text-[clamp(10px,1.1vw,12px)] font-semibold uppercase tracking-[0.34em] text-orange-soft"
        >
          Livery, coaching and community
        </motion.p>

        {/* The entire TWE lockup, mark and wordmark, as carried in the nav. */}
        <motion.div
          initial={
            reduceMotion ? false : { opacity: 0, scale: 1.06, clipPath: "inset(0 100% 0 0)" }
          }
          animate={
            reduceMotion
              ? undefined
              : ready
                ? { opacity: 1, scale: 1, clipPath: "inset(0 0% 0 0)" }
                : { opacity: 0, scale: 1.06, clipPath: "inset(0 100% 0 0)" }
          }
          transition={{
            duration: 1.4,
            ease: EASE,
            delay: 0.5,
            opacity: { duration: 0.45, delay: 0.5 },
          }}
          className="mt-[clamp(22px,4vh,40px)] w-[min(86vw,680px)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/twe-logo-reversed.svg"
            alt="Tanglewood Equestrian"
            className="h-auto w-full"
          />
        </motion.div>

        {/* The strapline rises word by word through a masked reveal. */}
        <h1 className="mt-[clamp(26px,5vh,44px)] font-serif text-[clamp(18px,2.6vw,30px)] font-normal leading-[1.2] tracking-[0.06em] text-snow">
          <MaskedWords
            segments={[{ text: "An exceptional experience" }]}
            active={reduceMotion ? undefined : ready}
            delay={1.55}
            stagger={0.09}
          />
        </h1>
        <motion.p
          variants={fadeUp(1.95)}
          initial={reduceMotion ? false : "hidden"}
          animate={animateTo}
          className="mt-[8px] font-quote text-[clamp(16px,2vw,22px)] italic text-snow/95"
        >
          for horse and rider
        </motion.p>
      </motion.div>

      {/* Nearest plane: the scroll cue, first to fade as scrolling begins. */}
      <motion.div
        aria-hidden="true"
        variants={fadeUp(2.3)}
        initial={reduceMotion ? false : "hidden"}
        animate={animateTo}
        className="absolute bottom-[26px] left-1/2 z-[3] -translate-x-1/2"
      >
        <motion.div
          className="flex flex-col items-center gap-[10px]"
          style={reduceMotion ? undefined : { opacity: edgeOpacity }}
        >
          <span className="font-body text-[9.5px] font-semibold uppercase tracking-[0.3em] text-snow/80">
            Scroll
          </span>
          <span className="relative h-[42px] w-px overflow-hidden bg-gradient-to-b from-orange-soft to-transparent">
            {!reduceMotion && (
              <motion.span
                className="absolute left-0 top-0 h-1/2 w-full bg-cream"
                initial={{ y: "-100%" }}
                animate={{ y: "300%" }}
                transition={{ duration: 1.9, ease: EASE, repeat: Infinity, repeatDelay: 0.2 }}
              />
            )}
          </span>
        </motion.div>
      </motion.div>

      {/* Quiet location line, bottom-right, on the same near plane. */}
      <motion.p
        variants={fadeUp(2.45)}
        initial={reduceMotion ? false : "hidden"}
        animate={animateTo}
        className="absolute bottom-[30px] right-pad z-[3] hidden text-right font-body text-[10.5px] font-medium uppercase tracking-[0.22em] text-snow/75 sm:block"
      >
        <motion.span
          className="block"
          style={reduceMotion ? undefined : { opacity: edgeOpacity }}
        >
          Shadfen Park Farm, Morpeth, Northumberland
        </motion.span>
      </motion.p>

      {/* The preload scrim. Server-rendered so it is the first paint; CSS
          hides it under reduced motion and fades it out on its own without
          JavaScript (see globals.css). Once dismissed it stays mounted,
          parked above the viewport: unmounting it would invalidate the
          mark's early largest-contentful-paint entry. */}
      <motion.div
        // Once hydrated, the pure-CSS no-JS fallback is cancelled so it can
        // never fade the scrim underneath the orchestrated exit.
        className={hydrated ? "preload-overlay preload-overlay-js" : "preload-overlay"}
        aria-hidden="true"
        initial={false}
        animate={ready ? { y: "-100%" } : { y: "0%" }}
        transition={{ duration: 0.85, ease: EASE, delay: 0.1 }}
      >
          {/* A real img, deliberately large: it is in the first HTML and
              paints with the first contentful paint, so it anchors the
              largest contentful paint early rather than leaving it to the
              gated lockup reveal. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/twe-icon-reversed.svg"
            alt=""
            width={267}
            height={221}
            fetchPriority="high"
            className="preload-mark"
          />
          <span className="preload-rule" />
      </motion.div>
    </section>
  );
}
