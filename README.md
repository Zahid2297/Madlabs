# MadLabs Global — Website

Premium consultancy website for **MadLabs Global**, redesigned in the spirit of [clevante.cz](https://clevante.cz/) — dark atmospheric layout, colossal typography, and scroll-driven GSAP motion — while keeping MadLabs content and brand colors (`#5D69AE`, `#FFBC00`).

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **GSAP** (`ScrollTrigger`, `SplitText`)
- **Lenis** smooth scrolling
- **Nodemailer** contact API
- Unsplash imagery + MadLabs logo asset

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Email (Nodemailer)

Configure `.env.local`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
CONTACT_TO=contact@madlabsglobal.com
CONTACT_FROM="MadLabs Global <noreply@madlabsglobal.com>"
```

`POST /api/contact` sends inquiries to `CONTACT_TO`.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home — hero, services, who we are, presence, FAQ, contact |
| `/services` | Services index |
| `/services/[slug]` | Individual service pages |
| `/about` | Mission, vision, accomplishments, offices |
| `/contact` | Form + office list |
| `/career` | Open roles + job alert CTA |
| `/privacy` | Privacy policy |

## Design notes

- Brand-first hero with GSAP SplitText + ScrollTrigger parallax
- Service rows inspired by clevante’s editorial list pattern
- MadLabs periwinkle + gold accents on a near-black canvas
- Content sourced from [madlabsglobal.com](https://madlabsglobal.com/)
