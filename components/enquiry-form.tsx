"use client";

import { useActionState, useEffect, useId, useRef, useState } from "react";
import { sendEnquiry, type EnquiryState } from "@/lib/actions";

const initialState: EnquiryState = { status: "idle" };

const fieldClass =
  "w-full border border-hair-dark bg-transparent px-[14px] py-[12px] font-body text-[15px] text-cream caret-orange transition-colors duration-300 placeholder:text-[#8a847b] focus:border-orange";
const labelClass =
  "mb-[8px] block font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9b948b]";
const hintClass = "mt-[6px] font-quote text-[13.5px] italic leading-[1.5] text-[#9b948b]";

/*
  The enquiry form, built around the questions a good yard would actually ask.
  The visitor first says what brings them to Tanglewood, and the form follows
  with the couple of details that let Nicolle reply usefully: the horse and
  the hoped-for timing for livery, the focus for coaching, the occasion for
  the hub. Every option comes from the real offer in docs/CONTENT.md; nothing
  is promised that the yard has not said it provides.

  Mechanics are unchanged: it posts to the sendEnquiry server action, inputs
  are uncontrolled so nothing typed is lost if the server returns an error,
  the honeypot quietly absorbs bots, and on success the form is replaced by a
  confirmation that receives focus.
*/
const ENQUIRY_TYPES = [
  { value: "livery", label: "Livery for my horse" },
  { value: "coaching", label: "Coaching and training" },
  { value: "hub", label: "Hiring the communal hub" },
  { value: "visit", label: "A look around the yard" },
] as const;

type EnquiryType = (typeof ENQUIRY_TYPES)[number]["value"];

const MESSAGE_COPY: Record<EnquiryType, { label: string; hint: string }> = {
  livery: {
    label: "Tell us about your horse",
    hint: "Their age, routine and temperament, and anything that matters to their care.",
  },
  coaching: {
    label: "Tell us about you and your horse",
    hint: "Where you are now, and what you would like to work towards.",
  },
  hub: {
    label: "Tell us about the occasion",
    hint: "What you are planning, and roughly how many people to expect.",
  },
  visit: {
    label: "Anything you would like us to know",
    hint: "A line or two is plenty; we will take it from there.",
  },
};

