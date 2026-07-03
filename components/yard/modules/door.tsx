"use client";

import { useState } from "react";
import Link from "next/link";
import {
  HANDOVER_FLAGS,
  INITIAL_OCCUPANTS,
  SEED_UPDATES,
  STABLES,
  horseById,
  relativeDay,
} from "@/lib/yard-demo";

/*
  The physical layer: one printed Onesign Lynx code on every stable door.
  The code itself never changes; which horse it resolves to is a setting,
  changed in software when the yard moves horses round, so nothing is ever
  reprinted or peeled off a door. This page simulates both halves: pick a
  door to see what a scan shows, and move the horses round to prove the
  printed codes stay put while the destinations follow the horses.
*/

/*
  A decorative, deterministic code pattern so the door tiles read as what
  they are. It is not a real, scannable code; the real ones come from Lynx.
*/
function FauxCode({ seed, className }: { seed: number; className?: string }) {
  const N = 15;
  const finder = (x: number, y: number, ox: number, oy: number) => {
    const dx = x - ox;
    const dy = y - oy;
    if (dx < 0 || dx > 4 || dy < 0 || dy > 4) return null;
    if (dx === 0 || dx === 4 || dy === 0 || dy === 4) return true;
    return dx === 2 && dy === 2;
  };
  const cells: { x: number; y: number }[] = [];
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const f =
        finder(x, y, 0, 0) ?? finder(x, y, N - 5, 0) ?? finder(x, y, 0, N - 5);
      const on = f !== null ? f : (x * 3 + y * 7 + seed * 11 + x * y) % 5 < 2;
      if (on) cells.push({ x, y });
    }
  }
  return (
    <svg viewBox={`0 0 ${N} ${N}`} className={className} aria-hidden="true">
      {cells.map((c) => (
        <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width={1} height={1} fill="currentColor" />
      ))}
    </svg>
  );
}

