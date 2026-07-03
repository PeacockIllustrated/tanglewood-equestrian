/*
  Example data for the yard preview under /yard. Every horse, owner, price and
  booking here is invented for the demonstration; none of it is a claim about
  Tanglewood's real clients, services or pricing. The preview holds its state
  in memory only, so nothing a visitor does is saved anywhere.
*/

export type Horse = {
  id: string;
  name: string;
  owner: string;
  livery: string;
};

export const HORSES: Horse[] = [
  { id: "alfie", name: "Alfie", owner: "Sarah Elliott", livery: "Full livery" },
  { id: "bella", name: "Bella", owner: "Rachel Dodd", livery: "Part livery" },
  { id: "murphy", name: "Murphy", owner: "Claire Hutton", livery: "Full livery" },
  { id: "dune", name: "Dune", owner: "Emma Charlton", livery: "Part livery" },
  { id: "biscuit", name: "Biscuit", owner: "Katie Renner", livery: "DIY livery" },
  { id: "solo", name: "Solo", owner: "Jane Armstrong", livery: "Full livery" },
];

export type ExtraType = {
  id: string;
  label: string;
  price: number; // example pricing, pounds
};

export const EXTRAS_CATALOGUE: ExtraType[] = [
  { id: "hold-farrier", label: "Held for farrier", price: 10 },
  { id: "hold-vet", label: "Held for vet", price: 10 },
  { id: "extra-hay", label: "Extra hay net", price: 4 },
  { id: "extra-bedding", label: "Extra bedding", price: 9 },
  { id: "rug-change", label: "Rug change", price: 3 },
  { id: "medication", label: "Medication given", price: 5 },
  { id: "turnout", label: "Turnout or bring in", price: 6 },
  { id: "exercise", label: "Exercised", price: 20 },
  { id: "clip", label: "Clipping", price: 45 },
  { id: "plait", label: "Plaiting", price: 15 },
];

export type ExtraLog = {
  id: string;
  horseId: string;
  extraId: string;
  note?: string;
  daysAgo: number; // relative so the demo always reads as the current month
};

export const SEED_EXTRAS: ExtraLog[] = [
  { id: "s1", horseId: "alfie", extraId: "hold-farrier", daysAgo: 1 },
  { id: "s2", horseId: "bella", extraId: "extra-hay", daysAgo: 1 },
  { id: "s3", horseId: "murphy", extraId: "medication", note: "Evening feed", daysAgo: 2 },
  { id: "s4", horseId: "murphy", extraId: "medication", note: "Morning feed", daysAgo: 2 },
  { id: "s5", horseId: "dune", extraId: "exercise", note: "Twenty minutes, walker", daysAgo: 3 },
  { id: "s6", horseId: "alfie", extraId: "rug-change", daysAgo: 4 },
  { id: "s7", horseId: "solo", extraId: "hold-vet", note: "Annual vaccinations", daysAgo: 5 },
  { id: "s8", horseId: "biscuit", extraId: "extra-bedding", daysAgo: 6 },
  { id: "s9", horseId: "bella", extraId: "clip", note: "Trace clip", daysAgo: 8 },
  { id: "s10", horseId: "dune", extraId: "extra-hay", daysAgo: 9 },
  { id: "s11", horseId: "solo", extraId: "exercise", note: "Schooling, thirty minutes", daysAgo: 10 },
  { id: "s12", horseId: "alfie", extraId: "turnout", daysAgo: 11 },
];

export type Update = {
  id: string;
  horseId: string;
  category: "Care" | "Farrier" | "Vet" | "Schooling" | "Note";
  body: string;
  daysAgo: number;
  fromOwner?: boolean;
};

export const SEED_UPDATES: Update[] = [
  {
    id: "u1",
    horseId: "alfie",
    category: "Farrier",
    body: "Shod this morning, all four. Next visit booked for six weeks today.",
    daysAgo: 1,
  },
  {
    id: "u2",
    horseId: "alfie",
    category: "Care",
    body: "Out at seven, in at four. Ate up well and looked settled all day.",
    daysAgo: 1,
  },
  {
    id: "u3",
    horseId: "alfie",
    category: "Note",
    body: "Could he have his lightweight rug on if it warms up this week?",
    daysAgo: 2,
    fromOwner: true,
  },
  {
    id: "u4",
    horseId: "alfie",
    category: "Schooling",
    body: "Twenty minutes in the arena, mostly walk and trot poles. Very sweet.",
    daysAgo: 3,
  },
  {
    id: "u5",
    horseId: "bella",
    category: "Vet",
    body: "Vet happy with the eye, drops twice daily for five more days.",
    daysAgo: 1,
  },
  {
    id: "u6",
    horseId: "bella",
    category: "Care",
    body: "Trace clip done and rugged up. She was a star for it.",
    daysAgo: 8,
  },
];

