# MadLabs Global

Modern consultancy landing site for [MadLabs Global](https://madlabsglobal.com/).

**Stack:** Next.js 16 · React 19 · TypeScript · Tailwind CSS · GSAP · Lenis

**Brand:** `#5F68AE` · `#894E9F` · dark + light mode

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Optional email

Copy `.env.example` → `.env.local` and set SMTP vars if you want the contact form to send mail. Works without them for local/demo use.

## Routes

- `/` — landing (hero, clients, about, services, projects, contact, FAQ)
- `/services/[slug]` — service detail pages
- `/privacy` — privacy policy
