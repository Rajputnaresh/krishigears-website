export interface ComparisonRow {
  criterion: string;
  legacyOrAlternative: string;
  krishigears: string;
}

export interface ComparisonRec {
  title: string;
  spec: string;
  priceRef: string;
  b2bHref: string;
  retailHref: string;
  tag: string;
}

export interface ComparisonPageData {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  keywords: string[];
  answerCapsule: string;
  disclaimer: string;
  rows: ComparisonRow[];
  recommendations: ComparisonRec[];
  relatedGuideHref: string;
  relatedGuideLabel: string;
  faqs: { q: string; a: string }[];
}

export const COMPARISON_PAGES: ComparisonPageData[] = [
  {
    slug: "balwaan-power-weeder-alternative",
    title: "Best Alternative to Balwaan Power Weeders in India (2026 Guide)",
    metaTitle: "Balwaan Power Weeder Alternative 2026",
    metaDescription:
      "Compare KrishiGears KG-7500 (7.5 HP) & KG-186-BR (10 HP rear-rotary) vs legacy Balwaan BP-650/700/850 class power weeders, GST billing & 170F/186F spares.",
    eyebrow: "Alternative & Spares Guide · Power Weeders",
    keywords: [
      "balwaan power weeder alternative",
      "balwaan bp 700 alternative krishigears",
      "balwaan vs krishigears power weeder",
      "7.5 hp petrol power weeder india",
      "170f 186f power weeder spare parts",
    ],
    answerCapsule:
      "For farmers and dealers replacing or upgrading beyond legacy Balwaan BP-650 / BP-700 / BP-850 class power weeders, KrishiGears supplies active, GST-billed alternatives: KG-7500 (7.5 HP 170F petrol, ₹32,000 retail benchmark) for inter-row vegetable and orchard work, and KG-186-BR (10 HP diesel rear-rotary PTO, ₹74,900) for hard black cotton soil and sugarcane ratoon.",
    disclaimer:
      "Independent technical comparison and spare-parts transition guide. KrishiGears India Private Limited is not affiliated with Balwaan and does not sell discontinued Balwaan units. Compare exact engine specs, nameplate ratings, and shaft measurements before ordering.",
    rows: [
      { criterion: "Availability & Support", legacyOrAlternative: "Discontinued on KrishiGears / FarmingTools.in", krishigears: "Active confirmed-order dispatch supply with live WhatsApp video onboarding" },
      { criterion: "Petrol Inter-Row Class (170F)", legacyOrAlternative: "Standard 7 HP class front-tine weeder", krishigears: "KrishiGears KG-7500 (7.5 HP / 212cc 170F OHV, gear drive)" },
      { criterion: "Heavy Black Soil / Sugarcane", legacyOrAlternative: "Front-tine models can bounce on hard clay", krishigears: "KrishiGears KG-186-BR (10 HP diesel rear-rotary PTO)" },
      { criterion: "Spare Parts Continuity", legacyOrAlternative: "Verify hex shaft (23/24/26/32mm) & bolt pitch", krishigears: "Dimension-verified 168F / 170F / 173F / 186F spares desk" },
      { criterion: "Billing & Compliance", legacyOrAlternative: "Varies by third-party reseller", krishigears: "Official 5% GST invoice (HSN 8432) from KRISHIGEARS INDIA PVT LTD" },
    ],
    recommendations: [
      {
        title: "KrishiGears KG-186-BR Back-Rotary Diesel (10 HP)",
        spec: "460cc diesel · Rear PTO rotor box · Sugarcane & black cotton soil",
        priceRef: "₹74,900 retail benchmark",
        b2bHref: "/products/kg-186-backrotary",
        retailHref: "https://farmingtools.in/products/krishigears-kg-186-back-rotary-diesel-weeder",
        tag: "Flagship Rear-Rotary",
      },
      {
        title: "KrishiGears KG-7500 Petrol Power Weeder (7.5 HP)",
        spec: "170F 212cc OHV petrol · Direct gear drive · Vegetable & orchard rows",
        priceRef: "₹32,000 retail benchmark",
        b2bHref: "/products/category/power-weeders",
        retailHref: "https://farmingtools.in/products/krishigears-kg-7500-7hp-petrol-power-weeder",
        tag: "Best Value 7.5 HP",
      },
    ],
    relatedGuideHref: "/blog/back-rotary-power-weeder-price-india-2026-rear-tine-buying-guide",
    relatedGuideLabel: "Read 2026 Back-Rotary Power Weeder Price Guide",
    faqs: [
      {
        q: "Can KrishiGears supply spare parts for an existing Balwaan BP-700 or BP-650 power weeder?",
        a: "Many 168F/170F and 173F/186F weeders share common wear components, though batches vary. Share your engine model plate and tape/vernier shaft measurements (hex size and bolt spacing) via our Fitment Guide before ordering so our desk checks exact compatibility.",
      },
      {
        q: "Should I pick a 7.5 HP petrol weeder or a 10 HP rear-rotary diesel weeder?",
        a: "Pick KG-7500 (7.5 HP petrol) for 1–4 acres of soft/loam vegetable, cotton, or orchard rows where lighter handling matters. Pick KG-186-BR (10 HP diesel rear-rotary) for heavy black cotton soil, sugarcane ratoon, and commercial custom hiring.",
      },
    ],
  },
  {
    slug: "neptune-power-sprayer-alternative",
    title: "Best Alternative to Neptune Power & HTP Sprayers in India (2026)",
    metaTitle: "Neptune Power Sprayer Alternative 2026",
    metaDescription:
      "Compare active KrishiGears-backed power sprayers, battery knapsack sprayers & HTP pumps vs discontinued Neptune models, plus hose and pump spares support.",
    eyebrow: "Alternative & Spares Guide · Sprayers & HTP",
    keywords: [
      "neptune power sprayer alternative",
      "neptune htp sprayer alternative india",
      "neptune sprayer spare parts fitment",
      "battery knapsack sprayer india 2026",
    ],
    answerCapsule:
      "Legacy Neptune sprayers are discontinued at KrishiGears and FarmingTools.in. Buyers seeking active, GST-billed alternatives across knapsack, battery, HTP piston pump, and boom sprayers can source verified X1 Power, RBD, and Really Agritech units through KrishiGears with official invoicing, live WhatsApp guidance, and hose/nozzle/pump spares coordination.",
    disclaimer:
      "Independent transition and spares guide. KrishiGears India Private Limited is not affiliated with Neptune and does not sell discontinued Neptune machines. Third-party partner models are labelled truthfully under their real manufacturer brand.",
    rows: [
      { criterion: "Availability at KrishiGears", legacyOrAlternative: "Discontinued on both sites", krishigears: "Active confirmed-order dispatch supply across knapsack, battery, HTP & boom" },
      { criterion: "Pump Class Comparison", legacyOrAlternative: "22mm / 30mm piston & 12V battery class", krishigears: "Verified 22/30 HTP piston pumps, dual-motor battery & 4-stroke portable" },
      { criterion: "Hoses & Spare Parts", legacyOrAlternative: "Requires thread/bore match", krishigears: "8.5mm 5-layer high-pressure hoses, brass guns, nozzles & valve kits" },
      { criterion: "Support & Invoicing", legacyOrAlternative: "Depends on marketplace seller", krishigears: "GST invoice + live WhatsApp video help (+91 60060 78815)" },
    ],
    recommendations: [
      {
        title: "Active Power & Battery Sprayers (Via KrishiGears)",
        spec: "18L–20L battery, 4-stroke knapsack & portable crop sprayers",
        priceRef: "Live retail pricing on FarmingTools.in",
        b2bHref: "/bulk-order",
        retailHref: "https://farmingtools.in/collections/sprayers",
        tag: "Verified Supply",
      },
      {
        title: "HTP Piston Pumps & Long-Reach Spray Hoses",
        spec: "HTP-22 / HTP-30 pumps, boom sprayers & 5-layer spray hoses",
        priceRef: "Wholesale & retail quotes",
        b2bHref: "/products",
        retailHref: "https://farmingtools.in/collections/htp-sprayers",
        tag: "Orchard & Commercial",
      },
    ],
    relatedGuideHref: "/spare-parts/168f-170f-gx35-fitment-guide",
    relatedGuideLabel: "Open Spare Parts Fitment & Thread Guide",
    faqs: [
      {
        q: "Are replacement hoses and spray guns from FarmingTools.in usable on older sprayers?",
        a: "Most standard 8.5mm high-pressure hoses and M14/M18 fittings can be matched once you confirm thread diameter and pump outlet type. Send a photo and caliper measurement to +91 60060 78815 before dispatch.",
      },
      {
        q: "Do I get genuine manufacturer labelling on sprayer alternatives?",
        a: "Yes. Every verified partner-brand sprayer is sold under its authentic manufacturer name (X1 Power, RBD, Really Agritech, or Mecstroke) and backed by KrishiGears billing and after-sales coordination.",
      },
    ],
  },
  {
    slug: "balwaan-earth-auger-alternative",
    title: "Best Alternative to Balwaan Earth Augers & Post Hole Diggers (2026)",
    metaTitle: "Balwaan Earth Auger Alternative 2026",
    metaDescription:
      "Compare KrishiGears KG-EEA700 (20-ft vertical earthing rig) & 52cc–72cc hand/trolley earth augers vs legacy Balwaan BE-52 / BE-63 post hole diggers.",
    eyebrow: "Alternative & Spares Guide · Earth Augers",
    keywords: [
      "balwaan earth auger alternative",
      "balwaan be 63 alternative",
      "solar earthing auger rig 20 ft india",
      "earth auger machine price india 2026",
    ],
    answerCapsule:
      "For solar EPC, fencing, and plantation contractors replacing legacy Balwaan BE-52 / BE-63 class earth augers, KrishiGears recommends the KG-EEA700 7.5 HP 20-ft vertical guided earthing rig (₹48,500 benchmark) for deep plumb boreholes, alongside active 52cc–72cc handheld/trolley earth augers and double-spiral auger bits on FarmingTools.in.",
    disclaimer:
      "Independent alternative guide. KrishiGears India Private Limited is not affiliated with Balwaan and does not misrepresent partner-brand models as KrishiGears stock.",
    rows: [
      { criterion: "Deep Earthing (10–20 Ft)", legacyOrAlternative: "Handheld augers lose plumb beyond ~5–6 ft", krishigears: "KG-EEA700 7.5 HP twin-column guide rail rig with 5-ft modular rods" },
      { criterion: "Standard Fencing & Plantation", legacyOrAlternative: "52cc / 63cc 2-stroke class", krishigears: "Active 52cc, 63cc, 70cc & 72cc trolley augers (X1 Power / RBD / Mecstroke)" },
      { criterion: "Bits & Extensions", legacyOrAlternative: "Verify 20mm pin shaft fit", krishigears: "Double-spiral auger bits (incl. SM-BIT150) & modular rod sets" },
      { criterion: "Order & Tax Billing", legacyOrAlternative: "Legacy line discontinued here", krishigears: "GST invoice, transit insurance & WhatsApp commissioning support" },
    ],
    recommendations: [
      {
        title: "KrishiGears KG-EEA700 7.5 HP Deep Earthing Rig",
        spec: "20-ft vertical depth · 212cc OHV petrol · 6-ft upright guide column",
        priceRef: "₹48,500 retail benchmark",
        b2bHref: "/products/kg-eea700-earthing-auger",
        retailHref: "https://farmingtools.in/products/krishigears-kg-eea700-deep-earthing-auger",
        tag: "Flagship Solar Rig",
      },
      {
        title: "Active Earth Augers & Double-Spiral Bits",
        spec: "52cc–72cc handheld, trolley augers & 150mm replacement bits",
        priceRef: "From ₹1,610 (bits) · ₹7,840 (augers)",
        b2bHref: "/products/category/earth-augers",
        retailHref: "https://farmingtools.in/collections/earth-augers",
        tag: "Fencing & Plantation",
      },
    ],
    relatedGuideHref: "/blog/solar-earthing-bore-auger-machine-20ft-deep-hole-guide",
    relatedGuideLabel: "Read 20-Ft Solar Earthing Bore Rig Guide",
    faqs: [
      {
        q: "Can a handheld 63cc earth auger drill a 20-foot earthing pit?",
        a: "No—handheld 2-stroke augers struggle with vertical alignment and torque beyond roughly 5–6 feet. Use a guided upright rig like the KrishiGears KG-EEA700 for plumb 10–20 ft solar and substation earthing bores.",
      },
    ],
  },
  {
    slug: "balwaan-brush-cutter-alternative",
    title: "Best Alternative to Balwaan Brush Cutters in India (2026)",
    metaTitle: "Balwaan Brush Cutter Alternative 2026",
    metaDescription:
      "Compare active 4-stroke GX35/GX50 & 2-stroke 43cc/52cc brush cutters + 28mm 9-spline blades/heads vs legacy Balwaan BX-35 / BC-520 models.",
    eyebrow: "Alternative & Spares Guide · Brush Cutters",
    keywords: [
      "balwaan brush cutter alternative",
      "balwaan bx 35 alternative",
      "4 stroke brush cutter price india 2026",
      "28mm 9 spline brush cutter attachments",
    ],
    answerCapsule:
      "Legacy Balwaan BX-35 and BC-520 brush cutters are discontinued at KrishiGears. Buyers can source active 35.8cc/50cc 4-stroke (pure petrol) and 43cc/52cc 2-stroke brush cutters from approved OEM lines (X1 Power, RBD, Mecstroke) through KrishiGears with verified 28mm / 9-spline blade, trimmer head, and tiller-attachment compatibility.",
    disclaimer:
      "Independent technical comparison. KrishiGears India Private Limited is not affiliated with Balwaan. Partner-brand units are labelled transparently under their actual brand.",
    rows: [
      { criterion: "4-Stroke Paddy / Wheat Harvest", legacyOrAlternative: "Discontinued BX-35 class", krishigears: "Active X1-GX35LT / RBD 35cc–50cc 4-stroke sidepack & backpack" },
      { criterion: "2-Stroke Heavy Scrub Clearing", legacyOrAlternative: "Discontinued BC-520 class", krishigears: "Active BCH-430 / BCH-520 & 52cc 2-stroke units" },
      { criterion: "Shaft Standard", legacyOrAlternative: "Confirm shaft OD (26mm vs 28mm) & spline count", krishigears: "Common 28mm / 9-spline blades, 80T TCT & rotary tiller attachments" },
      { criterion: "GST & Support", legacyOrAlternative: "Legacy line discontinued here", krishigears: "18% GST invoice (HSN 8467) + live video assembly help" },
    ],
    recommendations: [
      {
        title: "4-Stroke & 2-Stroke Brush Cutters (Via KrishiGears)",
        spec: "35cc–50cc 4-stroke pure petrol & 43cc–52cc 2-stroke models",
        priceRef: "Live pricing on FarmingTools.in",
        b2bHref: "/products/category/brush-cutters",
        retailHref: "https://farmingtools.in/collections/brush-cutters",
        tag: "Crop & Grass Cutting",
      },
      {
        title: "28mm / 9-Spline Blades, Heads & Trimmer Line",
        spec: "3T/80T blades, square nylon line & rotary cultivator heads",
        priceRef: "Verified spares & attachments",
        b2bHref: "/spare-parts/168f-170f-gx35-fitment-guide",
        retailHref: "https://farmingtools.in/collections/spare-parts",
        tag: "Fitment-Checked Spares",
      },
    ],
    relatedGuideHref: "/blog/4-stroke-brush-cutter-machine-price-india-2026-buyers-guide",
    relatedGuideLabel: "Read 2026 4-Stroke Brush Cutter Buyers Guide",
    faqs: [
      {
        q: "Will 80T paddy blades and tap-n-go heads fit my existing brush cutter?",
        a: "Match the outer tube diameter (commonly 26mm or 28mm), inner spline count (7-spline vs 9-spline), and arbor bore (25.4mm for standard blades) before ordering.",
      },
    ],
  },
  {
    slug: "kisankraft-power-weeder-alternative",
    title: "KisanKraft Power Weeder vs KrishiGears — 2026 Spec & Value Comparison",
    metaTitle: "KisanKraft Power Weeder Alternative 2026",
    metaDescription:
      "Compare KrishiGears KG-7500 (7.5 HP petrol) & KG-186-BR (10 HP rear-rotary diesel) vs KisanKraft class inter-cultivators on gearbox, spares & GST pricing.",
    eyebrow: "Brand Comparison · Power Weeders",
    keywords: [
      "kisankraft power weeder alternative",
      "krishigears vs kisankraft",
      "kisankraft kk ic alternative india",
      "best value power weeder india 2026",
    ],
    answerCapsule:
      "Buyers comparing KisanKraft-class inter-cultivators against KrishiGears should evaluate drive type (all-gear vs belt), rotary placement (rear-rotary PTO vs front-tine), engine block standardization (170F petrol / 186F diesel), and GST-billed spares continuity. KrishiGears KG-7500 (₹32,000 benchmark) and KG-186-BR (₹74,900) deliver direct-dispatch commercial value with verified specs.",
    disclaimer:
      "Independent specification comparison for Indian farmers and dealers. KrishiGears India Private Limited is not affiliated with KisanKraft; confirm exact specs, prices, and warranty terms in writing before purchase.",
    rows: [
      { criterion: "Engine Standardization", legacyOrAlternative: "Proprietary model SKUs require dealer lookup", krishigears: "Standard 170F (212cc petrol) & 186F (diesel) engine families" },
      { criterion: "Black Cotton / Sugarcane", legacyOrAlternative: "Verify whether rear-rotary PTO is equipped", krishigears: "KG-186-BR dedicated rear-rotary diesel eliminates front-tine bounce" },
      { criterion: "Dealer MOQ & Direct Billing", legacyOrAlternative: "Traditional regional distributor tiers", krishigears: "Starter 2-unit dealer MOQ + direct B2C GST storefront (FarmingTools.in)" },
      { criterion: "After-Sales Commissioning", legacyOrAlternative: "Varies by local dealership", krishigears: "Direct WhatsApp video onboarding (+91 60060 78815) & spares desk" },
    ],
    recommendations: [
      {
        title: "KrishiGears KG-186-BR (10 HP Rear-Rotary Diesel)",
        spec: "460cc diesel · Rear PTO gearbox · Sugarcane & cotton",
        priceRef: "₹74,900 retail benchmark",
        b2bHref: "/products/kg-186-backrotary",
        retailHref: "https://farmingtools.in/products/krishigears-kg-186-back-rotary-diesel-weeder",
        tag: "Heavy Soil Leader",
      },
      {
        title: "KrishiGears KG-7500 (7.5 HP Petrol Gear-Drive)",
        spec: "170F 212cc OHV · Vegetable & orchard inter-cultivation",
        priceRef: "₹32,000 retail benchmark",
        b2bHref: "/products/category/power-weeders",
        retailHref: "https://farmingtools.in/products/krishigears-kg-7500-7hp-petrol-power-weeder",
        tag: "High-Value 7.5 HP",
      },
    ],
    relatedGuideHref: "/compare",
    relatedGuideLabel: "View Full KrishiGears Brand Comparison Matrix",
    faqs: [
      {
        q: "Can existing dealers stock KrishiGears alongside other brands?",
        a: "Yes. KrishiGears offers low-MOQ wholesale replenishment starting from 2-unit MOQs with GST tax invoices and proforma documentation.",
      },
    ],
  },
  {
    slug: "neptune-tiller-brush-cutter-alternative",
    title: "Neptune Power Tiller & Brush Cutter Alternatives in India (2026)",
    metaTitle: "Neptune Tiller & Brush Cutter Alternative",
    metaDescription:
      "Discontinued Neptune NWD-178F tiller & brush cutter alternatives: compare KrishiGears KG-186-BR, KG-7500 & active 168F/170F/186F/GX35 spares fitment.",
    eyebrow: "Alternative & Spares Guide · Tillers & Cutters",
    keywords: [
      "neptune power tiller alternative",
      "neptune nwd 178f alternative",
      "neptune brush cutter alternative",
      "neptune tiller spare parts india",
    ],
    answerCapsule:
      "Neptune power tillers and brush cutters are retired from KrishiGears and FarmingTools.in. Farmers upgrading from Neptune NWD-178F or BC-class models can transition directly to KrishiGears KG-186-BR (10 HP rear-rotary diesel) and KG-7500 (7.5 HP petrol), plus active 4-stroke/2-stroke brush cutters with dimension-checked spares support.",
    disclaimer:
      "Independent buyer transition guide. KrishiGears India Private Limited is not affiliated with Neptune and does not sell discontinued Neptune machines.",
    rows: [
      { criterion: "Diesel Tiller / Weeder Class", legacyOrAlternative: "Discontinued NWD-178F class", krishigears: "KrishiGears KG-186-BR (10 HP rear-rotary) & SUN SA-6000D diesel" },
      { criterion: "Petrol Inter-Cultivator", legacyOrAlternative: "Standard 7 HP belt/gear class", krishigears: "KrishiGears KG-7500 (7.5 HP 170F gear drive)" },
      { criterion: "Spare Parts Matching", legacyOrAlternative: "Verify 178F/186F/GX35 plate & shaft size", krishigears: "Fitment-first WhatsApp verification before dispatch" },
    ],
    recommendations: [
      {
        title: "KrishiGears KG-186-BR Back-Rotary Diesel (10 HP)",
        spec: "Heavy-duty rear PTO rotary for hard Indian soils",
        priceRef: "₹74,900 retail benchmark",
        b2bHref: "/products/kg-186-backrotary",
        retailHref: "https://farmingtools.in/products/krishigears-kg-186-back-rotary-diesel-weeder",
        tag: "Direct Upgrade",
      },
      {
        title: "168F / 170F / 178F / 186F / GX35 Spares Guide",
        spec: "Dimensional checks for tines, shafts, recoils & carburetors",
        priceRef: "Verified before dispatch",
        b2bHref: "/spare-parts/168f-170f-gx35-fitment-guide",
        retailHref: "https://farmingtools.in/pages/find-spare-parts",
        tag: "Spares Continuity",
      },
    ],
    relatedGuideHref: "/blog/back-rotary-vs-front-rotary-power-weeder-india-sugarcane-guide",
    relatedGuideLabel: "Back-Rotary vs Front-Rotary Technical Comparison",
    faqs: [
      {
        q: "Why did KrishiGears discontinue Neptune and Balwaan?",
        a: "To focus on direct quality accountability, transparent specifications, competitive GST-billed pricing, and dependable model-matched spare-parts coordination under KrishiGears.",
      },
    ],
  },
  {
    slug: "commercial-dehydrator-vs-solar-dryer",
    title: "Commercial Stainless Steel Food Dehydrator vs Solar Dryer (2026 ROI)",
    metaTitle: "Food Dehydrator vs Solar Dryer ROI 2026",
    metaDescription:
      "Compare KrishiGears KG-FD05 to KG-FD116 stainless steel electric dehydrators (₹15,000–₹2,60,000 MRP), solar hybrid & freeze dryer (₹3,50,000) vs open sun drying.",
    eyebrow: "Hero Equipment Comparison · Agro-Processing",
    keywords: [
      "food dehydrator vs solar dryer india",
      "commercial food dehydrator price india 2026",
      "stainless steel food dehydrator india",
      "turmeric chili onion flake drying machine",
    ],
    answerCapsule:
      "Solar and open-sun drying depend heavily on weather, humidity, and daytime hours, risking dust contamination and color loss during monsoon harvests. KrishiGears stainless steel electric food dehydrators (KG-FD05 5-tray at ₹15,000 MRP up to KG-FD116 116-tray at ₹2,60,000 MRP, plus KG-SD01/SD02 solar hybrids and KG-DFD06 freeze dryer at ₹3,50,000) deliver controlled indoor airflow 24×7 for consistent FSSAI-ready spice, fruit, and herbal dehydration.",
    disclaimer:
      "Process comparison for FPOs, spice processors, and farm-gate enterprises. Exact power draw, batch weight, and tray dimensions are confirmed per model quotation.",
    rows: [
      { criterion: "Weather & Monsoon Uptime", legacyOrAlternative: "Solar/open drying pauses in rain & night", krishigears: "24×7 indoor operation regardless of monsoon or winter fog" },
      { criterion: "Hygiene & Dust Control", legacyOrAlternative: "Open drying exposes produce to dust & pests", krishigears: "Enclosed SUS304 food-grade stainless steel chamber" },
      { criterion: "Temperature Control", legacyOrAlternative: "Fluctuates with ambient sunlight", krishigears: "Digital PID thermostat (30°C–90°C) preserving aroma & color" },
      { criterion: "Scalability", legacyOrAlternative: "Large land area required", krishigears: "Compact footprint: 5, 8, 10, 12, 16, 24, 48, 80 & 116 trays" },
    ],
    recommendations: [
      {
        title: "KrishiGears KG-FD05 to KG-FD16 Dehydrators",
        spec: "5, 8, 10 & 16-tray SUS304 digital PID models for pilot & SME drying",
        priceRef: "₹15,000 – ₹30,000 MRP",
        b2bHref: "/products/kg-fd16-dehydrator",
        retailHref: "https://farmingtools.in/collections/commercial-food-dehydrators",
        tag: "SME & Farm-Gate",
      },
      {
        title: "KrishiGears Heavy-Duty 12 / 24 / 48 / 80 / 116-Tray Line",
        spec: "Commercial FPO & spice factory continuous dehydration",
        priceRef: "₹45,000 – ₹2,60,000 MRP",
        b2bHref: "/bulk-order",
        retailHref: "https://farmingtools.in/products/krishigears-kg-fd16-commercial-food-dehydrator",
        tag: "FPO & Factory Scale",
      },
    ],
    relatedGuideHref: "/blog/food-dehydrator-machine-price-india-kg-fd05-to-kg-fd116-guide",
    relatedGuideLabel: "Read KG-FD05 to KG-FD116 Complete Price Guide",
    faqs: [
      {
        q: "Which crops work best in KrishiGears stainless steel food dehydrators?",
        a: "Turmeric, red chili, onion flakes, ginger, garlic, moringa leaves, mango/apple slices, mushrooms, and medicinal herbs benefit from steady low-humidity horizontal hot air.",
      },
    ],
  },
  {
    slug: "chain-trencher-vs-jcb-manual-digging",
    title: "Wheeled Chain Trencher (KG-TR15D) vs JCB & Manual Digging (2026)",
    metaTitle: "Chain Trencher vs JCB & Manual Digging",
    metaDescription:
      "Compare KrishiGears KG-TR15D 15 HP wheeled pneumatic-tire chain trencher (₹3,50,000) vs JCB excavator & manual labor for solar, OFC & drip mainlines.",
    eyebrow: "Hero Equipment Comparison · Trenching Contractors",
    keywords: [
      "chain trencher vs jcb india",
      "portable chain trencher price india 2026",
      "kg tr15d wheeled chain trencher",
      "solar cable ofc drip trenching machine",
    ],
    answerCapsule:
      "For narrow 150–300 mm solar DC/AC cable, OFC, and drip-irrigation mainlines, JCB buckets over-excavate soil (increasing backfill and restoration cost) while manual crews are slow in hard clay. The KrishiGears KG-TR15D 15 HP diesel wheeled chain trencher (pneumatic rubber tires, NOT crawler tracks; ₹3,50,000 benchmark) cuts neat trenches up to 100 m/hr (`150×900 mm` single chain · `300×500–600 mm` double chain).",
    disclaimer:
      "Contractor engineering comparison. Output speed depends on soil hardness, moisture, stones, and chain configuration; confirm spare kit contents on written quotation.",
    rows: [
      { criterion: "Trench Width Accuracy", legacyOrAlternative: "JCB buckets typically over-dig 300–600mm+ wide", krishigears: "Clean 150×900 mm (SC) or 300×500–600 mm (DC) trench" },
      { criterion: "Running Gear", legacyOrAlternative: "Heavy crawler tracks damage turf / hard to turn", krishigears: "Pneumatic rubber tires + 360° handle + hydraulic boom lift" },
      { criterion: "Excavation Rate", legacyOrAlternative: "Manual crews: slow, high labor cost in hard clay", krishigears: "Up to 100 m/hr (soil-dependent) with single operator" },
      { criterion: "Backfill & Restoration", legacyOrAlternative: "Large spoil piles require extra labor", krishigears: "Neat side spoil for rapid cable laying & quick backfill" },
    ],
    recommendations: [
      {
        title: "KrishiGears KG-TR15D 15 HP Wheeled Chain Trencher",
        spec: "455cc OHV diesel · 12V electric start · Pneumatic tyres · SC 120–200×800–1,000 mm / DC 250–300×500–600 mm",
        priceRef: "₹3,50,000 (SC) / ₹3,90,000 (DC) retail benchmark",
        b2bHref: "/products/kg-tr15d-trencher",
        retailHref: "https://farmingtools.in/products/krishigears-kg-tr15d-commercial-chain-trencher",
        tag: "Flagship Contractor Rig",
      },
      {
        title: "Mecstroke TR15D Portable Chain Trencher",
        spec: "Self-propelled wheeled diesel trencher on pneumatic tyres + 11 crate spares",
        priceRef: "₹3,74,360 (SC) / ₹3,91,510 (DC) retail benchmark",
        b2bHref: "/bulk-order",
        retailHref: "https://farmingtools.in/products/mecstroke-tr15d-portable-trencher",
        tag: "Alternative Config",
      },
    ],
    relatedGuideHref: "/blog/cable-trenching-machine-solar-epc-ofc-boq-is-1255-india",
    relatedGuideLabel: "Read Cable Trenching Machine & IS 1255 Solar EPC BOQ Guide",
    faqs: [
      {
        q: "Does the KG-TR15D run on rubber crawler tracks or tires?",
        a: "KG-TR15D runs on heavy-duty pneumatic rubber tires (NOT crawler tracks), making turning, repositioning, and transport across solar farms and orchards much easier.",
      },
    ],
  },
];
