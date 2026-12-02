# ALISA PR · alisapr.com (Next.js)

Founder-led PR & digital marketing website for Alisa D'Souza, Dubai.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Motion · Lenis smooth scroll · Nodemailer · Google Calendar API (Meet links)

## Run it

```bash
npm install
# fill in SMTP + Google values in .env
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

Deploy anywhere that runs Next.js (Vercel recommended). Add the same env vars from `.env` in the host's dashboard.

## Pages

| Route | Purpose |
|---|---|
| `/` | Conversion funnel: hero → client logos → meet Alisa → services → process → sectors → press & testimonials → blog → FAQ → CTA |
| `/about` | Alisa's story, timeline, "my thoughts", values, connect-with-me socials |
| `/services`, `/services/[slug]` | 8 services (4 PR + 4 growth), each with scope, 4-step strategy, FAQs, Service + FAQ schema |
| `/sectors`, `/sectors/[slug]` | Healthcare, Consumer & Lifestyle, Business & Finance, Trade & Technology, Corporate |
| `/client-experience` | Experience journey, testimonials (`/testimonials` redirects here), full client logo wall by sector |
| `/press` | Real coverage (Campaign ME, Communicate, Arabian Marketer, WER) + award |
| `/events` | Event formats and highlights |
| `/blog`, `/blog/[slug]` | 5 Q&A articles written for AEO (short answer first + FAQ schema) |
| `/contact` | "Talk to Alisa" form → email (name, email, phone, company, services, query) |
| `/book` | 3-step booking → Google Calendar event + Meet link, invites to both parties |

## Editing content

All copy lives in `/content`. No code changes are needed for most edits:

- `services.ts`: services, scope, strategy steps, FAQs, meta titles/descriptions
- `clients.ts`: client logos (`/public/images/clients/*.webp`) and their sector
- `press.ts`: add new coverage at the top
- `testimonials.ts`: add approved client quotes and set `published: true`
- `posts.ts`: blog articles
- `lib/site.ts`: phone, email, WhatsApp, social links, stats

## Booking (Google Calendar + Meet)

1. Google Cloud Console → new project → enable **Google Calendar API**.
2. OAuth consent screen (External or Internal), then **Credentials → OAuth client ID → Web application**.
   Add redirect URI `http://localhost:53682/callback`.
3. Put `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` in `.env`, run `npm run google:auth`, sign in **as Alisa**, copy the printed `GOOGLE_REFRESH_TOKEN`.
4. Booking hours live in `lib/booking.ts` (`BOOKING`: Mon–Fri, 10:00–18:00 UAE, 30-min slots, 12h notice, 30 days ahead).

How it works: `/api/booking/slots` reads Alisa's free/busy, so booked or blocked times disappear. `/api/booking` creates the event with a Meet link and `sendUpdates=all`, which makes Google email the invite to the client, and it lands in Alisa's calendar. Branded confirmation emails also go to both parties if SMTP is set.
If Google isn't configured, requests are emailed to Alisa to confirm manually. If neither is configured, visitors are pointed to WhatsApp.

## Contact email (SMTP)

Sends through Gmail / Google Workspace SMTP (smtp.gmail.com:465, set in `lib/mail.ts`). Only `SMTP_USER` and `SMTP_PASS` (a Google app password) go in `.env`. Enquiries and booking notifications go to the same inbox as `SMTP_USER`, with reply-to set to the visitor, and the visitor gets an auto-reply.

## SEO · AEO · GEO built in

- Unique title, description, canonical, Open Graph and Twitter tags on every page (`lib/seo.ts`)
- JSON-LD: Organization/ProfessionalService, Person (Alisa), WebSite, Service, FAQPage, BlogPosting, BreadcrumbList, ItemList
- `/sitemap.xml`, `/robots.txt` (explicitly allows GPTBot, PerplexityBot, ClaudeBot, Google-Extended…)
- `/llms.txt`: an auto-generated brief for AI assistants
- Q&A content with a "short answer" first (AEO) and FAQs on every service
- Web app manifest + icons (installable), AVIF/WebP images via `next/image`

Next steps from the SEO strategy doc: Google Business Profile, Clutch + UAE directory listings with identical name/address/phone, collect Google reviews, 2–4 Q&A posts a month.

## Assets

- `../_archive` (next to this folder) holds a full mirror of the old alisapr.com (HTML, CSS, all images) plus `site-content.txt`.
- Logo is unchanged (`/public/logo-alisa-pr.png`, light version for dark backgrounds).
