"use client";

import { useState } from "react";
import { HANDOVER_FLAGS, HANDOVER_TASKS } from "@/lib/yard-demo";

/*
  The care board preview: the standing instructions that must survive a shift
  change, and today's tasks with a visible line through the done ones. The
  point is that the next person on the yard reads one screen instead of
  relying on a conversation that may not have happened. State lives in
  memory only.
*/
export function HandoverModule() {
  const [done, setDone] = useState<Set<string>>(new Set(["t1", "t2"]));

  const toggle = (id: string) => {
    const next = new Set(done);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setDone(next);
  };

  const remaining = HANDOVER_TASKS.length - done.size;

  return (
    <>
      <div className="grid gap-[14px] lg:grid-cols-2">
        {/* Standing instructions */}
        <section aria-label="Standing instructions" className="border border-hair bg-white/40 p-[clamp(18px,3vw,26px)]">
          <p className="font-body text-[10.5px] font-semibold uppercase tracking-[0.2em] text-grey">
            Standing instructions
          </p>
          <ul className="mt-[10px] flex flex-col gap-[10px]">
            {HANDOVER_FLAGS.map((f) => (
              <li
                key={f.id}
                className={[
                  "border-l-2 py-[10px] pl-[14px] pr-[10px]",
                  f.level === "must" ? "border-orange bg-cream" : "border-hair bg-transparent",
                ].join(" ")}
              >
                <div className="flex items-center gap-[10px]">
                  <span
                    className={[
                      "font-body text-[9.5px] font-semibold uppercase tracking-[0.16em]",
                      f.level === "must" ? "text-orange" : "text-grey",
                    ].join(" ")}
                  >
                    {f.level === "must" ? "Must" : "Note"}
                  </span>
                  {f.isNew ? (
                    <span className="border border-charcoal px-[6px] py-[1px] font-body text-[9px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                      Changed this week
                    </span>
                  ) : null}
                </div>
                <p className="mt-[6px] font-body text-[14px] leading-[1.6] text-ink">{f.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-[12px] font-quote text-[12.5px] italic text-grey">
            Anything that changes gets flagged until everyone on the rota has
            seen it.
          </p>
        </section>

        {/* Today's tasks */}
        <section aria-label="Today's tasks" className="border border-hair bg-white/40 p-[clamp(18px,3vw,26px)]">
          <div className="flex items-baseline justify-between gap-[10px]">
            <p className="font-body text-[10.5px] font-semibold uppercase tracking-[0.2em] text-grey">
              Today
            </p>
            <p className="font-body text-[12px] text-grey">
              {remaining === 0 ? "All done" : `${remaining} to do`}
            </p>
          </div>
          <ul className="mt-[8px]">
            {HANDOVER_TASKS.map((t) => {
              const isDone = done.has(t.id);
              return (
                <li key={t.id} className="border-b border-hair last:border-b-0">
                  <button
                    type="button"
                    onClick={() => toggle(t.id)}
                    aria-pressed={isDone}
                    className="flex w-full items-start gap-[12px] py-[12px] text-left transition-colors duration-200 hover:text-orange"
                  >
                    <span
                      aria-hidden="true"
                      className={[
                        "mt-[3px] flex h-[16px] w-[16px] shrink-0 items-center justify-center border transition-colors duration-200",
                        isDone ? "border-charcoal bg-charcoal" : "border-hair-dark bg-transparent",
                      ].join(" ")}
                    >
                      {isDone ? <span className="h-[6px] w-[6px] bg-orange-soft" /> : null}
                    </span>
                    <span>
                      <span
                        className={[
                          "block font-display text-[14px] font-medium transition-colors duration-200",
                          isDone ? "text-grey line-through" : "text-charcoal",
                        ].join(" ")}
                      >
                        {t.label}
                      </span>
                      {t.detail ? (
                        <span className="block font-body text-[12.5px] leading-[1.55] text-grey">
                          {t.detail}
                        </span>
                      ) : null}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </>
  );
}
