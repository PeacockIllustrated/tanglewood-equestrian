# INIT_PROMPTS.md, prompts to start each session

Copy and paste these into Claude Code. They assume this pack sits in the repository, either at the root or in a folder Claude Code can read.

## Kickoff, the very first prompt

```
Read CLAUDE.md in full, then read the documents in docs/ in this order: PROJECT.md, DESIGN.md, CONTENT.md, KNOWN_ISSUES.md, ROADMAP.md. Look at the screenshots in reference/screenshots and open reference/prototype.html to understand the intended look and the two signature interactions.

Treat the prototype as a visual reference and a direction, not a spec to copy. We are rebuilding it properly in the stack defined in CLAUDE.md, and fixing everything listed in KNOWN_ISSUES.md as we go.

Do not write any code yet. First, give me a short plan for Session 1 from ROADMAP.md: the exact commands and file structure you will create, the next/font and Tailwind v4 setup, and how you will wire the tokens from brand/css/tokens.css. Wait for my go-ahead before building.
```

## Session 1, foundation and shell

```
Let us do Session 1 from ROADMAP.md. Scaffold Next.js 15 with the App Router and TypeScript strict, configure Tailwind v4 CSS-first using brand/css/tokens.css, set up next/font for Trajan local plus Inter, Inter Tight and EB Garamond, move the brand assets into public, and build the layout shell: the fixed nav with its scroll states and logo swap, the mobile overlay menu, the footer structure, and the scroll progress bar. Then deploy the skeleton to Vercel.

Follow the standing conventions in CLAUDE.md exactly: British spelling, sentence case, no em-dashes, no emoji, no exclamation marks, square corners, no drop shadows. Build the nav and menu to the quality floor now, responsive and keyboard accessible, with reduced motion respected.
```

## Session 2, the hero

```
Session 2 from ROADMAP.md, the hero and the opening. Build the parallax hero, the self-drawing horse mark as its own component, the word-by-word Trajan headline reveal, the subline, eyebrow, scroll cue and location line, then the welcome and philosophy section and the marquee band.

Use the copy from CONTENT.md exactly. Resolve the hero issues in KNOWN_ISSUES.md: the mark must be fully contained at every viewport with no clipping, and the draw must land its fills cleanly rather than leaving a wireframe look. Gate all motion behind useReducedMotion. Show me the result on both a desktop and a 390px mobile viewport before we move on.
```

## Session 3, facilities, approach and community

```
Session 3 from ROADMAP.md. Build the facilities reveal: desktop hover and focus crossfade gallery with subtle pointer parallax and full keyboard operation, and the mobile stacked cards, defining each image once and reusing it. Then the approach section with its pull-quote, and the community quote on charcoal with the ghost mark watermark. Serve all imagery through next/image.

Use the content and image mapping in CONTENT.md. Keep to the design system in DESIGN.md and the conventions in CLAUDE.md. Verify the facilities reveal works with a keyboard and that the mobile cards do not depend on hover.
```

## Session 4, polish and launch

```
Session 4 from ROADMAP.md, polish and launch. Refine spacing and the type scale against the real fonts, complete the accessibility pass, add metadata and Open Graph with a share image, do a performance pass and run Lighthouse, and a cross-browser pass with attention to Safari. If the enquiry form is in scope, build it as a Resend-backed server action with spam protection and no database.

Then go through KNOWN_ISSUES.md item by item and confirm each is resolved, and check the whole page against the quality floor in CLAUDE.md. List anything still outstanding for me to review before we connect the domain.
```

## A note on working style

Ask Claude Code to keep CLAUDE.md and the docs as the source of truth, to update the relevant document in the same session if a decision changes, and to self-verify each section against the design notes and the known issues, on desktop and mobile, before declaring it done.
