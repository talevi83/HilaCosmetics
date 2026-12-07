# HÌLA LEVÌ – Cosmetology & Care (`הילה לוי קוסמטיקה מתקדמת`)

Official marketing website for **הילה לוי קוסמטיקה מתקדמת** (`HÌLA LEVÌ – COSMETOLOGY & CARE`), a private advanced aesthetics and clinical skincare clinic in Ramat Gan, Israel (`אצ"ל 2, רמת גן`), specializing in active acne rehabilitation, post-acne scarring, deep pore cleansing, mesotherapy, and personalized BIOFOR skincare protocols.

## Tech Stack

- **Framework:** React 18 + TypeScript 5
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS 3 (strict RTL logical CSS: `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`)
- **UI & Motion:** `lucide-react`, `framer-motion`
- **Routing:** `react-router-dom` v6

## Key Features

- **100% Hebrew RTL UI (`lang="he"`, `dir="rtl"`):** Editorial Hebrew (`Frank Ruhl Libre`), clean body copy (`Assistant`), and `HÌLA LEVÌ` brand wordmark (`Cormorant Garamond`) paired with a minimalist custom SVG emblem.
- **Interactive 3-Step Treatment Finder:** Matches skin concern, sensitivity level, and prior treatment history to a tailored recommendation and generates a pre-filled WhatsApp inquiry.
- **Filterable Treatments Catalog & Modals:** 6 clinic protocols (`טיפול אקנה פעיל`, `שיקום צלקות פוסט-אקנה ומיקרונידלינג`, `טיפול פנים ניקוי עמוק`, `מזותרפיה ואנטי-אייג׳ינג`, `אבחון עור והתאמת שגרת טיפוח ביתית`, `עיצוב גבות מדויק`) with category filters and accessible detail modals (what it is, suitability, session walkthrough, pre/post care tips, and treatment-specific WhatsApp CTA).
- **Before & After Showcase (5 Live Cases):** Centered responsive showcase featuring 4 interactive drag/keyboard comparison sliders (Active Acne, Post-Acne Scars & Texture, Anti-Aging & Mesotherapy, Deep Cleansing & Pores) plus 1 branded Eyebrow Shaping comparison.
- **Verified Client Testimonials & Trust Signals:** 7 verified client reviews carousel, La'Isha & BIOFOR collaboration highlights, Google/Easy ratings, and Instagram (`@hila_levi_cosmetics`) links.
- **Contact, Location & Mobile UX:** Anti-Spam compliant contact form (marketing consent unchecked by default), direct WhatsApp/Phone links, Waze navigation, privacy-friendly lazy Google Maps embed, floating desktop WhatsApp CTA, and sticky mobile bottom action bar.
- **Israeli Compliance & Phase 2 Readiness:** Semantic HTML5 landmarks, keyboard focus rings, skip-to-content link, `prefers-reduced-motion` support, built-in Accessibility Toolbar (IS 5568 / WCAG 2.1 AA supplement), Cookie Consent banner, and dedicated legal/readiness pages.

## Routes

| Path | Purpose |
| --- | --- |
| `/` | Main clinic landing page |
| `/accessibility` | Accessibility Statement (`הצהרת נגישות`, IS 5568 / WCAG 2.1 AA) |
| `/privacy-policy` | Privacy Policy (`מדיניות פרטיות`, aligned with Israeli Privacy Protection Law & Amendment 13) |
| `/terms` | Terms of Use & Clinical Disclosures (`תנאי שימוש וגילוי נאות`) |
| `/health-declaration` | Phase 2 digital Health Declaration (`הצהרת בריאות`) placeholder (stores zero medical data in browser storage) |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Type-check and build for production
npx tsc --noEmit
npm run build

# 4. Preview production build locally
npm run preview
```

## Project Structure

```text
├── public/
│   ├── images/
│   │   ├── before-after/   # Cropped & aligned Before/After clinic photos
│   │   ├── clinic-ambiance.jpg
│   │   ├── hero-ambiance.jpg
│   │   └── hila-portrait.jpg
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── brand/          # Custom HÌLA LEVÌ SVG emblem & wordmark
│   │   ├── layout/         # Header, Footer, Layout, ScrollManager
│   │   ├── sections/       # Hero, Finder, Treatments, About, BeforeAfter, Testimonials, FAQ, Contact
│   │   └── ui/             # TreatmentModal, BeforeAfterSlider, AccessibilityToolbar, CookieBanner, CTAs
│   ├── context/            # Accessibility preferences state
│   ├── data/               # Business info, treatments, testimonials, FAQ, Before/After cases, finder logic
│   ├── pages/              # HomePage + compliance/readiness subpages
│   └── types/              # TypeScript interfaces
├── index.html              # Fonts, SEO/Open Graph meta tags, and BeautySalon JSON-LD
└── wrangler.jsonc          # Cloudflare Workers static assets & SPA routing config
```

## Deployment & Pre-Launch Checklist

Building via `npm run build` outputs a static bundle to `dist/` (deployed to Cloudflare Workers with SPA fallback configured in `wrangler.jsonc`). Before pointing a production domain live:

1. **Legal Review:** Have a licensed Israeli attorney review `/accessibility`, `/privacy-policy`, and `/terms` (`TODO` banners are included in code).
2. **Physical Accessibility Details:** Fill the `[להשלמה]` building entrance/elevator/restroom fields in `src/pages/AccessibilityPage.tsx`.
3. **Production Domain:** Update the `<link rel="canonical">` and Open Graph URLs in `index.html`.
4. **Form & Phase 2 Integration:** Connect `src/components/sections/ContactSection.tsx` to a backend email/CRM webhook and connect `/health-declaration` only to a compliant, encrypted medical form system (never store health data in `localStorage`).
