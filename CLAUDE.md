# CLAUDE.md, Tanglewood Equestrian website

This is the working brief for building the Tanglewood Equestrian website in Claude Code. Read this file first, then the documents in `docs/` in the order given below. The static page in `reference/prototype.html` is a visual reference only. It captures the intended look and the two signature interactions, but it has rough edges and a few things to change. Treat it as a mood and direction, not a specification to copy line for line. We are rebuilding it properly in code and fixing the issues listed in `docs/KNOWN_ISSUES.md` as we go.

## What we are building

A high-quality marketing website for Tanglewood Equestrian, a premium livery and facilities yard at Shadfen Park Farm, Morpeth, Northumberland. The first deliverable is a single, polished landing page that proves two things at once: that we understand the business, and that the build quality is genuinely high. It is the public site the leaflet and signage QR codes will eventually point to.

This is external client work under the Tom.Peacock.Design trading name. It is not an Onesign product and does not go on the Onesign monolith. It is its own repository and its own Vercel project.

## Read order

1. `CLAUDE.md` (this file), the rules of the road.
2. `docs/PROJECT.md`, what we are building and why, scope and non-goals.
3. `docs/DESIGN.md`, the brand and design system, the type and colour tokens, and the two signature interactions described precisely enough to rebuild.
4. `docs/CONTENT.md`, the real copy for every section. Use this content. Do not invent marketing copy.
5. `docs/KNOWN_ISSUES.md`, what is wrong with the prototype and must be improved.
6. `docs/ROADMAP.md`, the session by session build sequence.
7. `docs/INIT_PROMPTS.md`, copy and paste prompts to start each session.

## Stack

- Next.js 15, App Router, TypeScript in strict mode.
- Tailwind CSS v4, configured CSS-first with `@theme` in `app/globals.css`. The ready-made token block is in `brand/css/tokens.css`.
- Fonts via `next/font`. Trajan Pro is self-hosted with `next/font/local` from `brand/fonts`. Inter, Inter Tight and EB Garamond come from `next/font/google`.
- Motion with Framer Motion (`motion` package). Simple effects can stay as CSS transitions. Use `useReducedMotion` and honour `prefers-reduced-motion` everywhere.
- Images with `next/image`. Optimised web crops are in `brand/images`. Full resolution originals are in `brand/images/source` if you want to re-crop or re-export at better quality.
- Deployment to Vercel. The intended domain is `tanglewoodequestrian.co.uk`. Note there is an unrelated Hampshire business on `tanglewoodequestriancentre.co.uk`, so do not confuse the two.
- Optional, Phase 2 only: an enquiry form. Prefer Resend to email Nicolle directly, with no database. Only introduce Supabase if the client wants enquiries stored and managed, in which case use a `tw_` table prefix.

Do not add libraries beyond these without a clear reason. A smooth-scroll library such as Lenis is optional polish, not a requirement, and should only be added if it earns its place and does not fight accessibility.

## Repository structure (proposed)

```
app/
  layout.tsx            root layout, fonts, metadata
  page.tsx              the landing page, composed of section components
  globals.css           Tailwind v4 entry plus the @theme tokens
components/
  nav.tsx               fixed nav, scroll state, mobile overlay menu
  hero.tsx              parallax hero, self-drawing mark, word reveal
  horse-mark.tsx        the animated SVG brand mark
  statement.tsx         welcome and philosophy
  marquee.tsx           auto-scrolling facility band
  facilities.tsx        interactive reveal, desktop and mobile variants
  approach.tsx          mind, method and care
  quote.tsx             community pull-quote on charcoal
  visit.tsx             contact and footer
  reveal.tsx            small wrapper for scroll-in reveals
public/
  images/               exported, optimised imagery
  fonts/                Trajan files for next/font/local
  twe-*.svg             brand marks
```

Adapt as sensible. Keep components small and named for what they are.

## Standing output conventions (non-negotiable)

These apply to all copy, UI text, comments and commit messages.

- British spelling throughout.
- Sentence case for headings. Note that Trajan is a capitals-only typeface, so a sentence-case string set in Trajan renders as capitals. That is correct and intended. Do not add letter-spacing tricks to fake small caps elsewhere.
- No em-dashes anywhere. Use commas, semicolons or full stops.
- No emoji.
- No exclamation marks in user-facing copy.
- Square corners. Border-radius is zero across the site. This is a brand rule, not a default.
- No drop shadows on visuals. Use hairline borders and flat fills for separation, as the prototype does.
- Prose over bullet lists in any reading content on the page itself. Lists are fine in these working documents.

## The two signature moments

The page is built around two highlights. Everything else stays quiet so these land. They are specified in detail in `docs/DESIGN.md`.

1. The hero. The Tanglewood horse mark draws itself in the brand colours over a parallax golden-hour landscape, while the Trajan headline rises into place word by word. The brand mark and the brand wordmark animate together.
2. The facilities gallery. Moving through the list of facilities crossfades a large image panel with a subtle pointer parallax, and the caption changes with it. On mobile it becomes a stack of full-bleed cards.

## How to work

- CLAUDE.md first. Keep this file and the `docs/` files as the source of truth. If a decision changes, update the relevant document in the same session.
- Use the real content from `docs/CONTENT.md`. Do not write placeholder lorem or invent facilities. Facility claims such as the Olympic-sized arena come from the client brochure and are accurate; do not embellish them.
- Self-verify before declaring a section done. Check it against the design notes and the known issues, on both a desktop and a narrow mobile viewport, before moving on.
- Respect the quality floor on every component as you build it, not as a final pass: responsive down to about 360px, visible keyboard focus, reduced motion honoured, semantic landmarks, meaningful alt text.
- Keep commits small and scoped, one concern at a time.

## Quality floor (definition of done for V1)

- Renders cleanly on desktop and mobile with no layout breakage between roughly 360px and 1600px.
- Every interactive element is keyboard reachable with a visible focus state.
- `prefers-reduced-motion` disables the hero draw, the parallax, the word reveal, the marquee and the scroll reveals, and the page still reads well.
- Lighthouse on the deployed page is strong: performance respectable given the imagery, accessibility high, best practices and SEO high. Imagery is served through `next/image`, fonts through `next/font`, and below-fold work is not blocking first paint.
- Metadata and Open Graph are set, with a sensible share image.
- The two signature moments work as described and degrade gracefully.

## Contact and legal facts (use exactly)

- Business: Tanglewood Equestrian Ltd.
- Address: Shadfen Park Farm, Morpeth, Northumberland, NE61 6NT.
- Enquiries: Nicolle McGregor, Yard Manager, 07815 953 873.
- Strapline: An exceptional experience for horse and rider.
- Abbreviation rule: define Tanglewood Equestrian (TWE) at first mention, then use TWE for practical mentions, but keep the full name in emotional moments such as the community quote and in the legal footer.