export function EnquiryForm({ className }: { className?: string }) {
  const [state, formAction, isPending] = useActionState(sendEnquiry, initialState);
  const [enquiryType, setEnquiryType] = useState<EnquiryType>("livery");
  const [contactPref, setContactPref] = useState<"email" | "phone">("email");
  const successRef = useRef<HTMLDivElement>(null);
  const baseId = useId();

  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
  }, [state.status]);

  if (state.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className={`border border-hair-dark p-[clamp(22px,4vw,32px)] ${className ?? ""}`}
      >
        <p className="font-display text-[clamp(18px,2vw,22px)] font-medium text-[#fbf9f5]">
          Thank you, your enquiry is on its way to Nicolle.
        </p>
        <p className="mt-[10px] font-body text-[14px] leading-[1.7] text-[#c8c1b8]">
          We will be in touch shortly. If it is urgent, you can reach us on 07815
          953 873.
        </p>
      </div>
    );
  }

  const messageCopy = MESSAGE_COPY[enquiryType];

  return (
    <form action={formAction} noValidate className={className} aria-label="Enquiry form">
      {/* Honeypot: visually hidden and out of the tab order. Bots fill it. */}
      <div aria-hidden="true" className="absolute h-px w-px overflow-hidden opacity-0">
        <label htmlFor={`${baseId}-website`}>Leave this field empty</label>
        <input
          id={`${baseId}-website`}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* What the enquiry is about; the rest of the form follows this. */}
      <fieldset className="border-0 p-0">
        <legend className={labelClass}>What brings you to Tanglewood</legend>
        <div className="grid gap-[10px] sm:grid-cols-2">
          {ENQUIRY_TYPES.map((t) => (
            <label key={t.value} className="relative block cursor-pointer">
              <input
                type="radio"
                name="enquiry"
                value={t.value}
                checked={enquiryType === t.value}
                onChange={() => setEnquiryType(t.value)}
                className="peer sr-only"
              />
              <span
                className={[
                  "block border border-hair-dark py-[13px] pl-[16px] pr-[34px]",
                  "font-display text-[14px] font-medium text-cream",
                  "transition-colors duration-300 hover:border-[#7a746c]",
                  "peer-checked:border-orange peer-checked:text-orange",
                  "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-orange",
                ].join(" ")}
              >
                {t.label}
              </span>
              <span
                aria-hidden="true"
                className="absolute right-[16px] top-1/2 h-[8px] w-[8px] -translate-y-1/2 bg-orange opacity-0 transition-opacity duration-300 peer-checked:opacity-100"
              />
            </label>
          ))}
        </div>
      </fieldset>

      {/* The follow-up questions a yard would ask, per enquiry type. */}
      {enquiryType === "livery" && (
        <div className="mt-[18px] grid gap-[18px] sm:grid-cols-2">
          <div>
            <label htmlFor={`${baseId}-horses`} className={labelClass}>
              How many horses
            </label>
            <SelectField id={`${baseId}-horses`} name="horses">
              <option>One horse</option>
              <option>Two horses</option>
              <option>Three or more</option>
            </SelectField>
          </div>
          <div>
            <label htmlFor={`${baseId}-timeframe`} className={labelClass}>
              When you hope to move
            </label>
            <SelectField id={`${baseId}-timeframe`} name="timeframe">
              <option>As soon as possible</option>
              <option>In the coming months</option>
              <option>Just exploring for now</option>
            </SelectField>
          </div>
        </div>
      )}

      {enquiryType === "coaching" && (
        <div className="mt-[18px]">
          <label htmlFor={`${baseId}-focus`} className={labelClass}>
            Where you would like to focus
          </label>
          <SelectField id={`${baseId}-focus`} name="focus">
            <option>Flatwork and schooling</option>
            <option>Competition preparation</option>
            <option>Confidence and mindset</option>
            <option>Not sure yet</option>
          </SelectField>
        </div>
      )}

      <div className="mt-[18px] grid gap-[18px] sm:grid-cols-2">
        <div>
          <label htmlFor={`${baseId}-name`} className={labelClass}>
            Name
          </label>
          <input
            id={`${baseId}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor={`${baseId}-email`} className={labelClass}>
            Email
          </label>
          <input
            id={`${baseId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            className={fieldClass}
          />
        </div>
      </div>

      <div className="mt-[18px] grid gap-[18px] sm:grid-cols-2">
        <div>
          <label htmlFor={`${baseId}-phone`} className={labelClass}>
            {contactPref === "phone" ? "Phone" : "Phone, optional"}
          </label>
          <input
            id={`${baseId}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            required={contactPref === "phone"}
            className={fieldClass}
          />
        </div>
        <fieldset className="border-0 p-0">
          <legend className={labelClass}>How you would like to hear back</legend>
          <div className="grid grid-cols-2 gap-[10px]">
            {(
              [
                { value: "email", label: "By email" },
                { value: "phone", label: "By phone" },
              ] as const
            ).map((c) => (
              <label key={c.value} className="relative block cursor-pointer">
                <input
                  type="radio"
                  name="contact"
                  value={c.value}
                  checked={contactPref === c.value}
                  onChange={() => setContactPref(c.value)}
                  className="peer sr-only"
                />
                <span
                  className={[
                    "block border border-hair-dark py-[12px] pl-[14px] pr-[30px]",
                    "font-display text-[14px] font-medium text-cream",
                    "transition-colors duration-300 hover:border-[#7a746c]",
                    "peer-checked:border-orange peer-checked:text-orange",
                    "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-orange",
                  ].join(" ")}
                >
                  {c.label}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute right-[14px] top-1/2 h-[8px] w-[8px] -translate-y-1/2 bg-orange opacity-0 transition-opacity duration-300 peer-checked:opacity-100"
                />
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="mt-[18px]">
        <label htmlFor={`${baseId}-message`} className={labelClass}>
          {messageCopy.label}
        </label>
        <textarea
          id={`${baseId}-message`}
          name="message"
          rows={5}
          required
          className={`${fieldClass} resize-y`}
        />
        <p className={hintClass}>{messageCopy.hint}</p>
      </div>

      {/* The trust line: who reads this, and what happens to the details. */}
      <p className="mt-[22px] flex items-start gap-[12px] font-body text-[13px] leading-[1.65] text-[#c8c1b8]">
        <span aria-hidden="true" className="mt-[9px] h-px w-[26px] shrink-0 bg-orange" />
        Your enquiry goes straight to Nicolle McGregor, our Yard Manager. We only
        use your details to reply, and they are never shared or stored anywhere
        else.
      </p>

      {state.status === "error" && state.message ? (
        <p role="alert" className="mt-[16px] font-body text-[14px] text-orange-soft">
          {state.message}
        </p>
      ) : null}

      {/* Cream on the charcoal ground for AA contrast at this size; the
          sweep brings the orange on hover instead. */}
      <button
        type="submit"
        disabled={isPending}
        className="group relative mt-[24px] inline-flex items-center justify-center overflow-hidden bg-cream px-[30px] py-[14px] font-display text-[14px] font-medium tracking-[0.02em] text-charcoal transition-opacity disabled:opacity-70"
      >
        <span className="relative z-[1]">{isPending ? "Sending" : "Send enquiry"}</span>
        <span
          aria-hidden="true"
          className="absolute inset-0 z-0 translate-y-full bg-orange transition-transform duration-[450ms] ease-out-quint group-hover:translate-y-0"
        />
      </button>
    </form>
  );
}

/*
  A select in the house style: square corners, hairline border, a small cream
  chevron drawn inline since the native arrow cannot be styled.
*/
function SelectField({
  id,
  name,
  children,
}: {
  id: string;
  name: string;
  children: React.ReactNode;
}) {
  return (
    <span className="relative block">
      {/* color-scheme dark makes the native dropdown popup render on a dark
          ground, so the cream option text stays readable; the option colours
          in globals.css cover browsers that honour them directly. */}
      <select
        id={id}
        name={name}
        style={{ colorScheme: "dark" }}
        className={`${fieldClass} appearance-none pr-[38px]`}
      >
        {children}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 10 6"
        className="pointer-events-none absolute right-[14px] top-1/2 w-[10px] -translate-y-1/2"
      >
        <path d="M1 1l4 4 4-4" fill="none" stroke="#9b948b" strokeWidth="1.5" />
      </svg>
    </span>
  );
}
