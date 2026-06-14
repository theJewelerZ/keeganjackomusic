# Agent Build Rules

## Prime Directive

Do not build random pages from vibes.

Always follow the official source-of-truth docs in `/docs/keegan-jacko/`.

## Before Coding

Before implementing any feature, read:

1. `00-official-source-of-truth.md`
2. `01-brand-system.md`
3. `02-site-architecture.md`
4. `03-tech-stack.md`
5. `05-css-design-system.md`

## Do Not Invent Facts

If data is missing, use:

```txt
NEEDS ARTIST CONFIRMATION
```

Do not fabricate:

* Tour dates
* Management contacts
* Booking emails
* Lyrics
* Credits
* Heritage wording
* Personal biography details
* Merch availability
* Release dates
* Streaming links

## Design Rules

Use:

* Dark premium stage aesthetic
* Whiskey amber accents
* Bone-white text
* Low-light visual energy
* Condensed headings
* Clean body typography
* Strong CTAs
* Fast pages
* Mobile-first design

Avoid:

* Generic country template visuals
* Corny cowboy design
* Overdone rustic barn textures
* Random cultural symbols
* Heavy feeds that slow performance
* Hard-coded colors outside tokens
* Pages without conversion purpose

## CSS Rules

Use `/src/styles/brand-tokens.css`.

Do not scatter raw hex codes across components.

Use semantic tokens whenever possible.

## Implementation Rules

Build in small reviewable steps.

Preferred order:

1. Project docs
2. Brand tokens
3. Layout shell
4. Shared components
5. Static pages with placeholder data
6. CMS models
7. Dynamic data
8. Forms
9. Analytics
10. SEO/schema
11. Launch polish

Every page must include:

* Clear page purpose
* SEO metadata
* Primary CTA
* Mobile-first layout
* Accessibility basics
* Performance-safe media handling

## Done Means

A task is not done until:

* It follows the source-of-truth docs
* It uses brand tokens
* It does not invent facts
* It works on mobile
* It has clear CTAs
* It does not break existing routes
* It is documented if architectural decisions changed
