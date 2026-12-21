# Phase 5 & 6 — On-Page & Service Page SEO Plan

## 1. Implemented On-Page Optimizations
- **Unique Titles & Meta Descriptions:** Every route renders a unique `<title>` and `<meta name="description">` in static prerendered HTML.
- **Kerala-Focused Titles:** Updated `/`, `/about/`, `/hvac-solutions/`, `/services/`, `/contact/`, and `/locations/:slug/` titles to include `Kerala` and primary commercial HVAC intent.
- **Single Primary `<h1>` & Heading Hierarchy:** Verified `0` missing `<h1>` and `0` multiple `<h1>` across all prerendered pages.
- **Alt Text & Descriptive URLs:** Verified `0` missing `alt` attributes; clean lowercase hyphenated slugs across all solutions, services, products, industries, projects, blog posts, and Kerala city pages.
- **Added Dedicated High-Intent Solution Pages:**
  - `/hvac-solutions/hvac-design-consultation/` — Targets *HVAC System Design* & *HVAC Consultation Kerala*.
  - `/hvac-solutions/industrial-hvac-solutions/` — Targets *Industrial HVAC Solutions Kerala*.

## 2. Service Page Structure Checklist (Applied Across All Service & Solution Pages)
- Clear service introduction & overview
- Customer problems addressed
- Step-by-step execution methodology / technical features
- Benefits & applications/industries served
- Relevant service photographs (with lazy loading)
- FAQs (with `FAQPage` JSON-LD schema)
- Related services / solutions internal links
- 4-field Quick Quote CTA (`ShortQuoteForm.jsx`)
