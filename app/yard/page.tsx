import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";

/*
  The pick and mix menu. Four working previews, each tied to the section of
  the digital operations discovery it answers, plus an honest note about the
  parts we would recommend buying rather than building. The aim is a
  conversation, not a contract: Tanglewood points at what would genuinely
  save time, and that is what gets built properly.
*/
const MODULES = [
  {
    href: "/yard/extras",
    discovery: "Discovery 02, extras and unbilled work",
    title: "Extras, logged in seconds",
    body: "Every held-for-the-farrier, extra hay net and rug change logged in a few taps at the stable door, priced from one list, and totted up into a month statement nothing falls out of.",
  },
  {
    href: "/yard/updates",
    discovery: "Discovery 04, owner communication",
    title: "Owner updates, without the phone tennis",
    body: "A quiet feed for each horse. Owners see the farrier visit, the vet note and how today went without ringing the yard, and their requests arrive written down instead of half-remembered.",
  },
  {
    href: "/yard/diary",
    discovery: "Discovery 03 and 07, the hub, hire and sessions",
    title: "The diary, with double bookings made impossible",
    body: "The hub, the arena and performance psychology sessions in one week view. A taken slot cannot be taken twice, and the livery client rate applies itself.",
  },
  {
    href: "/yard/handover",
    discovery: "Discovery 06, care, standards and handover",
    title: "The care board",
    body: "Standing instructions and today's tasks in one place, so the next person on shift knows what changed without anyone having to remember to tell them.",
  },
] as const;

export default function YardOverview() {
  return (
    <>
      <div className="pb-[36px] pt-[46px]">
        <Eyebrow>A working preview</Eyebrow>
        <h1 className="mt-[16px] max-w-[16ch] font-serif text-[clamp(30px,5vw,52px)] font-normal leading-[1.1] tracking-[0.03em] text-charcoal">
          The yard, in hand
        </h1>
        <p className="mt-[18px] max-w-[58ch] font-body text-[15px] leading-[1.75] text-grey">
          Four ideas from the discovery conversation, built far enough to be
          poked at on a phone in the tack room. Everything works, and nothing
          is final: the horses are invented, the prices are examples, and
          nothing you tap is saved. Treat it as a menu. Tell us which of these
          would genuinely save time at half past six in the morning, which are
          nice but not needed, and what is missing entirely.
        </p>
      </div>

      <div className="grid gap-[14px] sm:grid-cols-2">
        {MODULES.map((m) => (
          <Link
            key={m.href}
            href={m.href}
            className="group flex flex-col border border-hair bg-white/40 p-[clamp(20px,3vw,28px)] transition-colors duration-300 hover:border-orange"
          >
            <p className="font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-orange">
              {m.discovery}
            </p>
            <h2 className="mt-[10px] font-display text-[clamp(19px,2.4vw,23px)] font-semibold leading-[1.2] tracking-[-0.01em] text-charcoal">
              {m.title}
            </h2>
            <p className="mt-[10px] flex-1 font-body text-[13.5px] leading-[1.7] text-grey">
              {m.body}
            </p>
            <span className="mt-[16px] inline-flex items-center gap-[8px] font-display text-[13px] font-medium text-charcoal transition-colors duration-300 group-hover:text-orange">
              Open the preview
              <span
                aria-hidden="true"
                className="transition-transform duration-300 ease-out-quint group-hover:translate-x-[4px]"
              >
                &rarr;
              </span>
            </span>
          </Link>
        ))}
      </div>

      {/* The connective layer: one printed code on every stable door. */}
      <Link
        href="/yard/door"
        className="group mt-[14px] block border border-charcoal bg-charcoal p-[clamp(20px,3vw,28px)] transition-colors duration-300 hover:border-orange"
      >
        <p className="font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-orange-soft">
          The physical layer, connecting all of the above
        </p>
        <h2 className="mt-[10px] font-display text-[clamp(19px,2.4vw,23px)] font-semibold leading-[1.2] tracking-[-0.01em] text-cream">
          A code on every stable door
        </h2>
        <p className="mt-[10px] max-w-[70ch] font-body text-[13.5px] leading-[1.7] text-[#c8c1b8]">
          One weatherproof Onesign Lynx code per stable, printed once. Scanning
          it opens that horse&apos;s world: the extras log and care board for
          the team, the feed for the owner. When horses rotate, the codes stay
          on the doors and are re-pointed in software, so nothing is ever
          reprinted.
        </p>
        <span className="mt-[16px] inline-flex items-center gap-[8px] font-display text-[13px] font-medium text-cream transition-colors duration-300 group-hover:text-orange-soft">
          Open the preview
          <span
            aria-hidden="true"
            className="transition-transform duration-300 ease-out-quint group-hover:translate-x-[4px]"
          >
            &rarr;
          </span>
        </span>
      </Link>

      {/* The honest bit: what we would not build. */}
      <div className="mt-[26px] border border-hair bg-cream p-[clamp(20px,3vw,28px)]">
        <p className="font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-grey">
          Deliberately not built
        </p>
        <p className="mt-[10px] max-w-[70ch] font-body text-[13.5px] leading-[1.7] text-ink">
          Invoicing, card payments and accounts are solved problems, and
          established livery software already does them well for less than the
          cost of a bag of feed a month. If those are the sore points, the
          right advice is to adopt one of those tools, and we will say so.
          What is on this page is the part that ought to feel like Tanglewood,
          not like software.
        </p>
      </div>
    </>
  );
}
