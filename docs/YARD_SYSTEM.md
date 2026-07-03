# YARD_SYSTEM.md, a possible operations system, phase 3

Status: a working pick and mix preview is live at `/yard` (see "The preview" below).
The digital operations discovery questionnaire has been sent to Tanglewood; no answers
are back yet. Everything in this document is a hypothesis built
from the questionnaire's own question categories and a scan of the existing market, not
from confirmed client answers. Treat every priority call here as provisional. Questions
21 and 22 in the discovery pack ("what admin job would you make disappear", "what should
a computer be handling") are designed to reveal the real priority, and should overrule
any guess in this document once they come back.

This is a separate initiative from the V1 marketing site in `PROJECT.md`. Nothing here
changes the scope, stack or timeline of the landing page. If it goes ahead, it is Phase 3
work, most likely its own app and its own commercial conversation with the client.

## Why this exists

Tanglewood is a livery yard, not a software company, and Tom.Peacock.Design's leverage is
design and engineering craft, not horse-management domain expertise. Before proposing to
build anything, it is worth knowing what a livery yard can already buy off the shelf for
the price of a few bags of feed a month, so any pitch to the client is either a genuine
gap in that market or an honest recommendation to buy rather than build.

## The market already covers most of this

| Product | Market | Price | Covers |
|---|---|---|---|
| [At The Yard](https://www.attheyard.co.uk/) | UK | £30 to £90/month, 10 to 40 horses | Automatic invoicing, extras and purchase tracking, stock control, facility booking, staff work lists, Xero tracking category sync |
| [Equestrian Systems](https://www.equestriansystems.co.uk/livery-yard-management-software) | UK | Included in one subscription, no setup fee, 30-day trial | Owner-visible care notes and records, real-time arena availability and direct booking, service booking (farrier, physio) that auto-populates the staff rota, monthly usage-to-invoice reporting |
| [LIVERYLive](https://liverylive.com/) | UK | Not published | Horse profiles, billing and payment tracking, staff coordination, internal and external paid arena hire, "Yard Talk" owner messaging. Built by a practising yard manager |
| [Yardman](https://www.yardman-software.com/) | UK | £75 + VAT/month, 50 horses | Entries and declarations, owner emails, leans racing and competition yards |
| Stable Secretary, BarnManager, HayNet, Stables, EquineM | Mostly US | Similar range | Owner portals (schedule, balance, care history, documents), automated invoicing, family and multi-horse accounts, two-way messaging, some with Stripe or QuickBooks integration |

Practically every question in sections 01 to 05 of the discovery pack, extras leakage,
hub double-booking, duplicate data entry, is a solved problem in this market, at a price
point far below the cost of bespoke engineering. A plan that ignores this and proposes
rebuilding all of it from scratch would be a bad plan regardless of build quality.

## Three postures, and the honest tradeoffs

This is a business decision for Tom.Peacock.Design, not a technical one, and it is still
open pending your call. The three options:

| | Broker only | Narrow bespoke (recommended default) | Full bespoke |
|---|---|---|---|
| What you'd build | Nothing. Help Tanglewood choose and adopt an existing product; maybe a branded portal link from the marketing site | Only the 1 to 2 modules the discovery answers show as genuine, recurring pain, that a premium personal-service yard needs done differently than a generic multi-tenant SaaS | A full system replacing the need for any third-party tool: billing, booking, care records, messaging, staff rota |
| Effort | Days | Weeks, scoped tightly | Months, and ongoing |
| Ongoing relationship for you | One-off consulting fee | A real product relationship: support, iteration, hosting | A significant, ongoing product relationship |
| Liability and compliance | None; sits with the SaaS vendor | Limited to whatever narrow slice you build; keep health and payment data out of your scope where possible | Full UK GDPR responsibility for care and medical data, payment handling, uptime expectations for a system used daily in yard operations |
| Risk if discovery answers surprise us | Low, you have not committed to a shape yet | Low, scope is small enough to reshape quickly | High, a large build is hard to redirect once started |
| Best when | The client's real pain is generic (billing, booking) and well served by existing tools | The client's real pain is specific to how Tanglewood works and existing tools handle it badly or not at all | The client wants a proprietary system as differentiation or IP, and has the budget and appetite for an ongoing platform relationship |

My working recommendation is the narrow bespoke middle path, because the discovery
pack's own framing (section 02's "honesty here is worth more than anything else",
section 06 marked as "softer value") suggests the client already suspects the real
leverage is in one or two specific, quiet leaks, not a full platform replacement. But
this is not yet decided, and should be revisited once real answers are in.

## Module map, from the discovery pack

| Discovery section | Best served by | Notes |
|---|---|---|
| 01, how the yard makes money | Buy, or simply model it well inside whichever system wins | Commodity billing, not worth bespoke engineering on its own |
| 02, extras and unbilled work | **Build candidate** | The single most-flagged leak in the pack itself. A ten-second "log an extra" capture, usable on a phone with cold hands, matched exactly to Tanglewood's real extras list and pricing, beats a generic SaaS form. High leverage if Q5 to Q7 answers show real leakage |
| 03, hub and facility hire | Buy, unless Q10 shows real double-booking or unpaid-hire pain | A calendar with conflict prevention is a solved problem; do not rebuild it speculatively |
| 04, owner communication | **Build candidate** | A quiet update feed (farrier due, minor issue, vet visit) in the brand system directly addresses the repeated-question problem in Q11 to Q13, and is the kind of thing a premium yard would want to feel bespoke, not templated |
| 05, duplicate data entry | Solved automatically by whichever single system wins for 01 to 04 | Not its own module |
| 06, care and shift handover | Lower priority per the pack's own framing, unless Q18 reveals a real near-miss | A simple digital checklist and instruction board, build later if at all |
| 07, coaching and psychology scheduling | Buy, or reuse whatever calendar wins for the hub | Only worth bespoke work if Q20 shows real scheduling friction, not just low volume |
| Q21 and Q22, the two open questions | **These are the actual answer** | Everything above is an informed guess dressed as a plan until these come back |

## How real answers should change this plan

| If the answer shows | Then |
|---|---|
| Extras go unbilled every week (Q5), and a guessed monthly total that matters (Q7) | Prioritise the extras capture module highest; it is the clearest, fastest return |
| Frequent double bookings or chasing unpaid hire (Q10) | Move hub booking from "buy" to "build or fast-track buying a dedicated booking tool" |
| High volume of repetitive owner messages (Q13) | Prioritise the owner update feed, and consider a simple self-serve FAQ layer alongside it |
| A near-miss on a care instruction not being passed on (Q18) | Move shift handover from soft value to genuine risk mitigation, and reconsider its priority |
| Philippa's session admin is low volume and not painful (Q20) | Skip bespoke scheduling entirely; a shared calendar link is enough |
| The yard already uses accounting software properly (Q3, Q15) | Integrate or export to it rather than replacing it |

## Risks worth naming to the client before anyone commits

- Data protection. Horse care and medical instructions, and owner personal data, turn
  this from a marketing site into a system of record under UK GDPR. That responsibility
  sits with whoever builds and hosts it.
- Availability expectations change. A marketing site can tolerate a brief outage; a
  system a yard relies on daily, especially anything to do with care instructions or
  extras billing, cannot. A failed "these two horses must not be turned out together"
  flag has real welfare consequences, not just an inconvenienced visitor.
- Ongoing support burden. An operations tool needs bug fixes, staff onboarding and
  probably data migration if it grows, in a way a shipped landing page does not.
- If the full bespoke posture is ever chosen, run `/premortem` on the committed scope
  before starting, given the stakes above.

## Technical approach, if and when building goes ahead

- Add Supabase, `tw_` table prefix, per the allowance already in `CLAUDE.md`. Auth with
  distinct owner and staff roles.
- Keep it out of the fast, static marketing site. A separate app or subdomain
  (`portal.tanglewoodequestrian.co.uk`), sharing the brand tokens and fonts from this
  repo rather than living inside it, so the landing page's performance and simplicity are
  never put at risk by an authenticated, dynamic system.
- Scope strictly to whichever one or two modules the real answers justify. Resist
  building all seven sections speculatively.

## The preview, built July 2026

A pick and mix of four working previews lives at `/yard`, unlisted and noindexed, for
Tanglewood to poke at and react to. It is a conversation piece, not a product: no
database, no auth, all state in memory, every horse, owner and price invented and
labelled as example data on every page.

- `/yard`, the menu: the four modules, each tied to its discovery section, plus a
  "deliberately not built" note recommending existing software for invoicing, payments
  and accounts.
- `/yard/extras`, discovery 02: the flagship. Horse, extra, done, from a fixed example
  price list; a today list, a per-horse month tally, and a glimpse of the owner-facing
  statement.
- `/yard/updates`, discovery 04: one feed per horse with an owner and yard team view
  toggle; the team posts categorised updates, the owner reads and asks in writing.
- `/yard/diary`, discovery 03 and 07: hub, arena and psychology sessions in one week
  view; taken slots are simply not offered again, and the livery client rate applies
  via a toggle with example figures.
- `/yard/handover`, discovery 06: standing instructions with must and note levels and
  "changed this week" badges, plus a check-off task list.
- `/yard/door`, the physical layer: one printed Onesign Lynx code per stable door.
  The preview simulates picking a door to see what a scan opens (the horse's
  standing instructions, latest update, and shortcuts into extras, the feed and the
  care board) and a "move the horses round" control that proves the printed codes
  never change while their destinations follow the horses. Who scans decides what
  opens: team tools for staff, the horse's own feed for its owner, a polite contact
  card for anyone else.

### The Onesign Lynx tie-in

The stable-door layer runs on Onesign Lynx, our own configurable QR platform: codes
are printed once (weatherproof, one per stable), and where each code points is a
software setting, so rotating horses, new arrivals and departures are handled by
re-pointing, never reprinting. This is a genuine differentiator for the pitch, since
none of the off-the-shelf livery products reviewed above offer a physical layer, and
it reuses infrastructure we already run rather than adding a dependency. If the
client keeps only one bespoke module, the door codes still work as an entry point to
whatever that module is.

Each module page presents the running module inside two device frames, a desktop
browser frame scaled to fit and a phone bezel at actual size, so the client sees the
app's real look and feel at both viewports. The frames are iframes onto bare app
views at `/embed/<module>` (`app/embed/[slug]/page.tsx`), each with a minimal app
top bar; because they are real viewports, the phone frame shows the genuine
responsive mobile layout, both frames stay fully interactive with independent
state, and the door module's shortcuts navigate between embeds so tapping around
inside a frame feels like using the app. Below the desktop breakpoint the two
frames become a desktop/mobile toggle. Frame plumbing is in
`components/yard/device-preview.tsx`; module UIs live in
`components/yard/modules/`.

Technically: a `(site)` route group now carries the marketing page's chrome, so the
root layout is shared and `/yard` has its own quieter app-like shell
(`app/yard/layout.tsx`, `components/yard/`). Demo data is in `lib/yard-demo.ts`. The
selected-state styling follows the button contrast rule in `DESIGN.md` (charcoal
selected, orange for hover and accents). If a module graduates to a real build, it
starts from the technical approach below, not from this demo code.

## Immediate next steps

1. Wait for the discovery answers, or gently prompt Nicolle and Philippa if it stalls.
2. In parallel, trial sign-ups to one or two existing tools (At The Yard is the cheapest
   credible UK option, LIVERYLive the most yard-manager-specific) to see the real product,
   not just marketing pages. Any pitch to Tanglewood should be grounded in a specific,
   named gap those tools do not cover, not an assumption.
3. Once answers land, fill in the decision table above with real values, lock a posture
   from the three above, and agree the MVP module scope with the client.
4. Only then move to code-mode: a session-by-session build plan in the same style as
   `ROADMAP.md`, scoped to whatever the locked plan actually calls for.

## Open decisions, still with Tom

- Posture (broker only, narrow bespoke, full bespoke): undecided, pending fuller
  analysis and, ideally, real discovery answers.
- Where it lives technically (separate app and subdomain versus a route in this repo):
  leaning separate, not yet locked.
