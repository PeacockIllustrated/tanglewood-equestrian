"use client";

import { useMemo, useState } from "react";
import {
  EXTRAS_CATALOGUE,
  HORSES,
  SEED_EXTRAS,
  extraById,
  horseById,
  pounds,
  relativeDay,
  type ExtraLog,
} from "@/lib/yard-demo";

/*
  The extras capture preview. The whole design brief is speed at the stable
  door: horse, extra, done, in less time than it takes to take a glove off.
  The month view underneath shows where those taps end up, a per-horse
  statement that nothing falls out of. State lives in memory only.
*/
const chipBase =
  "border px-[14px] py-[10px] text-left font-display text-[13.5px] font-medium transition-colors duration-200";
const chipOff = "border-hair text-charcoal hover:border-orange hover:text-orange";
/* Solid charcoal for the selected state; orange stays the hover accent, per
   the button contrast rule in DESIGN.md. */
const chipOn = "border-charcoal bg-charcoal text-cream";

export function ExtrasModule() {
  const [logs, setLogs] = useState<ExtraLog[]>(SEED_EXTRAS);
  const [horse, setHorse] = useState<string | null>(null);
  const [extra, setExtra] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [confirmation, setConfirmation] = useState<string | null>(null);

  const logIt = () => {
    if (!horse || !extra) return;
    const entry: ExtraLog = {
      id: `log-${Date.now()}`,
      horseId: horse,
      extraId: extra,
      note: note.trim() || undefined,
      daysAgo: 0,
    };
    setLogs([entry, ...logs]);
    setConfirmation(
      `Logged: ${extraById(extra)?.label.toLowerCase()} for ${horseById(horse)?.name}, ${pounds(
        extraById(extra)?.price ?? 0
      )} onto the month statement.`
    );
    setHorse(null);
    setExtra(null);
    setNote("");
  };

  const today = logs.filter((l) => l.daysAgo === 0);

  const monthByHorse = useMemo(() => {
    const rows = HORSES.map((h) => {
      const entries = logs.filter((l) => l.horseId === h.id);
      const total = entries.reduce((sum, l) => sum + (extraById(l.extraId)?.price ?? 0), 0);
      return { horse: h, count: entries.length, total };
    }).filter((r) => r.count > 0);
    const grand = rows.reduce((sum, r) => sum + r.total, 0);
    return { rows, grand };
  }, [logs]);

  return (
    <>
      <div className="grid gap-[14px] lg:grid-cols-[1.15fr_0.85fr]">
        {/* The capture flow */}
        <section aria-label="Log an extra" className="border border-hair bg-white/40 p-[clamp(18px,3vw,26px)]">
          <p className="font-body text-[10.5px] font-semibold uppercase tracking-[0.2em] text-grey">
            Step one, which horse
          </p>
          <div className="mt-[10px] grid grid-cols-2 gap-[8px] sm:grid-cols-3">
            {HORSES.map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => setHorse(h.id === horse ? null : h.id)}
                aria-pressed={h.id === horse}
                className={`${chipBase} ${h.id === horse ? chipOn : chipOff}`}
              >
                {h.name}
                <span
                  className={`block font-body text-[10.5px] font-normal ${
                    h.id === horse ? "text-cream/85" : "text-grey"
                  }`}
                >
                  {h.livery}
                </span>
              </button>
            ))}
          </div>

          <p className="mt-[22px] font-body text-[10.5px] font-semibold uppercase tracking-[0.2em] text-grey">
            Step two, what was done
          </p>
          <div className="mt-[10px] grid grid-cols-2 gap-[8px] sm:grid-cols-3">
            {EXTRAS_CATALOGUE.map((e) => (
              <button
                key={e.id}
                type="button"
                onClick={() => setExtra(e.id === extra ? null : e.id)}
                aria-pressed={e.id === extra}
                className={`${chipBase} ${e.id === extra ? chipOn : chipOff}`}
              >
                {e.label}
                <span
                  className={`block font-body text-[10.5px] font-normal ${
                    e.id === extra ? "text-cream/85" : "text-grey"
                  }`}
                >
                  {pounds(e.price)}
                </span>
              </button>
            ))}
          </div>
          <p className="mt-[8px] font-quote text-[12px] italic text-grey">
            Example pricing, set once and edited in one place.
          </p>

          <label
            htmlFor="extra-note"
            className="mt-[18px] block font-body text-[10.5px] font-semibold uppercase tracking-[0.2em] text-grey"
          >
            A note, if it needs one
          </label>
          <input
            id="extra-note"
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Optional"
            className="mt-[8px] w-full border border-hair bg-transparent px-[12px] py-[10px] font-body text-[14px] text-ink caret-orange transition-colors duration-300 placeholder:text-grey/60 focus:border-orange"
          />

          <button
            type="button"
            onClick={logIt}
            disabled={!horse || !extra}
            className="mt-[18px] w-full bg-charcoal px-[24px] py-[13px] font-display text-[14px] font-medium tracking-[0.02em] text-cream transition-opacity duration-300 disabled:opacity-40 sm:w-auto"
          >
            Log it
          </button>

          <p
            role="status"
            className="mt-[12px] flex min-h-[20px] items-baseline gap-[8px] font-body text-[13px] font-medium text-ink"
          >
            {confirmation ? (
              <span aria-hidden="true" className="h-[7px] w-[7px] shrink-0 self-center bg-orange" />
            ) : null}
            {confirmation}
          </p>
        </section>

        {/* The month, where the taps end up */}
        <section aria-label="The month so far" className="flex flex-col gap-[14px]">
          <div className="border border-hair bg-white/40 p-[clamp(18px,3vw,26px)]">
            <p className="font-body text-[10.5px] font-semibold uppercase tracking-[0.2em] text-grey">
              Logged today
            </p>
            {today.length === 0 ? (
              <p className="mt-[10px] font-quote text-[13.5px] italic text-grey">
                Nothing yet today. Log one on the left and watch it land.
              </p>
            ) : (
              <ul className="mt-[8px]">
                {today.map((l) => (
                  <li
                    key={l.id}
                    className="flex items-baseline justify-between gap-[12px] border-b border-hair py-[9px] last:border-b-0"
                  >
                    <span className="font-body text-[13.5px] text-ink">
                      <span className="font-semibold">{horseById(l.horseId)?.name}</span>
                      {", "}
                      {extraById(l.extraId)?.label.toLowerCase()}
                      {l.note ? (
                        <span className="font-quote italic text-grey"> · {l.note}</span>
                      ) : null}
                    </span>
                    <span className="shrink-0 font-display text-[13.5px] font-medium text-charcoal">
                      {pounds(extraById(l.extraId)?.price ?? 0)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="border border-hair bg-charcoal p-[clamp(18px,3vw,26px)] text-cream">
            <p className="font-body text-[10.5px] font-semibold uppercase tracking-[0.2em] text-orange-soft">
              The month so far
            </p>
            <ul className="mt-[8px]">
              {monthByHorse.rows.map((r) => (
                <li
                  key={r.horse.id}
                  className="flex items-baseline justify-between gap-[12px] border-b border-hair-dark py-[9px]"
                >
                  <span className="font-body text-[13.5px]">
                    {r.horse.name}
                    <span className="text-[12px] text-[#b7b0a6]">
                      {" "}
                      · {r.count} {r.count === 1 ? "extra" : "extras"}
                    </span>
                  </span>
                  <span className="font-display text-[13.5px] font-medium">{pounds(r.total)}</span>
                </li>
              ))}
            </ul>
            <div className="flex items-baseline justify-between pt-[12px]">
              <span className="font-body text-[13px] text-[#c8c1b8]">
                Ready for the month statements
              </span>
              <span className="font-display text-[20px] font-semibold text-orange-soft">
                {pounds(monthByHorse.grand)}
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* A glimpse of where it ends up for the owner */}
      <section className="mt-[14px] border border-hair bg-white/40 p-[clamp(18px,3vw,26px)]">
        <p className="font-body text-[10.5px] font-semibold uppercase tracking-[0.2em] text-grey">
          And on the owner&apos;s statement
        </p>
        <ul className="mt-[8px]">
          {logs
            .filter((l) => l.horseId === "murphy")
            .map((l) => (
              <li
                key={l.id}
                className="flex items-baseline justify-between gap-[12px] border-b border-hair py-[9px] last:border-b-0"
              >
                <span className="font-body text-[13.5px] text-ink">
                  {relativeDay(l.daysAgo)}, {extraById(l.extraId)?.label.toLowerCase()}
                  {l.note ? <span className="font-quote italic text-grey"> · {l.note}</span> : null}
                </span>
                <span className="shrink-0 font-display text-[13.5px] font-medium text-charcoal">
                  {pounds(extraById(l.extraId)?.price ?? 0)}
                </span>
              </li>
            ))}
        </ul>
        <p className="mt-[10px] font-quote text-[12.5px] italic text-grey">
          Murphy&apos;s month, exactly as his owner would see it. No surprises at
          invoice time, in either direction.
        </p>
      </section>
    </>
  );
}
