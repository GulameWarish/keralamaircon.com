# Phase 2 — Complete Technical SEO Audit (`https://keralamaircon.com/`)

**Audit Date:** 2026-12-14  
**Methodology:** Live HTTP header/redirect inspection (`urllib` without auto-redirect), full `dist/` HTML static analysis across all 92 prerendered pages, and codebase/asset inspection.  
*(Note: No Lighthouse or Core Web Vitals scores are fabricated; only directly observed metrics are reported.)*

---

## 1. Live HTTP Status & Redirect Audit
| Test URL | Observed HTTP Status | Location Header / Finding |
|---|---|---|
| `http://keralamaircon.com/` | `301` | `https://keralamaircon.com/` ✅ |
| `https://www.keralamaircon.com/` | `301` | `https://keralamaircon.com/` ✅ |
| `https://keralamaircon.com/` | `200` | `97,045` bytes, prerendered HTML with `<h1>` ✅ |
| `https://keralamaircon.com/services/robotic-duct-cleaning` | `301` | `https://keralamaircon.com/services/robotic-duct-cleaning/` ⚠️ |
| `https://keralamaircon.com/locations/kochi` | `301` | `https://keralamaircon.com/locations/kochi/` ⚠️ |
| `https://keralamaircon.com/robots.txt` | `200` | `71` bytes ✅ |
| `https://keralamaircon.com/sitemap.xml` | `200` | `10,318` bytes ✅ |
| `https://keralamaircon.com/this-page-does-not-exist-404` | `200` | Serves `index.html` (`97,045` bytes) ❌ **Soft 404** |

---

## 2. Critical Technical Issues Identified

### Issue 1 (High): Trailing-Slash Canonical & Sitemap Mismatch
- **Observation:** Apache (`mod_dir`) redirects `/services/robotic-duct-cleaning` → `/services/robotic-duct-cleaning/` (`HTTP 301`) because prerendered pages live in subdirectories (`dist/services/robotic-duct-cleaning/index.html`).
- **Conflict:** Both `<link rel="canonical">` and `sitemap.xml` use non-trailing-slash URLs (`https://keralamaircon.com/services/robotic-duct-cleaning`).
- **SEO Impact:** Every subpage's canonical and sitemap URL points to a `301` redirect instead of the `200 OK` destination, diluting crawl budget and sending mixed canonical signals.
- **Fix:** Align canonical URLs and `sitemap.xml` to include trailing slashes on subpages (or rewrite cleanly without `mod_dir` trailing-slash redirect).

### Issue 2 (High): Soft 404 on Unknown URLs
- **Observation:** Requesting a non-existent URL returns `HTTP 200` with the homepage HTML (`97,045` bytes) due to `.htaccess` `RewriteRule . /index.html [L]`.
- **SEO Impact:** Search engines treat invalid/old URLs as Soft 404s instead of dropping them cleanly.
- **Fix:** Prerender `dist/404.html` with `<meta name="robots" content="noindex, follow">` and configure `ErrorDocument 404 /404.html` + stop rewriting missing paths to `/index.html` with status 200 (or handle cleanly via Apache 404 status).

### Issue 3 (Medium): Incomplete Schema Types & Missing LocalBusiness on Core Pages
- **Observation:** `dist/` pages include `Organization` + `BreadcrumbList` + `Service`/`Product`/`FAQPage`, but lack `WebSite`, `WebPage`, and `LocalBusiness` on the Homepage, About, and Contact pages.
- **SEO Impact:** Reduced local business entity signals for Kerala searches.

### Issue 4 (Medium): Heavy Uncompressed PNGs (Image Payload)
- **Observation:** 4 PNG files total **~6.07 MB** (`fresenius_kabi_overview.png` 2.13 MB, `industrial-hvac-hero.png` 1.47 MB, `radisson_resort_overview.png` 1.27 MB, `hvac_duct_round_before_after.png` 1.19 MB).
- **SEO Impact:** Slower mobile LCP and higher bandwidth usage on 4G connections.

### Issue 5 (Medium): Inactive GA4 Analytics & Missing Kerala Title Signals
- **Observation:** `VITE_GA_MEASUREMENT_ID` is empty in `.env`. Many subpage `<title>` tags (e.g., `/about`, `/hvac-solutions`, `/services/*`) do not include `Kerala` or primary commercial HVAC modifiers.
- **Observation:** No dedicated pages exist for `HVAC System Design & Consultation` or `Industrial HVAC Solutions`, and `HomePage.jsx` has an unused `Sparkles` import.

### Issue 6 (Low): Static Asset Caching Headers
- **Observation:** `public/.htaccess` handles HTTPS/www redirects and SPA routing, but does not set `Cache-Control` / `Expires` headers for `/assets/*` (hashed JS/CSS/WebP/JPG).

---

## 3. Static HTML Checks Across All 92 Prerendered Pages
- **Prerendered HTML files:** `92` ✅
- **Duplicate `<title>` tags:** `0` ✅
- **Duplicate `<meta name="description">`:** `0` ✅
- **Missing `<link rel="canonical">`:** `0` ✅
- **Missing `<h1>`:** `0` ✅
- **Multiple `<h1>`:** `0` ✅
- **Missing JSON-LD:** `0` ✅
- **Missing `alt` attributes in `.jsx`:** `0` ✅