export type Resource = {
  id: string;
  label: string;
  slots: string[];
  clientRate?: boolean; // whether the livery client rate applies (example figures)
};

export const RESOURCES: Resource[] = [
  {
    id: "hub",
    label: "The communal hub",
    slots: ["Morning", "Afternoon", "Evening"],
    clientRate: true,
  },
  {
    id: "arena",
    label: "Floodlit arena",
    slots: ["5pm", "6pm", "7pm", "8pm"],
    clientRate: true,
  },
  {
    id: "sessions",
    label: "Performance psychology",
    slots: ["10am", "2pm"],
  },
];

/* Example hire pricing, pounds. The livery client rate is an example figure. */
export const HIRE_PRICES: Record<string, { standard: number; client: number }> = {
  hub: { standard: 60, client: 45 },
  arena: { standard: 25, client: 18 },
  sessions: { standard: 55, client: 55 },
};

export type Booking = {
  resourceId: string;
  dayOffset: number; // 0 = today
  slot: string;
  name: string;
};

export const SEED_BOOKINGS: Booking[] = [
  { resourceId: "hub", dayOffset: 1, slot: "Evening", name: "Pony club meeting" },
  { resourceId: "hub", dayOffset: 4, slot: "Afternoon", name: "Birthday hire, R. Dodd" },
  { resourceId: "arena", dayOffset: 0, slot: "6pm", name: "S. Elliott" },
  { resourceId: "arena", dayOffset: 1, slot: "5pm", name: "K. Renner" },
  { resourceId: "arena", dayOffset: 2, slot: "7pm", name: "J. Armstrong" },
  { resourceId: "sessions", dayOffset: 3, slot: "10am", name: "Private session" },
];

/*
  The stable doors. Each carries one printed Onesign Lynx code; the code on
  the door never changes, and which horse it resolves to is reassigned in
  software when the yard moves horses round. The seed here is only used to
  draw the decorative code pattern in the preview.
*/
export type Stable = {
  id: string;
  label: string;
  seed: number;
};

export const STABLES: Stable[] = [
  { id: "st1", label: "Stable one", seed: 3 },
  { id: "st2", label: "Stable two", seed: 5 },
  { id: "st3", label: "Stable three", seed: 7 },
  { id: "st4", label: "Stable four", seed: 11 },
  { id: "st5", label: "Stable five", seed: 13 },
  { id: "st6", label: "Stable six", seed: 17 },
];

/* The starting assignment of horses to stables, in stable order. */
export const INITIAL_OCCUPANTS: string[] = [
  "alfie",
  "bella",
  "murphy",
  "dune",
  "biscuit",
  "solo",
];

export type HandoverFlag = {
  id: string;
  level: "must" | "note";
  body: string;
  isNew?: boolean;
};

export const HANDOVER_FLAGS: HandoverFlag[] = [
  {
    id: "f1",
    level: "must",
    body: "Alfie and Murphy must not be turned out together.",
  },
  {
    id: "f2",
    level: "must",
    body: "Bella, eye drops twice daily until Sunday. Vet review Monday.",
    isNew: true,
  },
  {
    id: "f3",
    level: "note",
    body: "Dune on light work this week, walker only, no lunging.",
    isNew: true,
  },
  {
    id: "f4",
    level: "note",
    body: "Biscuit's owner does mornings herself on weekdays.",
  },
];

export type HandoverTask = {
  id: string;
  label: string;
  detail?: string;
};

export const HANDOVER_TASKS: HandoverTask[] = [
  { id: "t1", label: "Morning feeds", detail: "Feed room list, Murphy has his supplement" },
  { id: "t2", label: "Turnout", detail: "Alfie to the top field, Murphy to the bottom" },
  { id: "t3", label: "Bella's eye drops", detail: "Morning dose, note it on her card" },
  { id: "t4", label: "Muck out and water", detail: "All six stables" },
  { id: "t5", label: "Dune on the walker", detail: "Twenty minutes, walk only" },
  { id: "t6", label: "Evening feeds and rugs", detail: "Check the forecast before rugging" },
  { id: "t7", label: "Final yard check", detail: "Gates, taps, lights, CCTV on" },
];

/* Shared formatting helpers for the preview pages. */

export const horseById = (id: string) => HORSES.find((h) => h.id === id);
export const extraById = (id: string) => EXTRAS_CATALOGUE.find((e) => e.id === id);

export function relativeDay(daysAgo: number): string {
  if (daysAgo === 0) return "Today";
  if (daysAgo === 1) return "Yesterday";
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
}

export function dayLabel(offset: number): { day: string; date: string } {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return {
    day:
      offset === 0
        ? "Today"
        : offset === 1
          ? "Tomorrow"
          : d.toLocaleDateString("en-GB", { weekday: "long" }),
    date: d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }),
  };
}

export const pounds = (n: number) =>
  `£${Number.isInteger(n) ? n : n.toFixed(2)}`;
