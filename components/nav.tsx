"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/*
  Primary navigation. The links are the inner pages of the site; the call to
  action stays an in-page anchor because the visit section and enquiry form
  close every page, so it always eases to the form on the page you are on.
  The transparent-over-dark state keys off whichever section carries
  id="top": the hero on the landing page, the charcoal header band on the
  inner pages.
*/
const NAV_LINKS = [
  { label: "Livery", href: "/livery" },
  { label: "Facilities", href: "/facilities" },
  { label: "The hub", href: "/hub" },
  { label: "Coaching", href: "/coaching" },
] as const;

const CTA = { label: "Arrange a visit", href: "#visit" } as const;

export function Nav() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Transparent over the hero, solid once the hero is mostly out of view.
  // Observing the hero element keeps this robust to any hero height and
  // viewport, rather than guessing a scroll distance. A scroll-distance
  // fallback covers pages that have no hero.
  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero || typeof IntersectionObserver === "undefined") {
      const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.6);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }
    const io = new IntersectionObserver(
      ([entry]) => setSolid(entry.intersectionRatio < 0.5),
      { threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    burgerRef.current?.focus();
  }, []);

  // Lock body scroll, move focus into the menu, and close on Escape while open.
  useEffect(() => {
    if (!menuOpen) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new Event("twe:lock-scroll"));

    const firstLink = overlayRef.current?.querySelector<HTMLElement>("a, button");
    firstLink?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
        return;
      }
      if (e.key !== "Tab") return;
      // Keep focus within the overlay while it is open.
      const focusables = overlayRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (!focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = overflow;
      window.dispatchEvent(new Event("twe:unlock-scroll"));
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, closeMenu]);

  // While the menu is open the bar blends into the charcoal overlay, so it
  // reverts to its transparent, dark-ground treatment regardless of scroll
  // position. onDark drives the cream-over-dark colouring of the burger.
  const barSolid = solid && !menuOpen;
  const onDark = !barSolid;

  return (
    <>
      <nav
        aria-label="Primary"
        className={[
          "fixed inset-x-0 top-0 z-[120] flex items-center justify-between px-pad",
          "transition-[background-color,padding,border-color,box-shadow] duration-500 ease-out-quint",
          "border-b",
          barSolid
            ? "border-hair bg-paper/92 py-[14px] backdrop-blur-md backdrop-saturate-150"
            : "border-transparent bg-transparent py-[22px]",
        ].join(" ")}
      >
        <Link
          href="/"
          aria-label="Tanglewood Equestrian, home"
          onClick={() => {
            if (menuOpen) closeMenu();
          }}
          className={[
            "relative block w-auto",
            "transition-[height] duration-500 ease-out-quint",
            barSolid ? "h-[38px]" : "h-[46px]",
          ].join(" ")}
        >
          {/* Both lockups are stacked and crossfaded so the swap never reflows. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/twe-logo-reversed.svg"
            alt=""
            aria-hidden="true"
            className={[
              "block h-full w-auto transition-opacity duration-500 ease-out-quint",
              barSolid ? "opacity-0" : "opacity-100",
            ].join(" ")}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/twe-logo.svg"
            alt=""
            aria-hidden="true"
            className={[
              "absolute inset-y-0 left-0 h-full w-auto transition-opacity duration-500 ease-out-quint",
              barSolid ? "opacity-100" : "opacity-0",
            ].join(" ")}
          />
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-[38px] md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={[
                  "group relative py-1 font-display text-sm font-medium tracking-[0.01em]",
                  "transition-colors duration-300 hover:text-orange",
                  active ? "text-orange" : barSolid ? "text-ink" : "text-cream",
                ].join(" ")}
              >
                {link.label}
                <span
                  className={[
                    "absolute bottom-0 left-0 h-[1.5px] bg-orange transition-[width] duration-300 ease-out-quint",
                    active ? "w-full" : "w-0 group-hover:w-full",
                  ].join(" ")}
                />
              </Link>
            );
          })}
          {/* Cream over the hero, charcoal on the solid bar, for AA contrast
              at this size; the sweep brings the orange on hover instead. */}
          <a
            href={CTA.href}
            className={[
              "group relative overflow-hidden px-[22px] py-[11px] font-display text-sm font-medium tracking-[0.02em]",
              "transition-colors duration-500 ease-out-quint",
              barSolid ? "bg-charcoal" : "bg-cream",
            ].join(" ")}
          >
            <span
              className={[
                "relative z-[1] transition-colors duration-[450ms] group-hover:text-charcoal",
                barSolid ? "text-cream" : "text-charcoal",
              ].join(" ")}
            >
              {CTA.label}
            </span>
            <span className="absolute inset-0 z-0 translate-y-full bg-orange transition-transform duration-[450ms] ease-out-quint group-hover:translate-y-0" />
          </a>
        </div>

        {/* Mobile burger */}
        <button
          ref={burgerRef}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
          className="relative z-[110] flex h-10 w-10 flex-col items-center justify-center gap-[6px] md:hidden"
        >
          <span
            className={[
              "block h-[2px] w-[26px] transition-all duration-300 ease-out-quint",
              onDark ? "bg-cream" : "bg-ink",
              menuOpen ? "translate-y-[8px] rotate-45" : "",
            ].join(" ")}
          />
          <span
            className={[
              "block h-[2px] w-[26px] transition-all duration-300 ease-out-quint",
              onDark ? "bg-cream" : "bg-ink",
              menuOpen ? "opacity-0" : "opacity-100",
            ].join(" ")}
          />
          <span
            className={[
              "block h-[2px] w-[26px] transition-all duration-300 ease-out-quint",
              onDark ? "bg-cream" : "bg-ink",
              menuOpen ? "-translate-y-[8px] -rotate-45" : "",
            ].join(" ")}
          />
        </button>
      </nav>

      {/* Mobile overlay menu */}
      <div
        id="mobile-menu"
        ref={overlayRef}
        // `inert` keeps the closed menu out of the tab order and the AT tree.
        inert={!menuOpen}
        className={[
          "fixed inset-0 z-[110] flex flex-col justify-center px-pad md:hidden",
          "bg-charcoal transition-transform duration-[600ms] ease-in-out",
          menuOpen ? "translate-y-0" : "-translate-y-full",
        ].join(" ")}
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              aria-current={pathname === link.href ? "page" : undefined}
              className={[
                "border-b border-hair-dark py-[10px] font-serif text-[clamp(34px,9vw,64px)] font-normal tracking-[0.04em] transition-[color,padding-left] duration-300 ease-out-quint hover:pl-[14px] hover:text-orange",
                pathname === link.href ? "text-orange-soft" : "text-cream",
              ].join(" ")}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={CTA.href}
            onClick={closeMenu}
            className="border-b border-hair-dark py-[10px] font-serif text-[clamp(34px,9vw,64px)] font-normal tracking-[0.04em] text-orange transition-[padding-left] duration-300 ease-out-quint hover:pl-[14px]"
          >
            {CTA.label}
          </a>
        </nav>
        <p className="mt-[42px] font-quote text-[18px] italic text-orange-soft">
          An exceptional experience for horse and rider
        </p>
      </div>
    </>
  );
}
