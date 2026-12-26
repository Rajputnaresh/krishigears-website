export interface BrochureItem {
  slug: string;
  file: string;
  title: string;
  subtitle: string;
  models: string;
  hsnNote: string;
  sizeKb: number;
  waKeyword: string;
  categorySlugs: string[];
  enquirySlugs: string[];
}

export const VERIFIED_BROCHURES: BrochureItem[] = [
  {
    slug: "kg-tr15d-portable-chain-trencher",
    file: "/brochures/kg-tr15d-portable-chain-trencher.pdf",
    title: "Portable Chain Trencher — KG-TR15D",
    subtitle: "Walk-behind diesel chain trencher for solar, OFC, water & drip lines.",
    models: "KG-TR15D Single & Double Chain",
    hsnNote: "HSN 8430 · Confirm GST on quote",
    sizeKb: 1015,
    waKeyword: "TRENCHER",
    categorySlugs: ["commercial-contractor-fleet", "farm-machinery"],
    enquirySlugs: ["portable-trenchers"],
  },
  {
    slug: "food-dehydrators-range",
    file: "/brochures/food-dehydrators-range.pdf",
    title: "Commercial Food Dehydrators Range",
    subtitle: "SUS304 stainless-steel electric drying cabinets for fruits, herbs, spices & vegetables.",
    models: "6 to 48 Tray Cabinets",
    hsnNote: "HSN 8419 · 18% GST*",
    sizeKb: 759,
    waKeyword: "DEHYDRATOR",
    categorySlugs: ["food-processing-machinery", "commercial-contractor-fleet"],
    enquirySlugs: ["food-dehydrators"],
  },
  {
    slug: "power-weeders-centre-rotary-range",
    file: "/brochures/power-weeders-centre-rotary-range.pdf",
    title: "Power Weeders — 17-Model Centre-Rotary Range",
    subtitle: "Verified petrol & diesel gear-drive inter-row tillers with side-disc & ditcher options.",
    models: "17 Centre-Rotary Models",
    hsnNote: "HSN 8432 · 5% GST*",
    sizeKb: 713,
    waKeyword: "WEEDER",
    categorySlugs: ["power-weeders"],
    enquirySlugs: [],
  },
  {
    slug: "vardhman-crop-reapers",
    file: "/brochures/vardhman-crop-reapers.pdf",
    title: "Vardhman Self-Propelled Crop Reapers",
    subtitle: "Walk-behind & ride-on petrol/diesel reapers for wheat, paddy, soyabean & multi-crop harvesting.",
    models: "2FPC, 2FP, 2FD & 3FD",
    hsnNote: "HSN 8433 · 5% GST*",
    sizeKb: 633,
    waKeyword: "REAPER",
    categorySlugs: ["crop-reapers"],
    enquirySlugs: [],
  },
  {
    slug: "x1-diesel-back-rotary-weeders",
    file: "/brochures/x1-diesel-back-rotary-weeders.pdf",
    title: "X1 Power Diesel, Back-Rotary & 4WD Weeders",
    subtitle: "Heavy-duty 173F–188D gear-drive weeders, 186BR back-rotary & X1-1350 4WD ride-on.",
    models: "7 Diesel & 4WD Series",
    hsnNote: "HSN 8432 · 5% GST*",
    sizeKb: 655,
    waKeyword: "X1WEEDER",
    categorySlugs: ["power-weeders"],
    enquirySlugs: [],
  },
  {
    slug: "x1-brush-cutters",
    file: "/brochures/x1-brush-cutters.pdf",
    title: "X1 Power Brush Cutters (35–63cc)",
    subtitle: "Sidepack & backpack 4-stroke and 2-stroke grass, weed & crop harvesters.",
    models: "8 Verified Models (2S & 4S)",
    hsnNote: "HSN 8467 · 18% GST*",
    sizeKb: 612,
    waKeyword: "BRUSHCUTTER",
    categorySlugs: ["brush-cutters"],
    enquirySlugs: [],
  },
  {
    slug: "earth-augers-and-land-tools",
    file: "/brochures/earth-augers-and-land-tools.pdf",
    title: "Earth Augers, Drill Bits, Mower & Mini Weeder",
    subtitle: "63–70cc post-hole earth augers, spiral drill bit reference, 212cc lawn mower & mini weeder.",
    models: "5 X1 Units + Auger Bit Ref.",
    hsnNote: "HSN 8467 / 8432 · Confirm w/ CA",
    sizeKb: 613,
    waKeyword: "EARTHAUGER",
    categorySlugs: ["earth-augers", "lawn-mowers"],
    enquirySlugs: ["earthing-earth-augers"],
  },
  {
    slug: "x1-chainsaws-and-tea-harvesters",
    file: "/brochures/x1-chainsaws-and-tea-harvesters.pdf",
    title: "X1 Chainsaws & 21V Tea Harvesters",
    subtitle: "58–72cc 2-stroke petrol chainsaws (18\"/22\" bar) and brushless 21V Li-ion tea harvesters.",
    models: "5 Chainsaws + 2 Tea Harvesters",
    hsnNote: "HSN 8467 · 18% GST*",
    sizeKb: 611,
    waKeyword: "CHAINSAW",
    categorySlugs: ["farm-machinery"],
    enquirySlugs: [],
  },
  {
    slug: "x1-wood-chippers-and-chaff-cutters",
    file: "/brochures/x1-wood-chippers-and-chaff-cutters.pdf",
    title: "X1 Wood Chippers & 9Z Chaff Cutters",
    subtitle: "Petrol wood chippers (6–12 cm capacity) and 4–5 blade 220V/3 HP fodder chaff cutters.",
    models: "SZ15P, SZ30P & 4 × 9Z Series",
    hsnNote: "HSN 8436 · Confirm w/ CA",
    sizeKb: 616,
    waKeyword: "CHAFFCUTTER",
    categorySlugs: ["farm-machinery"],
    enquirySlugs: [],
  },
];

export function brochuresForCategory(slug: string): BrochureItem[] {
  return VERIFIED_BROCHURES.filter((b) => b.categorySlugs.includes(slug));
}

export function brochuresForEnquiry(slug: string): BrochureItem[] {
  return VERIFIED_BROCHURES.filter((b) => b.enquirySlugs.includes(slug));
}
