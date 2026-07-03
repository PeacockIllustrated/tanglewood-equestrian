# DESIGN.md, brand and design system

This is the locked Tanglewood Equestrian identity, the same system used across the brochure, leaflets and signage. Match it. The personality is premium, calm and editorial: confident typography, generous space, real photography, and craft in the detail rather than decoration.

## Colour

Use these exact values. The ready-made token block is in `brand/css/tokens.css`.

- Orange, `#E65B2A`. The single accent. Used for the rule marks, eyebrows, active states, the phone number, and small moments of emphasis. Used sparingly.
- Orange soft, `#F0A07E`. A lighter orange for accents on dark grounds, citations, and the ghost watermark.
- Charcoal, `#2E2B28`. The dark ground for the quote and footer, and the primary heading colour on light.
- Ink, `#3A3733`. Body text on light grounds.
- Grey, `#575756`. Secondary text, captions, muted detail. This is also a brand colour in the logo.
- Paper, `#FAF8F4`. The primary background.
- Cream, `#F5EFE6`. A warmer surface, used for alternate sections and for text on dark grounds.
- Hair, `#DDD6CB`. Hairline borders and dividers on light.
- Hair dark, `#57534D`. Hairline borders on dark.

Two grounds carry the rhythm: paper and cream on the light sections, charcoal on the quote and footer. This light and dark alternation is deliberate; the brochure does the same.

## Type

Four roles, the same as the brochure. Set them up through `next/font`.

- Trajan Pro, the brand face. Self-host from `brand/fonts` with `next/font/local` (Regular and Bold). Used for the ceremonial moments: the hero headline, the facilities heading, the quote, and the visit heading. It is the exact face in the logo wordmark, which is the point. It is capitals only, so a sentence-case string renders as capitals; that is correct.
- Inter Tight, the display sans. From `next/font/google`, weights 500 and 600. Used for longer headings and subheads where Trajan would be too heavy, the facility names, and small structural labels. The welcome statement heading is Inter Tight, not Trajan, on purpose, because the sentence is long.
- Inter, the body. From `next/font/google`, weights 400 to 600. All running text and UI.
- EB Garamond italic, the editorial accent. From `next/font/google`, italic 400. Pull-quotes, sublines, captions, and the single italic word inside the welcome statement. Used as a quiet accent, never as a workhorse.

The defining contrast is Trajan or Inter Tight for headings against EB Garamond italic for the soft accent line. Keep that pairing consistent.

### When to use Trajan versus Inter Tight for a heading

Trajan for short, ceremonial lines of a few words: the hero headline, the visit heading, the quote, the facilities title. Inter Tight for anything longer or more sentence-like, such as the welcome statement, because Trajan in long runs of capitals becomes heavy and harder to read. When in doubt, short and grand is Trajan, longer and clear is Inter Tight.

### Scale and treatment

Use a fluid scale with `clamp`. Headings are weight 400 in Trajan, 500 to 600 in Inter Tight. Body is 16px base with a line height around 1.6 to 1.7. Eyebrows are Inter, weight 600, around 11px, uppercase, with wide letter-spacing, in orange. Tune exact sizes against the real fonts; the prototype values are a starting point, not gospel.

## Layout and form

- Square corners everywhere. Border-radius is zero. This is a brand rule.
- No drop shadows. Separate elements with hairline borders in the hair colours and with flat fills.
- Generous whitespace. Let sections breathe with large vertical padding that scales down on mobile.
- A content max width around 1280px, with fluid side padding from about 20px on mobile to about 72px on desktop.
- Photography is full-bleed or in clean rectangular frames, never rounded, never shadowed.

## Motion principles

Motion should feel orchestrated and calm, not busy. A few deliberate moments beat scattered effects. Everything must respect `prefers-reduced-motion` through `useReducedMotion`; when reduced motion is on, content appears in place with no transforms.

Standard easing is a quint-style ease-out, `cubic-bezier(.22,1,.36,1)`. Use it consistently.

## Signature one, the hero

The opening must do the most characteristic thing in the brand: the full Tanglewood Equestrian lockup, the mark and the wordmark together, coming to life front and centre over the land.

- Background: a golden-hour landscape (`brand/images/hero.jpg`, or a re-export from source), full-bleed, with a slow scale from about 1.06 to 1.16 over the first several seconds, and a gentle parallax that translates the background down as the user scrolls the first viewport. A dark gradient scrim top and bottom, plus a soft centre vignette, keeps the lockup and the type legible.
- The lockup: the complete reversed, cream lockup (`brand/logos/twe-logo-reversed.svg`, the same lockup carried in the nav), the horse mark and the "Tanglewood Equestrian" wordmark together, sits centred and large as the hero's focal point. It is unveiled with a soft left-to-right wipe and a gentle settle, so the mark and wordmark come to life together. Using the reversed, cream lockup keeps it legible over the photography.
- The strapline: below the lockup, the lead "An exceptional experience" set in Trajan with the italic completion "for horse and rider" in EB Garamond, both centred, kept smaller so the lockup leads. They rise and fade up after the lockup.
- Supporting detail: a small eyebrow above the lockup, a scroll cue at the foot, and a quiet location line. All fade in on the same orchestrated timeline.
- The nav over the hero is transparent with the reversed, light logo, and switches to a solid paper bar with the colour logo once the user scrolls past the hero.

