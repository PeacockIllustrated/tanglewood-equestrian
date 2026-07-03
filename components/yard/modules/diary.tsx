"use client";

import { useState } from "react";
import {
  HIRE_PRICES,
  RESOURCES,
  SEED_BOOKINGS,
  dayLabel,
  pounds,
  type Booking,
} from "@/lib/yard-demo";

/*
  The diary preview: the hub, the arena and the performance psychology
  sessions in one week view. A taken slot is simply not offered again, so a
  double booking cannot be made, and the livery client rate applies itself
  instead of being remembered. State lives in memory only.
*/
export function DiaryModule() {
  const [bookings, setBookings] = useState<Booking[]>(SEED_BOOKINGS);
  const [day, setDay] = useState(0);
  const [target, setTarget] = useState<{ resourceId: string; slot: string } | null>(null);
  const [name, setName] = useState("");
  const [clientRate, setClientRate] = useState(false);

  const bookingFor = (resourceId: string, slot: string) =>
    bookings.find((b) => b.resourceId === resourceId && b.dayOffset === day && b.slot === slot);

  const confirmBooking = () => {
    if (!target || !name.trim()) return;
    setBookings([
      ...bookings,
      { resourceId: target.resourceId, dayOffset: day, slot: target.slot, name: name.trim() },
    ]);
    setTarget(null);
    setName("");
    setClientRate(false);
  };

  const price = target ? HIRE_PRICES[target.resourceId] : null;

  return (
    <>

      {/* Day tabs */}
      <div className="overflow-x-auto">
        <div className="flex min-w-max gap-[6px] border-b border-hair pb-[14px]">
          {Array.from({ length: 7 }, (_, i) => {
            const d = dayLabel(i);
            const active = day === i;
            return (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setDay(i);
                  setTarget(null);
                }}
                aria-pressed={active}
                className={[
                  "border px-[14px] py-[9px] text-center transition-colors duration-200",
                  active
                    ? "border-charcoal bg-charcoal text-cream"
                    : "border-hair text-charcoal hover:border-orange hover:text-orange",
                ].join(" ")}
              >
                <span className="block font-display text-[13px] font-medium">{d.day}</span>
                <span
                  className={`block font-body text-[10.5px] ${active ? "text-cream/85" : "text-grey"}`}
                >
                  {d.date}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Resources */}
      <div className="mt-[18px] grid gap-[14px] lg:grid-cols-3">
        {RESOURCES.map((r) => (
          <section
            key={r.id}
            aria-label={r.label}
            className="border border-hair bg-white/40 p-[clamp(16px,2.5vw,22px)]"
          >
            <div className="flex items-baseline justify-between gap-[10px] border-b border-hair pb-[10px]">
              <h2 className="font-display text-[15px] font-semibold text-charcoal">{r.label}</h2>
              <p className="font-body text-[10.5px] text-grey">
                {r.id === "sessions"
                  ? "with Dr Philippa"
                  : `from ${pounds(HIRE_PRICES[r.id].client)} for clients`}
              </p>
            </div>
            <ul className="mt-[10px] flex flex-col gap-[8px]">
              {r.slots.map((slot) => {
                const taken = bookingFor(r.id, slot);
                const isTarget = target?.resourceId === r.id && target?.slot === slot;
                if (taken) {
                  return (
                    <li
                      key={slot}
                      className="flex items-baseline justify-between gap-[10px] border border-charcoal bg-charcoal px-[14px] py-[11px]"
                    >
                      <span className="font-display text-[13px] font-medium text-cream">{slot}</span>
                      <span className="truncate font-body text-[12px] text-[#c8c1b8]">
                        {taken.name}
                      </span>
                    </li>
                  );
                }
                return (
                  <li key={slot}>
                    <button
                      type="button"
                      onClick={() => {
                        setTarget(isTarget ? null : { resourceId: r.id, slot });
                        setName("");
                        setClientRate(false);
                      }}
                      aria-pressed={isTarget}
                      className={[
                        "flex w-full items-baseline justify-between gap-[10px] border px-[14px] py-[11px] text-left transition-colors duration-200",
                        isTarget
                          ? "border-orange text-orange"
                          : "border-hair text-charcoal hover:border-orange hover:text-orange",
                      ].join(" ")}
                    >
                      <span className="font-display text-[13px] font-medium">{slot}</span>
                      <span className="font-body text-[12px] text-grey">Free</span>
                    </button>

                    {isTarget ? (
                      <div className="border border-t-0 border-hair bg-cream p-[14px]">
                        <label
                          htmlFor={`booking-name-${r.id}`}
                          className="block font-body text-[10.5px] font-semibold uppercase tracking-[0.18em] text-grey"
                        >
                          Booked for
                        </label>
                        <input
                          id={`booking-name-${r.id}`}
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="A name"
                          className="mt-[6px] w-full border border-hair bg-white/60 px-[10px] py-[8px] font-body text-[13.5px] text-ink caret-orange focus:border-orange"
                        />
                        {r.clientRate ? (
                          <label className="mt-[10px] flex cursor-pointer items-center gap-[8px] font-body text-[12.5px] text-ink">
                            <input
                              type="checkbox"
                              checked={clientRate}
                              onChange={(e) => setClientRate(e.target.checked)}
                              className="h-[15px] w-[15px] accent-[#E65B2A]"
                            />
                            Livery client rate
                          </label>
                        ) : null}
                        {price ? (
                          <p className="mt-[10px] flex items-baseline justify-between font-body text-[12.5px] text-grey">
                            Example price
                            <span className="font-display text-[15px] font-semibold text-charcoal">
                              {pounds(clientRate ? price.client : price.standard)}
                            </span>
                          </p>
                        ) : null}
                        <button
                          type="button"
                          onClick={confirmBooking}
                          disabled={!name.trim()}
                          className="mt-[10px] w-full bg-charcoal px-[16px] py-[10px] font-display text-[13px] font-medium text-cream transition-opacity duration-300 disabled:opacity-40"
                        >
                          Book {slot.toLowerCase()}
                        </button>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      <p className="mt-[14px] font-quote text-[12.5px] italic text-grey">
        Book a slot, then try to book it again. You cannot, and neither can
        anyone else, which is the entire point.
      </p>
    </>
  );
}
