# PROJECT.md, what we are building

## The one line

A premium single-page marketing website for Tanglewood Equestrian, built to show the client we understand the business and to set a quality bar that justifies the work, and to serve as the live destination for the leaflet and signage QR codes.

## The business, in brief

Tanglewood Equestrian is a livery and facilities yard at Shadfen Park Farm, Morpeth, in the Northumberland countryside. It is positioned at the premium end: a calm, professional environment, built without compromise. The offering spans livery, the use of strong facilities, an off-road hacking route, a communal hub available for private hire, and performance support including coaching planning and a registered performance psychology service. It is not a riding school, so the site speaks to owners and riders looking for a serious, well-run home for their horse, not to casual lesson bookers.

## Goals

- Communicate the premium positioning immediately, through photography, restraint and craft.
- Present the facilities clearly and memorably.
- Make it effortless to get in touch.
- Demonstrate technical and design skill, so the page itself is part of the pitch.
- Be the site the QR codes on the printed leaflet and signage resolve to.

## Audience

Horse owners and riders in the North East considering livery, plus partners and local contacts who pick up a leaflet. Prospective hub hire enquirers are a secondary audience.

## Scope for V1

A single landing page with these sections, in this order:

1. Hero, the cinematic opening with the self-drawing brand mark.
2. Welcome and philosophy, the premium statement.
3. A facilities marquee band, as a transition.
4. Facilities, the interactive reveal gallery.
5. Approach, mind, method and care, covering coaching planning and psychology support.
6. Community, the pull-quote.
7. Visit, contact details and footer.

A tap-to-call phone link is in for V1. Everything is responsive, accessible and fast.

## Non-goals for V1

- No multi-page site yet. About, Livery and Coaching pages can follow once V1 is signed off.
- No content management system. Content is in code for now.
- No online booking or payments.
- No blog or news.
- No database unless the enquiry form in Phase 2 specifically calls for stored enquiries.

## Likely Phase 2

- An enquiry form. Default approach is a server action that emails Nicolle through Resend, with spam protection, and no database. Only add Supabase, with a `tw_` prefix, if the client wants a stored, manageable record of enquiries.
- Additional pages for depth, reusing the same system and components.
- A handful of hero-grade photographs to replace the compressed crops in this pack, including a better communal hub image and brighter arena and stable shots.

## Success looks like

The client sees the page and feels it is unmistakably theirs and clearly a cut above. It loads fast, works on a phone in a yard with a weak signal, and reads cleanly to someone using a keyboard or reduced motion. The QR codes have somewhere worthy to point.
