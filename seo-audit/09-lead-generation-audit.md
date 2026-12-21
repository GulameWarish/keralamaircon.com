# Phase 11 & 12 — Lead Generation, CRO, Search Console & Analytics Audit

## 1. Lead Capture Channels Verified
- **Mobile Sticky Bar (`MobileStickyBar.jsx`):** Pinned bottom Call Now (`tel:+918896921318`) and WhatsApp buttons on mobile screens (`<768px`).
- **Desktop Floating WhatsApp (`FloatingWhatsApp.jsx`):** Persistent WhatsApp CTA on tablet/desktop.
- **4-Field Short Quote Form (`ShortQuoteForm.jsx`):** Embedded on all Service, HVAC Solution, and Kerala City pages (`Name`, `Phone`, `City`, `Type of Building`).
- **Full Forms (`/request-a-quote/`, `/contact/`, `/products/:slug/`):** Validated via `react-hook-form`, duplicate-submission guarded, backed by Supabase PostgreSQL + Web3Forms (`sales@keralamaircon.com`).

## 2. Conversion Event Tracking (`src/utils/analytics.js`)
Wired GA4 events:
- `phone_click` (Mobile sticky bar, Footer, Contact page)
- `whatsapp_click` (Mobile sticky bar, Floating button, Footer, Contact page)
- `email_click` (Footer, Contact page)
- `generate_lead` (Form submissions)

## 3. Owner Action Items (Google Search Console & Analytics)
Because direct access to your Google Search Console and GA4 properties is outside this workspace:
1. Add your GA4 Measurement ID (`VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX`) in `.env` and rebuild when ready to activate live tracking.
2. In Google Search Console, submit `https://keralamaircon.com/sitemap.xml` and monitor Coverage, Core Web Vitals, and Search Performance.
3. Verify Google Business Profile for the Aluva, Kochi office and add IndiaMART / JustDial citations with matching NAP.
4. Provide true company figures (GSTIN, years of experience, authorised brand dealership status, founder bios/photos) if you want them published on About/Footer.
