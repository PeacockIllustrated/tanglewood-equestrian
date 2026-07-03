/*
  A slow, looping band of facility names between the welcome and the
  facilities, set in Trajan with small orange dots. It is purely decorative, so
  the whole band is aria-hidden. The loop is a CSS animation (see globals.css):
  the track renders twice and translates by half its width, it pauses while
  hovered, and it does not animate at all under reduced motion.
*/
const ITEMS = [
  "Floodlit arena",
  "Indoor stables",
  "Horse walker",
  "Off-road hacking",
  "Communal hub",
  "Wash bays and solariums",
  "Stable CCTV",
];

function Track() {
  return (
    <div className="flex shrink-0 items-center">
      {ITEMS.map((item) => (
        <div key={item} className="flex items-center">
          <span className="whitespace-nowrap px-[30px] font-serif text-[clamp(20px,3vw,34px)] font-normal tracking-[0.06em] text-charcoal">
            {item}
          </span>
          <span className="h-[7px] w-[7px] shrink-0 bg-orange" aria-hidden="true" />
        </div>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="marquee-band overflow-hidden border-y border-hair bg-cream py-[26px]"
    >
      <div className="marquee-track flex w-max items-center">
        <Track />
        <Track />
      </div>
    </div>
  );
}
