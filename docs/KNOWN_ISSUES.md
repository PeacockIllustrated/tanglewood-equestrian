# KNOWN_ISSUES.md, what to fix versus the prototype

The prototype in `reference/prototype.html` shows the direction and proves the two signature interactions, but it is a single static file built quickly, and it has rough edges. Do not carry these over. Each item below should be resolved during the rebuild. Where something is a judgement call, use the design intent in `DESIGN.md` to decide.

## Hero, the self-drawing mark

- The mark can clip at the bottom on some viewport sizes because it is pinned to the lower grid row. In the rebuild it must be fully contained at every width, with its own responsive sizing, never cropped by the viewport edge.
- The draw animation strokes the outlines of filled shapes, which for a moment reads as a wireframe before the fills arrive. Refine the timing so the fill lands cleanly and the effect looks like a confident draw rather than an outline trace. If it still looks awkward in code, consider an alternative reveal, for example a soft mask wipe that follows the mane, and keep whichever reads better.
- The grey parts of the mark and logo sit low in contrast against the darker areas of the hero photograph. Prefer the reversed, cream mark over photography, or strengthen the scrim locally, so the mark stays legible.

## Imagery

- The images in `brand/images` are compressed JPEG crops made for a lightweight prototype, not production assets. Re-export from `brand/images/source` and serve everything through `next/image` with appropriate sizes and responsive `sizes` attributes.
- The photography is good but not all hero-grade. Flag to the client that a few stronger photographs would lift the result, in particular a better communal hub image, since the current one is a general interior, and brighter, cleaner arena and stable shots.
- Set sensible priority on the hero image only, and lazy-load everything below the fold.

## Type and rhythm

- Section spacing and the type scale were eyeballed. Tune them against the real fonts once `next/font` is wired in, aiming for a calm, consistent vertical rhythm rather than the prototype's approximate values.
- Keep the Trajan versus Inter Tight rule from `DESIGN.md`. The welcome statement is deliberately Inter Tight because it is a long sentence; do not switch it to Trajan.

## Marquee

- Implement the looping band accessibly. Duplicate the track for a seamless loop, mark the whole thing aria-hidden, and make sure it pauses, or does not animate at all, under reduced motion.

## Navigation and motion

- The nav uses `backdrop-filter` for the solid state. Provide a solid fallback for browsers that do not support it, so the bar is never unreadable.
- All of the orchestrated motion, the hero sequence, the parallax, the word reveal, the scroll reveals and the marquee, must be gated behind `useReducedMotion`. When reduced motion is on, everything appears in place.
- The pointer parallax on the facilities panel should only run on devices with a fine pointer, and must never interfere with touch scrolling on mobile.

## Contact and conversion

- The prototype only offers a phone number. Plan for an enquiry path. The Phase 2 default is a server action that emails Nicolle through Resend, with spam protection and no database. Only add Supabase, with a `tw_` prefix, if the client wants stored, manageable enquiries.

## Performance and build hygiene

- The prototype embeds the fonts and all images as base64 in a single 2.3MB file. That was for portability. In the real build, use `next/font` and `next/image`, code-split the motion library, and keep the initial payload lean.
- Run Lighthouse on the deployed page and address what it flags, especially around image sizing, contrast and any layout shift.

## Cross-browser and devices

- Test Safari specifically for the `svh` unit on the hero height, for `backdrop-filter`, and for any sticky behaviour.
- Test the facilities reveal with a keyboard, and the mobile menu on a real touch device or emulation, not just at a desktop width.

## Content accuracy

- Keep facility claims exactly as written in `CONTENT.md`. The Olympic-sized arena and the other specifics come from the client brochure and are accurate; do not embellish or soften them.
- Do a final content review with the client before launch, and confirm the live domain before wiring canonical and Open Graph URLs.
