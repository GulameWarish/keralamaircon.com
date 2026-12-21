# Phase 7 & 8 — Local SEO & Structured Data Plan

## 1. NAP Consistency (`src/config/company.js`)
- **Company Name:** Keralam Aircon India Private Limited
- **Phone / WhatsApp:** `+91 88969 21318`
- **Email:** `sales@keralamaircon.com`
- **Kerala Office:** 16/557A, Konathedath Road, PO, Kunnumpuram, Desom, Aluva, Kochi, Kerala 683102
- **Registered Office (HQ):** 92, 200, 5, Gautam Buddha Marg, Nazirabad, Naka Hindola, Lucknow, Uttar Pradesh 226001
- **Delhi Regional Office:** 14A, Uttam Vihar, Block F, Mahavir Enclave Part 3, Bindapur, New Delhi, Delhi - 110059, India

## 2. Kerala Location Landing Pages (`/locations/:slug/`)
Unique, non-duplicate pages created for:
- Kochi (`/locations/kochi/`)
- Thiruvananthapuram (`/locations/thiruvananthapuram/`)
- Kozhikode (`/locations/kozhikode/`)
- Thrissur (`/locations/thrissur/`)
- Kottayam (`/locations/kottayam/`)
- Kollam (`/locations/kollam/`)
- Palakkad (`/locations/palakkad/`)
- Kannur (`/locations/kannur/`)

## 3. JSON-LD Structured Data (`SeoHead.jsx`)
- **All Pages:** `WebSite`, `WebPage`, `Organization`, `BreadcrumbList` (where applicable)
- **Home, About, Contact, Kerala City Pages:** `LocalBusiness` with Kerala address, phone, email, and `areaServed`
- **Service & HVAC Solution Pages:** `Service` + `FAQPage`
- **Product Detail Pages:** `Product`
