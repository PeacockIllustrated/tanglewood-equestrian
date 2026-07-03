"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

/*
  Lenis smooth scrolling, earned by the scroll-scrubbed facilities gallery:
  the scrub reads as liquid rather than stepped. The library is loaded
  dynamically so it never joins the first-paint bundle, it is skipped
  entirely under reduced motion, and touch devices keep native scrolling
  (Lenis's default). In-page anchor clicks are intercepted and eased to the
  same resting position the browser would give them, allowing for the fixed
  nav, and the hash still lands in the address bar.
*/
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let lenis: Lenis | undefined;
    let raf = 0;
    let cancelled = false;
    let removeClick: (() => void) | undefined;

    import("lenis").then(({ default: LenisCtor }) => {
      if (cancelled) return;

      lenis = new LenisCtor({
        duration: 1.05,
        easing: (t: number) => 1 - Math.pow(1 - t, 4),
      });
      document.documentElement.classList.add("lenis-active");

      const loop = (time: number) => {
        lenis?.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);

      // Ease anchor jumps; -96px mirrors the sections' scroll-mt-24.
      const onClick = (e: MouseEvent) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
        const anchor = (e.target as Element | null)?.closest?.('a[href^="#"]');
        if (!anchor) return;
        const id = decodeURIComponent(anchor.getAttribute("href")!.slice(1));
        const el = id ? document.getElementById(id) : null;
        if (!el) return;
        e.preventDefault();
        lenis?.scrollTo(el, { offset: id === "top" ? 0 : -96 });
        history.pushState(null, "", `#${id}`);
      };
      document.addEventListener("click", onClick);

      // The mobile menu locks body scroll; pause Lenis while it is open so
      // wheel input cannot fight the lock on narrow desktop windows.
      const onLock = () => lenis?.stop();
      const onUnlock = () => lenis?.start();
      window.addEventListener("twe:lock-scroll", onLock);
      window.addEventListener("twe:unlock-scroll", onUnlock);

      removeClick = () => {
        document.removeEventListener("click", onClick);
        window.removeEventListener("twe:lock-scroll", onLock);
        window.removeEventListener("twe:unlock-scroll", onUnlock);
      };
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      removeClick?.();
      lenis?.destroy();
      document.documentElement.classList.remove("lenis-active");
    };
  }, []);

  return null;
}
