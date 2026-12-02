# ASIA ACC Summit 2027 — Official Website (`accs.asia`)

Flagship public website for **ASIA ACC Summit 2027 (AI, Cloud & Cybersecurity Summit 2027)** — scheduled for **Saturday, 23 January 2027** at the **Main Auditorium, UCFM Tower, Faculty of Medicine, University of Colombo**, organised by **Codezela Career Accelerator** (powered by **Codezela Technologies**) alongside academic ecosystem partner **SITC Campus**.

---

## Architecture & Highlights

- **Stack**: Next.js (App Router), React 19, TypeScript, Tailwind CSS v4, self-hosted Google Fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`).
- **Manual Hosting Ready (`output: "export"`)**: `npm run build` compiles a 100% self-contained static build inside `out/` with trailing-slash directory routing, pre-rendered `sitemap.xml`, `robots.txt`, Event JSON-LD structured data, and multi-resolution responsive `.webp` `<picture>` sets (`480w`, `768w`, `1200w`, `1600w`).
- **Pure Vector Brand Identity**: Includes custom SVG vector masters in `public/brand/` (`logo.svg`, `logo-reversed.svg`, `logo-compact.svg`, `logo-compact-reversed.svg`, `favicon.svg`) alongside verified logos for **Codezela Career Accelerator**, **Codezela Technologies**, and **SITC Campus**.
- **Complete Multi-Page Website**:
  - `/` — Flagship Summit Overview (Hero, Inline Event Facts, Purpose & Institutional Ecosystem, Interactive 3-Pillar Curriculum Explorer, Audience Profiles, Speakers, Programme Formats, Multi-Industry Exhibition, Corporate Partnerships & Title Partner Preview, UCFM Tower Venue, Accessible FAQs, Contact Band).
  - `/partners/` — Corporate Partnerships & Exhibition Guide (4-Level Value Proposition, 3-Stage Outreach Plan, Entitlement Matrix, Standalone Exhibition & Category Designations, Before/During/After Visibility & Accountability).
  - `/programme/` — Technical Pillars Deep Dive, Supporting Disciplines & Editorial Call for Speakers.
  - `/venue/` — UCFM Tower Venue Specifications, Colombo 08 Transit Guide & Advance Accessibility Coordination.
  - `/privacy/`, `/terms/`, `/accessibility/`, `/code-of-conduct/` — Governance & policy pages aligned with Sri Lankan PDPA and WCAG 2.2 AA principles.
- **Interactive Enquiry Desk**: Accessible modal composer (`src/components/EnquiryDeskProvider.tsx`) with zero server-storage dependency—formats structured enquiries for Title Partners, Corporate Sponsors, Exhibitors, Speakers, Universities, and General Visitors to open directly in any mail client or copy for webmail (`info@codezela.com`), while preserving plain `mailto:` href fallbacks when JavaScript is disabled.

---

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Building & Manual Hosting

Generate the production build:

```bash
npm run build
```

This creates the static `out/` directory ready for any hosting target:

1. **Cloudflare Pages / Netlify / Hostinger / cPanel / S3 / Nginx / Apache**:
   - Build command: `npm run build`
   - Publish / output directory: `out`
   - Security & caching headers are pre-configured in `public/_headers`.
2. **Vercel**:
   - Push the repository directly—Vercel detects Next.js automatically.
3. **Node.js Server Mode (Optional)**:
   - Remove `output: "export"` in `next.config.ts` if you prefer running `npm run build && npm run start` behind PM2 or Docker.

---

## Updating Summit Content

All summit metadata, feature toggles (`speakersPublished`, `agendaPublished`, `exhibitionApproved`, `partnersPublished`), contact email routing, pillars, FAQs, and JSON-LD live in a single typed file:

- `src/data/summit-data.ts`

When `accs.asia` mailboxes (`hello@accs.asia`, `speakers@accs.asia`, `partners@accs.asia`) are verified with SPF/DKIM/DMARC, update `SUMMIT_CONFIG.contacts` in `src/data/summit-data.ts`.