export function DoorModule() {
  // occupants[i] is the horse currently in STABLES[i]. Rotating the yard
  // shifts the horses one door along; the doors, and their printed codes,
  // never move.
  const [occupants, setOccupants] = useState<string[]>(INITIAL_OCCUPANTS);
  const [selected, setSelected] = useState(0);
  const [rotated, setRotated] = useState(false);

  const rotate = () => {
    setOccupants([occupants[occupants.length - 1], ...occupants.slice(0, -1)]);
    setRotated(true);
  };

  const horse = horseById(occupants[selected]);
  const flags = HANDOVER_FLAGS.filter((f) => horse && f.body.includes(horse.name));
  const latestUpdate = SEED_UPDATES.find(
    (u) => u.horseId === horse?.id && !u.fromOwner
  );

  return (
    <>
      <div className="grid gap-[14px] lg:grid-cols-[1.05fr_0.95fr]">
        {/* The row of doors */}
        <section aria-label="The stable doors" className="border border-hair bg-white/40 p-[clamp(18px,3vw,26px)]">
          <div className="flex flex-wrap items-baseline justify-between gap-[10px]">
            <p className="font-body text-[10.5px] font-semibold uppercase tracking-[0.2em] text-grey">
              Pick a door to scan
            </p>
            <button
              type="button"
              onClick={rotate}
              className="bg-charcoal px-[16px] py-[9px] font-display text-[12.5px] font-medium text-cream"
            >
              Move the horses round
            </button>
          </div>

          <div className="mt-[14px] grid grid-cols-2 gap-[10px] sm:grid-cols-3">
            {STABLES.map((s, i) => {
              const occupant = horseById(occupants[i]);
              const active = selected === i;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelected(i)}
                  aria-pressed={active}
                  className={[
                    "flex flex-col items-start gap-[8px] border p-[14px] text-left transition-colors duration-200",
                    active
                      ? "border-charcoal bg-charcoal text-cream"
                      : "border-hair text-charcoal hover:border-orange",
                  ].join(" ")}
                >
                  <FauxCode
                    seed={s.seed}
                    className={`h-[44px] w-[44px] ${active ? "text-cream" : "text-charcoal"}`}
                  />
                  <span className="font-body text-[10px] font-semibold uppercase tracking-[0.16em] opacity-70">
                    {s.label}
                  </span>
                  <span className="font-display text-[15px] font-semibold leading-none">
                    {occupant?.name}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-[14px] min-h-[20px] font-quote text-[12.5px] italic leading-[1.6] text-grey">
            {rotated
              ? "Every horse just moved one door along. Look at the codes: not one of them changed, only where they point. That is the whole trick, and it is why nothing ever needs reprinting."
              : "The patterns above stand in for real Onesign Lynx codes, printed once and screwed to the doors."}
          </p>
        </section>

        {/* What the scan opens */}
        <section aria-label="What a scan shows" className="border border-hair bg-white/40 p-[clamp(18px,3vw,26px)]">
          <p className="font-body text-[10.5px] font-semibold uppercase tracking-[0.2em] text-grey">
            What a scan of {STABLES[selected].label.toLowerCase()} opens
          </p>

          <div className="mt-[12px] border-b border-hair pb-[12px]">
            <p className="font-display text-[22px] font-semibold leading-none text-charcoal">
              {horse?.name}
            </p>
            <p className="mt-[6px] font-body text-[12.5px] text-grey">
              {horse?.livery} · owner {horse?.owner}
            </p>
          </div>

          {flags.length > 0 ? (
            <div className="mt-[14px]">
              <p className="font-body text-[10px] font-semibold uppercase tracking-[0.18em] text-orange">
                Standing instructions
              </p>
              <ul className="mt-[6px] flex flex-col gap-[6px]">
                {flags.map((f) => (
                  <li
                    key={f.id}
                    className="border-l-2 border-orange bg-cream py-[8px] pl-[12px] pr-[8px] font-body text-[13px] leading-[1.55] text-ink"
                  >
                    {f.body}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="mt-[14px] font-quote text-[13px] italic text-grey">
              No standing instructions for {horse?.name} today.
            </p>
          )}

          {latestUpdate ? (
            <div className="mt-[14px]">
              <p className="font-body text-[10px] font-semibold uppercase tracking-[0.18em] text-grey">
                Latest update · {relativeDay(latestUpdate.daysAgo)}
              </p>
              <p className="mt-[6px] font-body text-[13.5px] leading-[1.6] text-ink">
                {latestUpdate.body}
              </p>
            </div>
          ) : null}

          <div className="mt-[18px] border-t border-hair pt-[14px]">
            <p className="font-body text-[10px] font-semibold uppercase tracking-[0.18em] text-grey">
              Straight from the door
            </p>
            {/* These stay inside the embed world, so tapping them inside a
                device frame navigates the frame like the real app would. */}
            <div className="mt-[8px] flex flex-wrap gap-[8px]">
              <Link
                href="/embed/extras"
                className="border border-hair px-[14px] py-[9px] font-display text-[12.5px] font-medium text-charcoal transition-colors duration-200 hover:border-orange hover:text-orange"
              >
                Log an extra
              </Link>
              <Link
                href="/embed/updates"
                className="border border-hair px-[14px] py-[9px] font-display text-[12.5px] font-medium text-charcoal transition-colors duration-200 hover:border-orange hover:text-orange"
              >
                Open the feed
              </Link>
              <Link
                href="/embed/handover"
                className="border border-hair px-[14px] py-[9px] font-display text-[12.5px] font-medium text-charcoal transition-colors duration-200 hover:border-orange hover:text-orange"
              >
                The care board
              </Link>
            </div>
            <p className="mt-[10px] font-quote text-[12px] italic leading-[1.6] text-grey">
              Who scans decides what opens: the team lands on the tools, an
              owner lands on their own horse&apos;s feed, and anyone else sees
              a polite card with the yard&apos;s number.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
