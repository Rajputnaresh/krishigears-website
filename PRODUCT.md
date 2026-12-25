# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Indian agricultural machinery dealers, regional distributors, repair workshops, FPOs, Custom Hiring Centres (CHCs), and EPC/solar contractors procuring machines or spare parts in wholesale/mixed-carton quantities.
- **Secondary:** Individual farmers researching specifications or looking up generic spare part codes before being routed to `farmingtools.in` for single-piece retail ordering.

## Product Purpose

`krishigears.com` is the B2B catalogue, dealer onboarding, technical guide, and quote-only spare parts procurement portal for **KRISHIGEARS INDIA PRIVATE LIMITED** (GSTIN `08AANCK2216L1ZA`, CIN `U46539RJ2026PTC117758`, Jaipur registered office). Success means accurate model/fitment identification, zero wrong-part dispatches, and clean WhatsApp/RFQ lead handoff into `erp.krishigears.in`.

## Positioning

- **Brand-first machinery:** exited Balwaan and Neptune *new machine* dropshipping (`Decision Register.md`, `2026-11-20`); prioritizes verified KrishiGears and approved supplier lines (including rear-rotary power weeders, portable chain trenchers, deep earthing bore rigs, commercial food dehydrators, and crop reapers).
- **Generic engine-code spare parts (`Decision Register.md`, `2026-12-26`):** sells universal/aftermarket spares strictly under generic engine-code compatibility (`186F`, `170F`, `GX35`, `52cc`, `63cc`, `58cc`, `HTP30`, `28mm 9T`), with public SEO-indexable `L0001–L1746` codes and zero paywall on part numbers.

## Operating Context

- Zero held stock; machines and spare parts are procured per confirmed order with supplier verification, GST billing, and written dispatch/freight confirmation.
- Dealers and mechanics frequently access the site outdoors on mid-range Android devices over variable 3G/4G connections in English, Hindi, or Marathi.
- Primary quote handoff happens via WhatsApp (`+91 60060 78815`) and pre-filled RFQ lists; live pincode ETA/ODA checks call `https://erp.krishigears.in/api/public/pincode/<pin>`.

## Capabilities and Constraints

- **Channel split:** `krishigears.com` = B2B quote-only (no dealer/landed cost or retail checkout on spares); `farmingtools.in` = B2C GST-inclusive retail storefront; `erp.krishigears.in` = single production WebERP.
- **Supplier anonymity:** Upstream corporate supplier names never appear in public UI/markup (`SUP-01..SUP-999` internally).
- **Truthful identity:** Never mislabel generic/aftermarket spares as third-party OEM; never publish fake stock, fake transit days, or unverified/watermarked part photos.
- **Legacy search equity:** Retired rival URLs remain live as honest discontinued/alternative comparison resources rather than blanket redirects.

## Brand Commitments

- Legal entity: **KRISHIGEARS INDIA PRIVATE LIMITED**
- Public brands: **KrishiGears** (B2B) and **FarmingTools.in** (B2C)
- Languages: English, Hindi (`हिं`), Marathi (`मर`)
- Voice: Direct, factual, field-practical, transparent about fitment verification and procurement terms.

## Evidence on Hand

- `frontend/public/data/generic-spares-b2b.json`: `1,746` indexed spare-part SKUs (`L0001–L1746`), `1,447` clean WebP photos in `frontend/public/images/spares/`.
- Live read-only ERP endpoints: `https://erp.krishigears.in/api/public/spares/diagrams` (`20` models, `136` callout positions, `32` verified `L-SKU` links), `/api/public/spares/qr`, and `/api/public/pincode/<6-digit>`.
- Exploded technical SVG schematics: top 6 flagship models (`KG-186-BR`, `KG-7500`, `KG-BC520`, `KG-EA63`, `KG-CS62`, `KG-PSK30`) in `frontend/src/components/AssemblySchematicSvg.jsx`.
- **Absences not to fabricate:** `299` SKUs still lack clean public photos (show `"WA"` fallback); `KG-TR15D` & `KG-FD16` spare kit supplier cost sheets are pending; remaining `14` assembly diagrams await line-art SVGs.

## Product Principles

1. **Fitment honesty before speed:** Require nameplate/dimension confirmation when any photo or cross-reference is uncertain.
2. **No paywalled part numbers:** Keep generic/KrishiGears `L-SKU` codes public and crawlable while protecting `dealerRate`/`landedCost`.
3. **One task per screen:** Mobile-first outdoor legibility, `44px` hit targets, persisted RFQ baskets, and graceful WhatsApp fallbacks when networks fail.
4. **Separate B2B and B2C cleanly:** Quote-only wholesale procurement here; single-piece indicative retail pricing linked to `farmingtools.in`.

## Accessibility & Inclusion

- Default Sunlight high-contrast light mode for outdoor glare, with working Dark mode toggle.
- Devanagari typography (`Mukta`) across headings and body for Hindi/Marathi readability.
- Keyboard-accessible dropdowns, BOM tables, focus-trapped lightbox preview, `aria-live` result/ETA updates, WCAG AA contrast (`≥4.5:1`), and `12px` minimum font floor.
