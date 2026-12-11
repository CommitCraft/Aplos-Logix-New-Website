# Kewintech (`kewintech.com`) — UI & Data Reference

Reference snapshot captured on **2026-12-10** from `https://kewintech.com/` for future reuse of selected UI patterns, layout ideas, and product/service data in **Aplos Logix**.

---

## 1. Company & Brand Profile

- **Company Name:** Kewintech Private Limited
- **Positioning:** Indian electrical automation & IoT infrastructure solutions manufacturer (*"Smart Infrastructure"* / *"Automation that works in the real world"*)
- **Experience:** 12+ years of field experience
- **Headquarters:** 11 Radha Swami Line, Dabra Chowk, Near Aadhar PG, Hisar, Haryana — 125001, India
- **Contact Details:**
  - **Phone / Sales & Support:** `+91 98122 75832` (also project/support lines `+91 98122 75817`, `+91 98122 75843`, `+91 98122 75813`, `+91 98122 75100`)
  - **WhatsApp Lead Number:** `https://wa.me/919812275832`
  - **Emails:** `info@kewintech.com`, `sales@kewintech.com`, `support@kewintech.com`
- **Credentials & Recognition:**
  - **MES Approved Make** (`/mes-approved-make/`)
  - **C&S Switchgear Authorized Channel Partner (North India)**
  - **International Export Milestone:** Products Exported to Nepal (`NP` badge)
- **Government / Institutional Customers Featured:**
  1. Indian Railways
  2. NTPC
  3. PHED (Public Health Engineering Department)
  4. Military Engineer Services (MES)
  5. ULB Haryana (Urban Local Bodies)
  6. UP Jal Board

---

## 2. Design System & UI Tokens (Observed from `kewintech.com` CSS)

### Color Palette
- **Primary Dark Ink (`--ink`):** `#07182b` (`--ink2`: `#0b233d`)
- **Primary Accent Orange (`--orange`):** `#f47b20` / `#ff9229` (`--orange2`: `#ff9e2c`)
- **Gradient CTA Button:** `linear-gradient(90deg, #ff9b2f, #ff7622)` with dark ink text `#07182b`
- **Soft Paper Background (`--paper`):** `#f4f7f9` (also `#eef2f5` on About, `#eef7fb` gradient on Buying Route, `#edf7ff` → `#f8fbff` on Customers)
- **Muted Body Text (`--muted`):** `#607286` (dark-mode muted `#afbdca` / `#c5d2dc`)
- **Borders (`--line`):** `#dfe6ec` (customer grid `#d4e4ef`)
- **Card Top-Border Accents (4px solid):**
  - Green: `#55b64b`
  - Cyan / Agri Highlight: `#28b9c8` (with soft radial/linear sky gradient `#f8fdff` → `#e9f7fc`)
  - Blue: `#2563eb`
  - Purple: `#7c5ce7`
  - Red: `#ef4444`
  - Gold: `#e6a20a`

### Typography & Layout Tokens
- **Body Font:** `Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif` (base `16px–18px`, line-height `1.65–1.85`)
- **Headings Font:** `Plus Jakarta Sans, sans-serif` (weights `600–800`, tight negative tracking `-0.035em` to `-0.055em`)
- **Hero H1 Size:** `clamp(48px, 6vw, 82px)`, `line-height: 1`
- **Section H2 Size:** `clamp(40px, 5vw, 65px)`, `line-height: 1.04`, key phrase emphasized in orange (`<strong>` / `<em>`)
- **Eyebrow Pattern:** Uppercase `12px`, `letter-spacing: 0.13em`, `font-weight: 800`, preceded by a `34px × 2px` orange horizontal rule (`::before`)
- **Shell Container:** `width: min(1200px, calc(100% - 48px))`
- **Border Radii:** `20px` (solution cards), `24px` (buy cards / enquiry form / platform media), `999px` (pill CTA buttons & export badge)

---

## 3. Homepage UI & Section Architecture

