# Tanglewood Equestrian website, Claude Code init pack

This pack contains everything needed to build the Tanglewood Equestrian website in Claude Code: the brief, the brand and design system, the real content, the brand assets, a working visual prototype, and a session by session build plan.

## What is here

```
tanglewood-website/
  CLAUDE.md                 start here, the working brief and rules
  README.md                 this file
  docs/
    PROJECT.md              what we are building, scope, non-goals
    DESIGN.md               brand system, tokens, type, the two signatures
    CONTENT.md              the real copy for every section
    KNOWN_ISSUES.md         what to fix and improve versus the prototype
    ROADMAP.md              build sequence across sessions
    INIT_PROMPTS.md         copy and paste prompts to start each session
  reference/
    prototype.html          the static landing page, visual reference only
    screenshots/            desktop and mobile captures of each section
  brand/
    fonts/                  Trajan Pro Regular and Bold for next/font/local
    logos/                  the horse mark, full lockup and monogram, plus reversed
    images/                 optimised web crops, with full-res originals in source/
    css/tokens.css          the Tailwind v4 @theme token block, ready to drop in
```

## How to start

1. Create the Next.js project, then copy this pack into the repository root, or keep it alongside and point Claude Code at it.
2. Open Claude Code and ask it to read `CLAUDE.md` and the `docs/` files in the order listed there.
3. Use the kickoff prompt in `docs/INIT_PROMPTS.md` to begin session one.

## Running the site

```
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Environment variables

Copy `.env.example` to `.env.local` for local development, and set the same keys
in the Vercel project settings for production. Nothing here is committed.

- `NEXT_PUBLIC_SITE_URL` the live URL, used for metadata, canonical and Open Graph URLs.
- `RESEND_API_KEY` the Resend API key for the enquiry form. Create one at resend.com.
- `ENQUIRY_TO_EMAIL` where enquiries are delivered (the yard inbox or Nicolle's email).
- `ENQUIRY_FROM_EMAIL` a verified Resend sender. Defaults to the Resend onboarding sender for testing; switch it to an address on `tanglewoodequestrian.co.uk` once that domain is verified in Resend.

The "Arrange a visit" form works without the Resend keys, but until
`RESEND_API_KEY` and `ENQUIRY_TO_EMAIL` are set it validates and then asks the
visitor to call instead of sending. The form has no database; it emails Nicolle
directly through Resend, with a honeypot for spam.

## Important

The prototype is a direction, not a target to clone. It has rough edges and a few things to change, all captured in `docs/KNOWN_ISSUES.md`. The job is to rebuild it well in the stack defined in `CLAUDE.md`, keeping the concept and the brand, and fixing what is wrong along the way.

This is Tom.Peacock.Design client work for Tanglewood Equestrian Ltd. It is its own repository and its own Vercel project, not part of the Onesign monolith.
