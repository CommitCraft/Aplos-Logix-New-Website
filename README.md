# Aplos Logix — Industrial Quality & IIoT Platform Website

Production multi-page React website for **Aplos Logix Pvt. Ltd.**, built with React 19, Vite 7, Tailwind CSS v4, React Router v7, and Lucide icons.

## Pages & Routes

- `/` — Home (Magic Cyan Hero Slider, Unified Stats, Wire-Pulling Customer Conveyor, Shop-Floor Modules, OEE Telemetry, Security & Testimonials)
- `/about` — Company Mission, Vision 2030, Core Principles & Architecture
- `/solutions` — IIoT, MES, OEE (`#oee`), EMS (`#ems`), QMS (`#qms`), ANDON (`#andon`), CMMS (`#maintenance`), Automatic Label Printing (`#label-printing`) & Live Production Dashboard Showcase
- `/digiqa` — DigiQA Digital Quality & Serial Traceability Suite
- `/test-rig` — SARAL Test Panel Hardware Showcase & Interactive IIoT Smart Test Rig Simulator
- `/industries` — White Goods, EV Battery, Automotive & Discrete Manufacturing Verticals
- `/technology` — Edge Computing, PLC Protocols & On-Premise / Hybrid Deployment Architecture
- `/case-studies` — Customer Case Studies & Verified Shop-Floor Outcomes
- `/contact` — Enquiry Form, Direct Engineering Desk & WhatsApp Quick-Connect

## Key Frontend Components

- `HeroMagicSlider.jsx` — 4-slide Cyan Magic Hero Slider with hardware/dashboard previews
- `CustomerShowcase.jsx` — GPU-accelerated industrial steel wire-pulling conveyor with drive motor & pulleys
- `TestAutomationSection.jsx` & `TestRigSimulatorBench.jsx` — Isolated viewport-aware IIoT test rig waveform simulator, 8-test specs matrix, and interactive inspection modal
- `SEO.jsx` & `seoConfig.js` — Dynamic `<head>` meta tags, Open Graph, and JSON-LD `@graph` structured data

## Local Development

```bash
npm ci
npm run dev
```

## Production Build

```bash
npm run build
```

Compiled static assets are written to `dist/`. Non-home routes are code-split via `React.lazy()`.

## Contact Form Integration

`Contact.jsx` posts form payloads to `import.meta.env.VITE_CONTACT_API_URL || "/api/contact/send"` (backed by `server/`) with fallback support for `/api/contact.php`, plus a direct WhatsApp Engineering quick-connect option.
# Aplos-Logix-New-Website
