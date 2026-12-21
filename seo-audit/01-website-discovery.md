# Phase 1 — Website & Codebase Discovery (`https://keralamaircon.com/`)

**Audit Date:** 2026-12-14 (verified live & local codebase)  
**Company:** Keralam Aircon India Private Limited  
**Domain:** `https://keralamaircon.com/`  
**Scope:** Read-only discovery of project structure, routes, metadata, sitemaps, assets, and mobile responsiveness.

---

## 1. Technology Stack & Hosting Architecture
- **Frontend Framework:** React 18.3.1 + Vite 6.4.6 (`type: "module"`)
- **Routing:** `react-router-dom` 7.1.1 (`BrowserRouter` on client, `StaticRouter` for SSG prerendering)
- **Styling:** Tailwind CSS 3.4.17 (`Inter` & `Plus Jakarta Sans` via Google Fonts)
- **Icons & Motion:** `lucide-react` 0.469.0, `framer-motion` 11.15.0
- **Forms & Backend:** `react-hook-form` 7.54.2, `@supabase/supabase-js` 2.49.1, Web3Forms (`axios` 1.7.9)
- **Build & Prerendering:** `vite build && vite build --ssr src/entry-server.jsx --outDir .ssr-tmp && node scripts/prerender.mjs`
- **Hosting:** BigRock cPanel (Apache), Domain & Email on GoDaddy (`sales@keralamaircon.com`)

---

## 2. Project Structure Overview
- `src/config/company.js` — Central brand, phone (`+91 88969 21318`), email (`sales@keralamaircon.com`), 3 offices (Aluva/Kochi, Lucknow HQ, New Delhi), social links.
- `src/data/` — `navigation.js`, `solutions.js` (9), `services.js` (10), `products.js` (12 categories, 15 products), `industries.js` (12), `projects.js` (8), `blog.js` (6), `keralaCities.js` (8).
- `src/components/` — `Header.jsx`, `Footer.jsx`, `SeoHead.jsx`, `FloatingWhatsApp.jsx`, `MobileStickyBar.jsx`, `ShortQuoteForm.jsx`, `GeneralContactForm.jsx`, `ProductEnquiryForm.jsx`, `InstallationEnquiryForm.jsx`, `IndustrialCleaningForm.jsx`.
- `src/pages/` — Modular page components across `Home/`, `About/`, `HVACSolutions/`, `Products/`, `Services/`, `Industries/`, `Projects/`, `Blog/`, `Locations/`, `Contact/`, `Legal/`, `NotFoundPage.jsx`.
- `scripts/prerender.mjs` — Generates 92 static HTML pages in `dist/` and updates `sitemap.xml`.
- `public/` — `assets/` (130 files), `.htaccess`, `robots.txt`, `sitemap.xml`, `favicon.png`, `apple-touch-icon.png`.

---

## 3. Public Routes Inventory (92 Prerendered Routes)
| Group | Route Pattern | Count |
|---|---|---|
| Core | `/`, `/about`, `/contact`, `/request-a-quote`, `/privacy-policy`, `/terms-and-conditions` | 6 |
| HVAC Solutions | `/hvac-solutions`, `/hvac-solutions/:slug` | 10 |
| Products | `/products`, `/product-category/:slug`, `/products/:slug` | 28 |
| Services | `/services`, `/services/:slug` | 11 |
| Industries | `/industries`, `/industries/:slug` | 13 |
| Projects | `/projects`, `/projects/:slug` | 9 |
| Blog | `/blog`, `/blog/:slug` | 7 |
| Kerala Locations | `/locations/:slug` (`kochi`, `thiruvananthapuram`, `kozhikode`, `thrissur`, `kottayam`, `kollam`, `palakkad`, `kannur`) | 8 |
| **Total** | | **92** |

---

## 4. Existing SEO Metadata, Sitemap & Robots.txt
- **Metadata (`SeoHead.jsx` + `prerender.mjs`):** Every prerendered page receives a unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph (`og:*`), Twitter tags, and JSON-LD (`Organization`, `BreadcrumbList`, plus `LocalBusiness`/`Service`/`Product`/`FAQPage` on applicable pages).
- **`public/robots.txt`:** Allows all (`Allow: /`), points to `Sitemap: https://keralamaircon.com/sitemap.xml` (200 OK, 71 bytes).
- **`public/sitemap.xml`:** Lists 92 URLs with `<lastmod>2026-12-14</lastmod>` (200 OK, 10,318 bytes).
- **Google Search Console Tag:** Present in `index.html` (`ha5UW2WYZAC6iaUfKxIBNyQ3sE0e243Cs3jUAZ8S7pk`).

---

## 5. Image & Asset Inventory (`public/assets/`)
- **Total Files:** 130 (`.webp`: 56, `.jpg`: 52, `.svg`: 11, `.jpeg`: 6, `.png`: 5)
- **Alt Attributes in JSX:** 0 missing `alt` attributes across all `.jsx` files.
- **Heavy Assets (>200 KB):** 7 files, led by 4 large `.png` files totaling **6,068.6 KB**:
  - `assets/projects/fresenius_kabi_overview.png` — 2,130.9 KB
  - `assets/hero/industrial-hvac-hero.png` — 1,471.0 KB
  - `assets/projects/radisson_resort_overview.png` — 1,272.0 KB
  - `assets/services/hvac_duct_round_before_after.png` — 1,194.7 KB
  - `assets/products/ogeneral-outdoor.jpg` — 380.8 KB
  - `assets/products/trane-chiller-plant.jpg` — 261.7 KB
  - `assets/projects/club_mahindra_2.jpg` — 210.4 KB

---

## 6. Mobile Responsiveness & Lead Elements Observed
- Responsive Tailwind grid layouts, mobile accordion menu in `Header.jsx`, and fixed bottom `MobileStickyBar.jsx` (`Call Now` + `WhatsApp`).
- `ShortQuoteForm.jsx` (4 fields) on service/solution/city pages; full multi-field forms on `/contact`, `/request-a-quote`, `/products/:slug`.
- `VITE_GA_MEASUREMENT_ID` is currently blank in `.env`, so GA4 conversion tracking is inactive.
