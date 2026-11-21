# eCRM Services

Public marketing site for **eCRM Services**, a software company. The work covers custom software, web and mobile apps, integrations, and support. **eTravel CRM** and **eConnect CRM** are products the company also ships.

The tagline is “Software for the way your business works.”

## Stack

- Next.js 16 (App Router) and React 19
- TypeScript (strict)
- Tailwind CSS 4, with brand colors in `src/app/globals.css` and `tailwind.config.ts`
- Plus Jakarta Sans via `next/font`
- Framer Motion, lucide-react
- React Hook Form and Zod
- Blog posts as MDX files, rendered with `next-mdx-remote`
- Email via Resend, or Nodemailer SMTP if Resend is not configured

## Setup

Requirements: Node.js 20+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

On Windows PowerShell, copy the env file with:

```powershell
Copy-Item .env.example .env.local
```

Without an email provider, the contact and demo forms still validate. In development the API logs the inquiry and the form tells you that delivery is not configured. In production the same request returns an error until Resend or SMTP is set.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes in production | Canonical URL, Open Graph, sitemap, robots. No trailing slash. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | No | Google Analytics 4 ID, such as `G-XXXX`. Leave empty to skip the script. |
| `CONTACT_TO_EMAIL` | Yes, to receive mail | Inbox for contact and demo submissions. |
| `RESEND_API_KEY` | One of the two providers | If set, Resend is used. |
| `CONTACT_FROM_EMAIL` | With Resend | Verified sender on your Resend domain. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | Alternative provider | Nodemailer SMTP, used only when `RESEND_API_KEY` is empty. |
| `SMTP_SECURE` | No | `true` for implicit TLS. Port `465` is also treated as secure. |

## Where to edit content

Nothing customer-facing is hardcoded in the layout components. Change copy in these files:

| What | File |
| --- | --- |
| Company name, tagline, hero, stats, contact, social, footer CTA | `src/config/site.ts` |
| Navigation | `src/data/navigation.ts` |
| Products | `src/data/products.ts` |
| Why choose us | `src/data/reasons.ts` |
| Implementation, customization, training, support | `src/data/services.ts` |
| Testimonials | `src/data/testimonials.ts` |
| Pricing | `src/data/pricing.ts` |
| About, timeline, team | `src/data/about.ts` |
| Demo page points | `src/data/demo.ts` |
| Privacy policy and terms | `src/data/legal.ts` |
| Blog posts | `content/blog/*.mdx` |
| Home section headings | `src/data/home.ts` |

Search the repo for `TODO: confirm` before launch. Those comments mark phone, email, address, map, stats, pricing, timeline, team names, testimonials, social URLs, and the legal pages.

The header and footer load `public/logo.png` beside the “eCRM Services” wordmark. Replace that file to change the mark. A CSS “e” shows only if the image fails to load.

### Brand color and contrast

`--color-primary` is `#009DE0`. White text on that exact blue is about 3:1, which misses WCAG AA for button and link text. Buttons and text links use `--color-primary-strong` (`#006E99`), the same hue darkened so white or the blue-on-white text clears AA. Icon wells, focus rings, and decorative fills stay on `#009DE0`.

## Add a product

1. Add an object to the `products` array in `src/data/products.ts`.
2. Set a unique `slug` (this becomes `/products/your-slug`).
3. Set `icon` to a key in `src/components/ui/icons.tsx`. Add a new key there, and in `src/data/types.ts`, if you need a new icon.
4. Fill `highlights`, `features`, `benefits`, `screenshots`, and `faqs`.

The product listing, detail page, footer, sitemap, and the contact/demo product dropdown all read that array. The “More coming soon” card is `comingSoon` in the same file.

## Add a blog post

Create `content/blog/your-slug.mdx`:

```mdx
---
title: "Post title"
description: "One or two sentences for the card and the meta description."
date: "2026-11-19"
author: "eCRM Services"
tags:
  - CRM
---

Write the article in Markdown. MDX is supported if you need it.
```

Keep `date` quoted so it stays a string. The post shows up on `/blog`, the home preview (latest three), and the sitemap.

## Scripts

```bash
npm run dev          # local dev server
npm run build        # production build
npm run start        # serve the production build
npm run lint         # ESLint
npm run format       # Prettier
```

## Deploy on Netlify

The repository includes `netlify.toml`. Netlify should use:

- Build command: `npm run build`
- Node 22
- The Next.js Runtime plugin (`@netlify/plugin-nextjs`), which serves the App Router and `/api/contact`

1. In Netlify, add a site from this GitHub repository. Leave the base directory empty. The build settings are already in `netlify.toml`.
2. Add the environment variables from `.env.example` under Site configuration → Environment variables.
3. Set `NEXT_PUBLIC_SITE_URL` to the live origin, including `https`, with no trailing slash. Use the Netlify URL until a custom domain is attached, then change it and redeploy.
4. Set `CONTACT_TO_EMAIL`. Then set either `RESEND_API_KEY` and `CONTACT_FROM_EMAIL`, or the `SMTP_*` variables. Without one of those, the contact form accepts a message in production and then returns an error instead of delivering it.
5. Deploy. After it finishes, open `/sitemap.xml` and `/robots.txt` and confirm the host matches `NEXT_PUBLIC_SITE_URL`.

`NEXT_PUBLIC_*` values are baked in at build time. Change them, then trigger a new deploy.

Google Analytics loads only when `NEXT_PUBLIC_GA_MEASUREMENT_ID` matches `G-` followed by letters and numbers.

## Project map

```
src/app                routes, layout, SEO files, API
src/components         Navbar, Footer, forms, page sections
src/config/site.ts     company-wide facts
src/data               products, pricing, testimonials, legal copy
src/lib                validation, email, blog loader, metadata helper
content/blog           MDX posts
public/logo.png        logo placeholder
```
