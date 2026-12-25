---
name: KrishiGears
version: "2.0"
defaultTheme: sunlight
description: B2B agricultural machinery & generic engine-code spare parts portal — Sunlight / Emergent Editorial default with optional Dark Editorial mode.
colors:
  light:
    background: "#FFFFFF"
    surface: "#F8FAFC"
    surface-tinted: "#ECFDF5"
    surface-warn: "#FFFBEB"
    text-primary: "#0F172A"
    text-secondary: "#334155"
    text-muted: "#475569"
    accent: "#15803D"
    accent-hover: "#166534"
    accent-ink: "#FFFFFF"
    border: "#CBD5E1"
    divider: "#E2E8F0"
    warn-ink: "#92400E"
    warn-border: "#FDE68A"
  dark:
    background: "#0A0A0A"
    surface: "#0F1010"
    surface-elevated: "#18181B"
    text-primary: "#FFFFFF"
    text-secondary: "#D4D4D8"
    text-muted: "#A1A1AA"
    accent: "#84CC16"
    accent-hover: "#A3E635"
    accent-ink: "#09090B"
    cta-green: "#15803D"
    border: "#27272A"
typography:
  heading:
    fontFamily: "'Outfit', 'Mukta', sans-serif"
    fontWeight: 800
    letterSpacing: "-0.025em"
  body:
    fontFamily: "'Mukta', 'Outfit', sans-serif"
    fontWeight: 400
    lineHeight: 1.6
  mono:
    note: "Reserved for SKUs (L0001–L1746), GSTIN, CIN, engine codes, phone numbers, and figure callouts."
  numerals: "tabular-nums mandatory on all prices, SKUs, counts, dates, and specs."
  floor: "Minimum 12px (text-xs) across all visible UI text, badges, and micro-labels."
rounded:
  sm: 6px
  md: 12px
  lg: 16px
  xl: 20px
  pill: 9999px
spacing:
  container: "1400px"
  header-offset: "pt-[100px] md:pt-[116px]"
  scroll-margin: "scroll-mt-[116px] md:scroll-mt-[132px]"
  touch-target: "44px minimum"
---

## Overview

**KrishiGears (`krishigears.com`)** is the B2B wholesale, dealer, FPO, and contractor storefront for **KRISHIGEARS INDIA PRIVATE LIMITED** (`FarmingTools.in` handles single-piece B2C retail orders; `erp.krishigears.in` is the single production WebERP).

The site defaults to **Sunlight / Emergent Editorial Light Mode** (`html.sunlight`) for high outdoor legibility on mid-range Android devices in direct Indian sunlight. **Dark Editorial Mode** (`html.dark`) remains available via the header theme toggle (`kg_dark_mode` / `kg_sunlight_mode`).

## Colors & Contrast Rules

- **Primary action (Sunlight default):** `#15803D` (`bg-emerald-700`, hover `#166534`) with `#FFFFFF` text (`5.49:1`).
- **WhatsApp FAB / button fill:** `#25D366` requires dark `#052E16` ink (`≥8:1`), never white text (`1.93:1`).
- **Structural borders (Sunlight):** `#CBD5E1` cards/controls and `#E2E8F0` dividers — never harsh `#000000 !important` wireframes.
- **Solid-fill exemption:** `html.sunlight .text-white` explicitly exempts `.bg-emerald-600/700/800`, `.bg-zinc-700/600`, `.bg-whatsapp`, `[class*="bg-black/65"]`, and `!text-white` so pin numbers and CTAs never flip dark.
- **Browser surfaces:** `::selection`, `caret-color`, scrollbars, and `:focus-visible` rings are themed separately for `html.sunlight` (`#15803D` / `#F1F5F9` / `#94A3B8`) and `.dark` (`#84CC16` / `#0A0A0A` / `#27272A`).

## Typography

- **Headings:** `Outfit` (Devanagari fallback `Mukta`), bold/black, `text-wrap: balance`.
- **Body:** `Mukta` (Latin + Devanagari for EN/HI/MR legibility), measure capped at `52ch–68ch`, `text-wrap: pretty`.
- **Strict floor:** No visible UI text below `12px` (`text-xs`).

## Layout & Components

- Single consistent `max-w-[1400px]` spine across header, hero, directory, kits, maps, guides, and footer. Full-bleed section backgrounds never use negative margins inside a narrow container.
- Mobile docked action bar (`Call Desk` / `WhatsApp Quote`) reserves `pb-24 md:pb-0` on `<body>`; scroll-to-top FAB is desktop-only.
- Zero kickers/eyebrows above headings, zero decorative pulsing dots, zero Unicode emoji standing in for Lucide icons, zero nested bordered card frames.
- Minimum `44×44px` interactive hit targets across mobile chips, pins, dropdown options, search Clear buttons, and modal close controls.

## Sister Storefront Alignment

- `farmingtools.in` (`Bricolage Grotesque` + `Instrument Sans` + `Mukta`, pure Emergent Editorial `#F8FAFC`/`#0F172A`/`#15803D`) shares the same palette semantics, exploded schematic SVG geometry, and `erp.krishigears.in/api/public/spares/*` endpoints.

## Do's / Don'ts

- **Do** keep `krishigears.com` strictly quote-only for spare parts (`0` retail/dealer/cost prices leaked) and link single-piece retail pricing out to `farmingtools.in`.
- **Do** display honest `"WA"` fallbacks for unverified/watermarked part photos and explicit line-art status on schematic maps.
- **Don't** add `html.sunlight` rules that force `#000000 !important` onto structural borders or override white text on solid buttons/pins.
- **Don't** use gradient text, hard offset shadows, or `force-cache` on mutable catalog JSON.