1. **Dual-Tier Header (`.kwh-site-header`)**
   - **Top Utility Bar (`.kwh-topbar`, `#07182b`):** Orange status dot + quick announcement on left, quick contact/support links on right.
   - **Main Navigation Bar (`.kwh-mainbar`):** Logo (`KEWINTECH` + `SMART INFRASTRUCTURE`), horizontal nav items with Products dropdown (split into *Online Products* vs *Offline Products*), and a pill-shaped dark/orange **WhatsApp us** CTA button.
2. **Hero Section (`.kwh-hero`)**
   - Full-bleed background photo with directional dark-navy gradient overlay (`linear-gradient(90deg, #061729 ...)` + subtle `48px` white grid lines at `0.14` opacity).
   - Eyebrow + High-impact H1 (*"Smart control for **water, power** & infrastructure."*) + Lead copy + Dual Pill CTAs (Primary orange `"Explore solutions →"`, Secondary outline `"Talk to an engineer"`).
   - **Bottom 3-Column Stats Strip (`.kwh-stats`):** Border-top divider + vertical column dividers (`12+` Years of field experience, `24×7` Remote visibility & alerts, `1 Login` Multiple critical assets).
3. **Audience Quick-Jump Strip (`.kwh-audience`)**
   - Centered white bar with `"BUILT FOR"` micro-label + horizontal sector links (`Agriculture`, `Government`, `Water Utilities`, `Industry`, `Homes`).
4. **Solutions Grid (`.kwh-section.kwh-soft#solutions`)**
   - 3-column card grid (`.kwh-card-row`).
   - Each card has: top `4px` colored border, `1:0.72` aspect-ratio top image, bold title, 2–3 line description, and bottom action link with orange `↗` arrow.
5. **3-Route Buying & Partnership Section (`.kwh-buy`)**
   - Header split left/right (headline left, short helper text right).
   - 3 distinct themed cards:
     1. **Buy Online** (cool sky gradient) — e-commerce ready products.
     2. **Buy Offline** (warm amber gradient) — project/quotation category flow.
     3. **Dealer / Distributor** (dark navy `#07182b` card) — opens a `<dialog>` modal (`#dealer-enquiry`) with Name, Mobile, Firm Name, Partnership Type, Address, and 15-char GSTIN fields.
6. **One-Login Platform Split Section (`.kwh-platform#platform`)**
   - Dark navy (`#07182b`) background, 2-column image + text split, 4 bullet points separated by subtle `1px solid rgba(255,255,255,0.13)` bottom borders (`Real-time visibility`, `Actionable alerts`, `Remote control`, `Useful reports`).
7. **4-Pillar Engineering Values Row (`.kwh-values`)**
   - 4 equal white bordered cards (`min-height: 260px`, `border-radius: 18px`): *Field-proven engineering*, *In-house development*, *Easy operation*, *Responsive support*.
8. **Government Customers & Export Showcase (`.kwh-customers`)**
   - Soft blue gradient band with centered heading + dark pill **International Reach** badge (`NP` | `Products Exported to Nepal`).
   - 6-column responsive logo grid (3 cols tablet, 2 cols mobile) with `166px` tall white rounded tiles (`18px` radius) and uppercase caption below each logo.
9. **About Split Section (`.kwh-about`)**
   - Asymmetric 35% / 65% column split (`Built in India. Built for impact.`) with overview paragraphs and `"Know our company →"` pill button.
10. **Native HTML `<details>` FAQ Accordion (`.kwh-faq`)**
    - Minimalist clean border-top rows for common pre-sales questions.
11. **Dark Orbital Contact & WhatsApp Callback Section (`.kwh-contact#contact`)**
    - Dark `#07182b` background with radial glow + two concentric decorative orbital circles (`600px` and `430px` in top-right).
    - Left column: Headline (`Tell us what you need to control or monitor.`), subtitle, and 3 direct contact blocks (`Call`, `Sales`, `Support`).
    - Right column: Glassmorphic form card (`rgba(255,255,255,0.08)`) with *"Request a callback — Takes less than 60 seconds"*, Name, Phone, Solution `<select>`, and orange gradient `"Send enquiry on WhatsApp →"` submit button (saves lead to CRM endpoint and opens pre-filled `wa.me` link).
