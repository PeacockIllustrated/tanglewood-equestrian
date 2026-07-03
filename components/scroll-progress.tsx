"use client";

import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";

/*
  A thin orange line at the very top of the page that scales with scroll
  progress. The spring smoothing is the only "motion" here, so under reduced
  motion the bar maps straight to scroll position with no easing.
*/
export function ScrollProgress() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });
  const scaleX = reduceMotion ? scrollYProgress : smooth;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[130] h-[2px] origin-left bg-orange"
    />
  );
}
