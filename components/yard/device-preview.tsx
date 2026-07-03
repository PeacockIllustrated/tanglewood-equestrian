"use client";

import { useEffect, useRef, useState } from "react";

/*
  The device frames. Each module preview is loaded as a real page in an
  iframe: at a desktop width inside a browser-style frame, scaled to fit,
  and at true phone width inside a bezel. Because they are real viewports,
  the phone frame shows the genuine mobile layout, not a squeezed desktop
  one, and both stay fully interactive.

  On large screens the two stack vertically, the desktop frame first at the
  full content width so its UI is genuinely readable, with the phone frame
  centred beneath it. Below the desktop breakpoint, only the phone frame is
  shown: anyone on a phone is already holding the desktop story's
  counterpart.
*/
const DESKTOP = { width: 1240, height: 780 };
const PHONE = { width: 390, height: 720 };

function ScaledViewport({
  src,
  width,
  height,
  title,
}: {
  src: string;
  width: number;
  height: number;
  title: string;
}) {
  const holderRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useEffect(() => {
    const el = holderRef.current;
    if (!el) return;
    // A zero width means the holder is hidden (a mid-layout moment); keep
    // the last good scale rather than collapsing the frame.
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(Math.min(1, w / width));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [width]);

  return (
    <div ref={holderRef} className="w-full">
      <div
        className="overflow-hidden"
        style={{ height: scale === null ? undefined : height * scale }}
      >
        {scale !== null ? (
          <iframe
            src={src}
            title={title}
            loading="lazy"
            width={width}
            height={height}
            className="border-0 bg-paper"
            style={{
              width,
              height,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
          />
        ) : null}
      </div>
    </div>
  );
}

export function DevicePreview({ slug, label }: { slug: string; label: string }) {
  const src = `/embed/${slug}`;

  return (
    <div>
      <div className="flex flex-col gap-[clamp(20px,3vw,36px)]">
        {/* The desktop frame, large screens only. */}
        <div className="hidden lg:block">
          <div className="border border-hair bg-white/40">
            <div className="flex items-center gap-[10px] border-b border-hair px-[14px] py-[9px]">
              <span aria-hidden="true" className="flex gap-[5px]">
                <span className="h-[7px] w-[7px] bg-hair-dark" />
                <span className="h-[7px] w-[7px] bg-hair-dark" />
                <span className="h-[7px] w-[7px] bg-hair-dark" />
              </span>
              <span className="flex-1 truncate text-center font-body text-[11px] text-grey">
                yard.tanglewoodequestrian.co.uk/{slug}
              </span>
            </div>
            <ScaledViewport
              src={src}
              width={DESKTOP.width}
              height={DESKTOP.height}
              title={`${label}, desktop preview`}
            />
          </div>
          <p className="mt-[8px] text-center font-body text-[11px] uppercase tracking-[0.18em] text-grey">
            Desktop, scaled to fit
          </p>
        </div>

        {/* The phone frame, always present. The rounded corners here are a
            deliberate exception to the square-corner brand rule: this is a
            picture of a physical handset, not a UI surface. */}
        <div className="mx-auto w-full max-w-[414px]">
          <div className="rounded-[34px] border border-hair-dark bg-charcoal p-[10px]">
            <div className="flex justify-center pb-[8px] pt-[2px]" aria-hidden="true">
              <span className="h-[5px] w-[52px] rounded-full bg-[#57534D]" />
            </div>
            <div className="overflow-hidden rounded-[20px]">
              <ScaledViewport
                src={src}
                width={PHONE.width}
                height={PHONE.height}
                title={`${label}, mobile preview`}
              />
            </div>
            <div className="flex justify-center pb-[2px] pt-[8px]" aria-hidden="true">
              <span className="h-[4px] w-[96px] rounded-full bg-[#57534D]" />
            </div>
          </div>
          <p className="mt-[10px] text-center font-body text-[11px] uppercase tracking-[0.18em] text-grey">
            Mobile, actual size
          </p>
        </div>
      </div>

      <p className="mt-[16px] hidden text-center font-quote text-[13px] italic leading-[1.6] text-grey lg:block">
        Both previews are live. Tap around in either; they keep their own
        state, like two people using the app at once.
      </p>
      <p className="mt-[16px] text-center font-quote text-[13px] italic leading-[1.6] text-grey lg:hidden">
        The preview is live; tap around, it is the real thing at phone size.
      </p>
    </div>
  );
}