12. **Category Directory Grid (`.kwh-category-directory#product-categories`)**
    - Compact link directory of all 15 product/solution categories with `→` arrows.
13. **Dark 4-Column Footer (`.kwh-site-footer`, `#030c16`)**
    - Brand + social circle icons (`Facebook`, `YouTube`, `WhatsApp`, `Google Maps`), *Solutions* links, *Company* links, *Head Office* address/phone/email, and bottom copyright bar.

---

## 4. Products, Solutions & Categories Data

### 12 Featured Solution Cards on Homepage
1. **Mobile Motor Starter** — GSM controller compatible with existing pump starters (Bilingual Hindi/English pitch: *"खेत की मोटर चलाएँ मोबाइल से—कभी भी, कहीं भी"*; models include *GSM ECO 4G*, *GSM PLUS 4G*, motor wire theft alerts).
2. **Water Supply SCADA** — Reservoirs, pumps, pressure, flow, and distribution network command dashboard.
3. **Group Monitoring** — Unified one-login control for water supply, street lights, and electricity.
4. **CCMS Street Lighting** — Centralized Control & Monitoring System for feeder scheduling, switching, energy insights, and fault alerts.
5. **Transformer Monitoring** — Continuous tracking of transformer health, electrical parameters, oil temp, load, voltage imbalance, and trip events.
6. **Clamp-On Flow Meter** — Ultrasonic non-invasive flow measurement (no pipe cutting) for audits and retrofits.
7. **LT Feeder Pillar Panels** — Weather-ready outdoor power distribution panels.
8. **Home Water Automation** — Tank-level automated pump operation + mobile app control (*Home Protector*, *Water Level Controllers*).
9. **Multi-Utility Monitoring** — Cloud dashboard for pumps, lighting, and transformers with alarms and reports.
10. **Automation Panels** — Custom industrial & process control panels around specific sequence, protection, and monitoring needs.
11. **Street Light Pole Junction Box** — IP65 polycarbonate enclosure for street-light poles, solar, and outdoor automation wiring.
12. **In-House R&D** — Integrated electronics, PCB, firmware, cloud software, and panel engineering.

### 15 Product Category Slugs (`kewintech.com/product-category/...`)
- `online/` (Online Products) & `online/mobile-starter/`
- `offline/` (Offline Products)
- `agriculture-solutions/`
- `ccms-street-lighting/` & `offline/street-light-control-panel/`
- `ultrasonic-flow-meters/`
- `government-solutions/`
- `home-pump-automation/`
- `industrial-automation/`
- `polycarbonate-junction-boxes/`
- `lt-control-panels/`
- `lt-feeder-panels/`
- `mobile-motor-starters/`
- `offline/electricity-monitoring-control/`
- `water-scada-automation/`

---

## 5. Patterns & Data Useful for Future Aplos Logix Updates

- **Header Topbar + WhatsApp Quick Action:** Useful if Aplos Logix wants a top status strip and direct WhatsApp engineering chat button alongside `"Book Demo"`.
- **3-Route Engagement Cards (`.kwh-buy`):** Can be adapted for Aplos Logix into *Book Live Demo*, *On-Site Factory Audit*, and *System Integrator / OEM Partner* (with modal enquiry form).
- **WhatsApp + CRM Dual Lead Bridge:** Form submits to API while also offering instant pre-filled WhatsApp dispatch for faster factory-floor lead response.
- **Orbital Dark Contact Section & Compact Category Directory:** High-contrast dark contact layout and quick-link service directory work well for B2B industrial buyers.
- **Sector / Solution Cards with Colored 4px Top Accents & `↗` Links:** Clean, scannable layout for hardware/software product lines (Test Rigs, SCADA/IIoT Panels, EMS Meters, DigiQA).
- **Clean `<details>` FAQ Block & Customer Grid with Milestone Pill:** Easy way to add expandable FAQs (matching `FAQPage` schema) and highlight key deployment milestones alongside client logos.
