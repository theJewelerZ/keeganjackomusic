# Recommended Tech Stack

## Primary Recommendation

Use a modern custom stack:

```txt
Next.js + TypeScript + Tailwind CSS + Sanity CMS + Shopify or Printful + Klaviyo or Mailchimp + GA4/Plausible + Vercel
```

This gives the best balance of:

* Speed
* SEO
* Custom design
* CMS control
* Future scalability
* Developer flexibility
* Artist-owned content
* Strong performance

## Framework

Recommended:

* Next.js App Router
* TypeScript
* Vercel deployment

Reasons:

* Great SEO support
* Static generation and dynamic pages
* Route-based metadata
* Easy schema generation
* Strong image optimization
* Familiar ecosystem
* Works well with CMS and commerce integrations

Alternative:

* Astro

Use Astro only if the site is mostly static and the goal is maximum speed with less app-like behavior.

## Styling

Recommended:

* Tailwind CSS
* CSS variables for brand tokens
* `brand-tokens.css` as canonical color/spacing/radius/shadow source
* Component-level utility classes
* Avoid one-off magic colors in components

## CMS

Recommended:

* Sanity

Why:

* Flexible content models
* Great for music releases, tour dates, press assets, video embeds, and modular home sections
* Easy to build custom content workflows

Alternative:

* Contentful

Use only if the team prefers a more structured enterprise CMS.

## Commerce

MVP options:

1. Shopify Starter or Shopify Buy Button
2. Printful/Printify integration
3. Fourthwall if creator merch simplicity is preferred

Recommendation:

* Start simple.
* Do not build custom commerce unless there is a strong reason.
* Hats and capsule merch should be easy to manage.

## Email/SMS/CRM

Recommended:

* Klaviyo if merch/ecommerce is serious
* Mailchimp if simple newsletter is enough
* ConvertKit if creator/fan newsletter is the center
* Attentive/Postscript later if SMS becomes serious

MVP:

* Email capture first
* SMS optional but recommended for show alerts

Segmentation:

* Michigan
* Florida
* Nashville/Tennessee
* Other
* Show-goer
* Streamer
* Merch buyer
* Industry

## Analytics

Use:

* GA4
* Plausible or Fathom for clean privacy-friendly dashboard
* Meta Pixel if running Facebook/Instagram ads
* TikTok Pixel only if TikTok strategy launches
* Google Search Console
* Bing Webmaster Tools

Track:

* Road Crew signup
* SMS signup
* Stream clicks
* Tour clicks
* Merch clicks
* Booking form submissions
* Press kit downloads
* Video plays
* Outbound social clicks

## SEO

Use:

* Next.js metadata API
* Open Graph metadata
* Twitter/X card metadata
* JSON-LD structured data
* Sitemap
* Robots.txt
* Canonical URLs
* Per-release pages
* Per-event schema
* Artist/entity schema

Schema types:

* Person
* MusicGroup
* MusicAlbum
* MusicRecording
* MusicEvent
* VideoObject
* Organization
* WebSite
* BreadcrumbList

## Recommended Packages

```txt
next
react
react-dom
typescript
tailwindcss
postcss
autoprefixer
clsx
class-variance-authority
lucide-react
framer-motion
zod
react-hook-form
@hookform/resolvers
next-sanity
@sanity/client
@sanity/image-url
date-fns
```

Optional:

```txt
resend
shopify-buy
@vercel/analytics
@vercel/speed-insights
```

## Deployment

Use Vercel.

Environment variables should be documented in `.env.example`.

Never commit secrets.
