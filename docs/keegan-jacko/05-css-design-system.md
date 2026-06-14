# CSS Design System

The design system should be based on custom CSS variables and Tailwind utilities.

Do not scatter hex values throughout components.

Use `/src/styles/brand-tokens.css` as the canonical style source.

## Brand Colors

```css
:root {
  --color-midnight-asphalt: #121418;
  --color-whiskey-amber: #A56A2A;
  --color-bone-white: #F3EDE4;
  --color-oxidized-copper: #7D5A45;
  --color-faded-denim: #4E6272;

  --color-blacktop: #090A0C;
  --color-charcoal-stage: #1C1F24;
  --color-amp-gray: #2C3036;
  --color-smoke: #C9C0B5;
  --color-aged-paper: #E6D8C6;
  --color-bourbon-glow: #C98235;
  --color-rust-red: #8B3F2F;
  --color-night-blue: #1F2B36;
}
```

## Semantic Tokens

```css
:root {
  --background: var(--color-blacktop);
  --foreground: var(--color-bone-white);

  --surface: var(--color-charcoal-stage);
  --surface-muted: var(--color-amp-gray);

  --primary: var(--color-whiskey-amber);
  --primary-hover: var(--color-bourbon-glow);

  --secondary: var(--color-faded-denim);
  --accent: var(--color-oxidized-copper);

  --border-subtle: rgba(243, 237, 228, 0.14);
  --border-strong: rgba(243, 237, 228, 0.34);

  --text-muted: var(--color-smoke);
  --text-soft: var(--color-aged-paper);
}
```

## Typography Tokens

```css
:root {
  --font-heading: "Oswald", "Barlow Condensed", "Arial Narrow", sans-serif;
  --font-body: "Inter", "Manrope", system-ui, sans-serif;
  --font-label: "Barlow Condensed", "Inter", sans-serif;

  --tracking-heading: -0.035em;
  --tracking-label: 0.14em;
}
```

## Layout Tokens

```css
:root {
  --container-max: 1180px;
  --container-wide: 1440px;

  --space-section-sm: 4rem;
  --space-section-md: 6rem;
  --space-section-lg: 8rem;

  --radius-sm: 0.375rem;
  --radius-md: 0.75rem;
  --radius-lg: 1.25rem;
  --radius-xl: 2rem;

  --shadow-stage: 0 24px 80px rgba(0, 0, 0, 0.45);
  --shadow-glow: 0 0 40px rgba(165, 106, 42, 0.28);
}
```

## Component Style Principles

Buttons:

* Primary: whiskey amber background, dark text, strong hover.
* Secondary: transparent, bone border, bone text.
* Ghost: no border, muted text, amber hover.

Cards:

* Dark surface.
* Thin subtle border.
* Optional amber glow on featured cards.
* Use image overlays for music/video cards.

Hero:

* Dark full-width visual.
* Gradient overlay.
* Large condensed heading.
* Primary and secondary CTA.
* Optional noise/grain texture.

Tour cards:

* Date badge.
* City/venue hierarchy.
* Ticket CTA.
* Region label.
* Past dates visually muted.

Release cards:

* Cover art.
* Release type.
* Date.
* Stream CTA.
* Behind-the-song teaser.

EPK downloads:

* Clean utility layout.
* File type label.
* Usage notes.
* Download button.

## Motion

Use tasteful motion only.

Allowed:

* Slow fade up
* Subtle image scale
* Light flicker overlay
* Scroll reveal
* Hover glow
* Stamped label transitions

Avoid:

* Excessive parallax
* Flashy EDM motion
* Autoplay chaos
* Heavy animation that hurts performance
