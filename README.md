# Legacy Home Solutions — Website

A professional one-page marketing website for Legacy Home Solutions, a family-backed real estate solutions business serving Metro Atlanta homeowners facing financial or property challenges.

## Tech Stack

- **Framework:** Next.js 15 (App Router, static export)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Fonts:** Inter (body) + Lora (headings) via next/font/google

## Quick Start

```bash
npm install
npm run dev       # http://localhost:3001
npm run build     # production build
```

## Project Structure

```
Legacy Home Solutions/
├── lib/
│   └── config.ts           ← Update business info HERE (name, phone, email, area)
├── app/
│   ├── layout.tsx          ← SEO metadata
│   ├── page.tsx            ← Assembles all sections
│   ├── globals.css
│   └── components/
│       ├── Header.tsx
│       ├── Hero.tsx
│       ├── TrustSection.tsx
│       ├── HowWeHelpSection.tsx
│       ├── ProjectsSection.tsx
│       ├── ProcessSection.tsx
│       ├── ReassuranceSection.tsx
│       ├── ContactForm.tsx
│       └── Footer.tsx
├── tailwind.config.ts      ← Color palette (navy, gold, cream)
└── next.config.ts
```

## How to Update Business Info

Edit **`lib/config.ts`** — one file updates name, phone, email, and service area everywhere on the site:

```typescript
export const BUSINESS = {
  name: "Legacy Home Solutions",
  tagline: "Helping homeowners find a way forward.",
  phone: "(555) 555-5555",
  email: "info@example.com",
  serviceArea: "Metro Atlanta and surrounding areas",
};
```

## How to Add Real Project Photos

In `app/components/ProjectsSection.tsx`, replace the `<PhotoPlaceholder>` components with Next.js `<Image>` tags pointing to your real before/after photos.

## Connecting the Contact Form

The form is frontend-ready. To wire it to a backend, edit the `handleSubmit` function in `app/components/ContactForm.tsx`:

- **Formspree (easiest):** `fetch("https://formspree.io/f/YOUR_ID", { method: "POST", body: JSON.stringify(form) })`
- **Netlify Forms:** add `data-netlify="true"` to the `<form>` element
- **Supabase:** `supabase.from("leads").insert(form)`

## Deploying to Vercel

1. Push this folder to its own GitHub repository
2. Import the repo in [vercel.com](https://vercel.com)
3. No environment variables needed for the static site
4. Add a custom domain in Vercel project settings

## Color Palette

| Token | Hex | Usage |
|---|---|---|
| `navy` | `#1A2B4A` | Primary brand, headings, buttons |
| `gold` | `#C4961B` | Accent, highlights, icons |
| `cream` | `#F8F5F0` | Background, section fills |

To change the palette, update `tailwind.config.ts` under `theme.extend.colors`.