Exact copy is in `docs/CONTENT.md`. The lockup must be fully contained and legible at every viewport size, never clipped by the viewport edge. (The earlier brand-mark-only treatment, with the horse drawing itself path by path, remains a viable alternative; the separate animated mark lives on as the ghost watermark behind the community quote.)

## Signature two, the facilities reveal

An interactive gallery that rewards exploration and shows technical craft.

- Desktop: two columns. On the left, a vertical list of facility names with index numbers and hairline dividers. On the right, a tall image panel. Hovering or focusing a name crossfades the panel to that facility's image and swaps the italic caption beneath. The active name turns orange, indents slightly, and shows an arrow; the others rest in charcoal. A subtle pointer parallax nudges the active image as the cursor moves across the panel. Keyboard focus on a name triggers the same change, so it is operable without a mouse.
- Mobile: the split is dropped. Each facility becomes a full-bleed card, image above, index, name and caption below, revealed on scroll. No hover dependency.
- There are five facilities. Content and captions are in `docs/CONTENT.md`. Define each image once and reuse it across the desktop panel and the mobile card so it is not duplicated.

## Supporting motion, kept quiet

- A scroll progress bar, a thin orange line at the very top, scaling with scroll.
- Scroll-in reveals on section content, a short rise and fade as each block enters the viewport, fired once.
- A marquee band between the welcome and facilities sections, the facility names in Trajan with small orange dots, scrolling slowly and looping. It is decorative, so mark it `aria-hidden`; it pauses while hovered and does not animate at all under reduced motion.
- A ghost horse mark watermark behind the community quote, at very low opacity.
- Micro-interactions on the nav links and the calls to action, an underline grow and a fill sweep, kept subtle. The phone number carries the same underline grow; form fields use an orange caret and border.
- Buttons are never orange-filled with small light text; white or cream on orange fails AA at button sizes (about 3.6 to 1). Instead the resting button is charcoal with cream text on light grounds and cream with charcoal text on dark grounds, and the fill sweep brings the orange in on hover. The orange remains the accent of the interaction, not the resting fill.

## Craft details, the Awwwards layer

These patterns were added to lift design and creativity without breaking the brand law of square corners, no shadows and calm motion. Keep them consistent if the site grows.

- The preload moment. A server-rendered charcoal scrim with the horse mark and a sweeping orange hairline holds the first paint until the fonts and the hero image are ready, with a short minimum hold and a hard timeout, then slides up as the hero timeline fires. It has a pure-CSS self-destruct for the no-JavaScript case and is skipped entirely under reduced motion. Lives in `components/hero.tsx` and `globals.css`.
- Masked word reveals. Major headings set themselves word by word through overflow clips rather than fading (`components/masked-words.tsx`). Use it for the ceremonial headings; keep the plain rise-and-fade `Reveal` for body copy so headings stay the loudest thing.
- Hero depth planes. The landscape, the centre content and the scroll cue move at three different rates on scroll, and a charcoal wash deepens at the foot of the hero. Real parallax depth, no extra imagery.
- The facilities scroll scrub. On desktop without reduced motion the gallery pins for 280svh and scroll progress plays through the five facilities; hover, focus and click still take over instantly and hand back at the next scrub step. The pinning is pure CSS (`.fac-pin` in `globals.css`), so reduced motion and mobile simply keep normal flow.
- The cursor is the system default. A custom cursor with magnetic calls to action was built and then removed at the client's request in July 2026; do not reintroduce one without asking.
- Smooth scroll. Lenis, dynamically imported so it never blocks first paint, disabled under reduced motion, native on touch. Anchor clicks are eased with a -96px offset to mirror `scroll-mt-24`. Lives in `components/smooth-scroll.tsx`.
- Film grain. A static tiled SVG noise layer over the whole page at 5 percent opacity in overlay blend (`.film-grain`). It is texture in keeping with the golden-hour photography, not decoration; keep it barely perceptible and never animate it.
- Finishing details. The Open Graph image is composed in the brand system at build time (`app/opengraph-image.tsx`), the favicon set is the mark on charcoal (`app/icon.svg`, `app/apple-icon.tsx`), and the 404 page carries the ghost mark and the house type (`app/not-found.tsx`).

## Imagery direction

The photography is the warmth of the brand. Prefer golden-hour and natural light, the real yard, real horses. The crops in `brand/images` are 4 by 5 portrait for the facility panels and 16 by 9 for the hero, compressed for the prototype. For the real build, re-export from `brand/images/source` at appropriate sizes through `next/image`, and flag to the client that a few hero-grade images would lift the result, including a better communal hub photograph and brighter arena and stable shots.

## Accessibility, not optional

- Visible keyboard focus on every interactive element, using the orange as the focus ring.
- Semantic landmarks, a single main, a real nav, headings in order.
- Meaningful alt text on photographs; decorative SVG marked `aria-hidden`.
- Colour contrast checked, especially light text on photographic grounds; lean on the scrim and the cream and orange-soft tones on dark.
- Full keyboard operation of the facilities reveal and the mobile menu.
- Reduced motion fully honoured.
