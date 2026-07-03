# ROADMAP.md, build sequence

V1 is a single landing page and should come together in roughly three to four focused sessions, in line with the usual build velocity. Each session ends with something deployed and reviewable. Do not try to build everything at once; get the shell live first, then the hero, then the rest, then polish.

## Session 1, foundation and shell

- Scaffold Next.js 15 with the App Router and TypeScript in strict mode.
- Install and configure Tailwind v4 CSS-first. Drop the token block from `brand/css/tokens.css` into `app/globals.css` and wire it up.
- Set up fonts with `next/font`: Trajan Pro local from `brand/fonts` (Regular and Bold), and Inter, Inter Tight and EB Garamond from `next/font/google`. Expose them as CSS variables and map them onto the font tokens.
- Move the brand assets into `public`: the logos as SVG, and exported imagery.
- Build the layout shell: the fixed nav with its transparent-over-hero and solid-on-scroll states and logo swap, the mobile overlay menu, and the footer structure.
- Add the scroll progress bar.
- Deploy the skeleton to Vercel so there is a live URL from day one.

Outcome: a deployed, empty but correctly themed shell with working navigation and fonts.

## Session 2, the hero and the opening

- Build the hero: the full-viewport parallax background with the slow scale, the dark scrim, and the scroll parallax, all reduced-motion aware.
- Build the animated horse mark as its own component, drawing itself from the inline SVG paths, fully contained at every viewport, with the fills landing cleanly. Resolve the wireframe and clipping issues noted in `KNOWN_ISSUES.md`.
- Add the word-by-word headline reveal, the italic subline, the eyebrow, the scroll cue and the location line, on one orchestrated timeline.
- Build the welcome and philosophy section with its scroll-in reveal.
- Add the marquee band, accessibly and reduced-motion aware.

Outcome: the first screen and the opening statement feel finished and on brand.

## Session 3, facilities, approach and community

- Build the facilities reveal. Desktop: the hover and focus driven crossfade gallery with the pointer parallax and keyboard operability. Mobile: the stacked full-bleed cards. Define each image once and reuse it across both.
- Serve all imagery through `next/image` with correct sizing.
- Build the approach section, including the pull-quote.
- Build the community quote section on charcoal, with the ghost mark watermark.
- Apply the scroll-in reveals consistently across these sections.

Outcome: the body of the page is complete and the second signature interaction works on both layouts.

## Session 4, polish, accessibility, performance and launch

- Refine spacing and the type scale against the real fonts for a calm, consistent rhythm.
- Complete the accessibility pass: focus states, landmarks, alt text, contrast on photographic grounds, full keyboard operation, reduced motion across everything.
- Add metadata and Open Graph with a strong share image.
- Performance pass: image sizing and priority, code-split motion, eliminate layout shift, run Lighthouse and fix what it flags.
- Cross-browser pass, with specific attention to Safari.
- Optional, if in scope: the enquiry form, as a Resend-backed server action with spam protection.
- Final QA against `KNOWN_ISSUES.md` and a content review with the client.
- Confirm the live domain, then connect it and set canonical and Open Graph URLs.

Outcome: a launch-ready V1 that meets the quality floor in `CLAUDE.md`.

## After V1

Once V1 is signed off, the natural extensions are additional pages for depth, About, Livery and Coaching, reusing the same system and components, and replacing the prototype imagery with hero-grade photography. Keep each addition to the same standard.
