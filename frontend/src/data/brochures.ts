import productBrochuresManifest from "./productBrochures.json";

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
    hsnNote: "HSN 8430/8432 · Confirm GST on quote",
    sizeKb: 2187,
    waKeyword: "TRENCHER",
    categorySlugs: ["commercial-contractor-fleet", "farm-machinery"],
    enquirySlugs: ["portable-trenchers"],
  },
  {
    slug: "food-dehydrators-range",
    file: "/brochures/food-dehydrators-range.pdf",
    title: "Commercial Food Dehydrators Range",
    subtitle: "Stainless-steel electric (5–116 tray), solar hybrid & freeze dryer specifications for fruits, herbs, spices & vegetables.",
    models: "5–116 Trays · Solar · Freeze Dryer",
    hsnNote: "HSN 8419 · 18% GST*",
    sizeKb: 861,
    waKeyword: "DEHYDRATOR",
    categorySlugs: ["food-processing-machinery", "commercial-contractor-fleet"],
    enquirySlugs: ["food-dehydrators"],
  },
  {
    slug: "krishigears-food-dehydrator-cookbook-2026",
    file: "/brochures/krishigears-food-dehydrator-cookbook-2026.pdf",
    title: "Food Dehydrator Cookbook & Drying Guide (2026)",
    subtitle: "16-page illustrated 100%-vegetarian drying handbook: 42 fruit, vegetable, herbal tea & snack recipes, 10-crop Indian agro-spice chart, troubleshooting & 12-model selector.",
    models: "16 Pages · 42 Veg Recipes · Free",
    hsnNote: "Companion Guide · No prices printed",
    sizeKb: 2181,
    waKeyword: "DEHYDRATOR COOKBOOK",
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
    sizeKb: 798,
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
    sizeKb: 733,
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
    sizeKb: 1018,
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
    sizeKb: 905,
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
    hsnNote: "HSN 8467 / 8432 · Confirm GST on quote*",
    sizeKb: 821,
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
    sizeKb: 937,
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
    hsnNote: "HSN 8436 · Confirm GST on quote*",
    sizeKb: 915,
    waKeyword: "CHAFFCUTTER",
    categorySlugs: ["farm-machinery"],
    enquirySlugs: [],
  },
  {
    slug: "material-handling-equipment",
    file: "/brochures/material-handling-equipment.pdf",
    title: "Material Handling Equipment (MHE)",
    subtitle: "Hand/scale/scissor/reel pallet trucks, hydraulic stackers, drum handlers, scissor lift tables & platform trolleys.",
    models: "19 Series · 46 SKUs",
    hsnNote: "HSN 8427 / 8716 · 18% GST*",
    sizeKb: 1361,
    waKeyword: "MHE",
    categorySlugs: ["material-handling-equipment"],
    enquirySlugs: [],
  },
  {
    slug: "x1-sprayers-and-htp-pumps",
    file: "/brochures/x1-sprayers-and-htp-pumps.pdf",
    title: "X1 Power Sprayers, HTP Pumps & Spray Hoses",
    subtitle: "2-stroke & 4-stroke portable sprayers, 25 L knapsack unit, bare HTP 22/30 mm pumps, petrol & electric HTP frames, and 3-layer / 5-ply hoses.",
    models: "4 Sprayers · 6 HTP · 2 Hoses",
    hsnNote: "HSN 8424 / 8413 / 3917 · Confirm GST on quote*",
    sizeKb: 1059,
    waKeyword: "X1SPRAYER",
    categorySlugs: ["sprayers", "htp-sprayers", "farm-machinery"],
    enquirySlugs: [],
  },
  {
    slug: "x1-water-pumps-and-pressure-washers",
    file: "/brochures/x1-water-pumps-and-pressure-washers.pdf",
    title: "X1 Water Pumps, Pressure Washers & Petrol Engines",
    subtitle: "1\" to 3\" petrol irrigation water pumps, 220V electric high-pressure washers, and standalone 168F/170F/170T 4-stroke engines.",
    models: "6 Pumps · 3 Washers · 3 Engines",
    hsnNote: "HSN 8413 / 8424 / 8407 · Confirm GST on quote*",
    sizeKb: 1004,
    waKeyword: "X1PUMP",
    categorySlugs: ["water-pumps", "farm-machinery"],
    enquirySlugs: [],
  },
  {
    slug: "food-processing-machinery-kg-fp",
    file: "/brochures/food-processing-machinery-kg-fp.pdf",
    title: "Commercial Food Processing, Kitchen & Rice Mill",
    subtitle: "Complete 9-page specification directory of all 93 KG-FP lines (222 SKUs), Valona Milky/Pipe/Rod churners & X1-RM40 electric rice mill.",
    models: "93 KG-FP Lines (222 SKUs) + RM40",
    hsnNote: "HSN 8437 / 8438 / 8419 · Confirm GST on quote*",
    sizeKb: 1080,
    waKeyword: "FOODPROC",
    categorySlugs: ["food-processing-machinery", "commercial-contractor-fleet"],
    enquirySlugs: [],
  },
];

export function brochuresForCategory(slug: string): BrochureItem[] {
  return VERIFIED_BROCHURES.filter((b) => b.categorySlugs.includes(slug));
}

export function brochuresForEnquiry(slug: string): BrochureItem[] {
  return VERIFIED_BROCHURES.filter((b) => b.enquirySlugs.includes(slug));
}

const PRODUCT_BROCHURE_SIZES: Record<string, number> =
  (productBrochuresManifest as { sizes_kb?: Record<string, number> }).sizes_kb || {};

const PRODUCT_SHOPIFY_HANDLES: Record<string, string> =
  (productBrochuresManifest as { shopify_handles?: Record<string, string> }).shopify_handles || {};

export const PRODUCT_BROCHURES_COUNT: number =
  (productBrochuresManifest as { count?: number }).count || Object.keys(PRODUCT_BROCHURE_SIZES).length;

export function directRetailUrlFor(product: { slug?: string } | null | undefined): string | null {
  const slug = String(product?.slug || "").trim();
  if (!slug) return null;
  const handle = PRODUCT_SHOPIFY_HANDLES[slug];
  return handle ? `https://farmingtools.in/products/${handle}` : null;
}

export function productBrochureFor(product: { slug?: string } | null | undefined): {
  slug: string;
  file: string;
  sizeKb: number;
} | null {
  const slug = String(product?.slug || "").trim();
  if (!slug) return null;
  const sizeKb = PRODUCT_BROCHURE_SIZES[slug];
  if (!sizeKb) return null;
  return {
    slug,
    file: `/brochures/products/${slug}.pdf`,
    sizeKb,
  };
}

export function brochuresForProduct(product: {
  slug?: string;
  name?: string;
  category?: string;
  brand?: string;
} | null | undefined): BrochureItem[] {
  if (!product) return [];
  const cat = String(product.category || "").toLowerCase();
  if (cat === "power-weeder-spare-parts") return [];
  const txt = `${product.slug || ""} ${product.name || ""} ${product.brand || ""}`.toLowerCase();
  const bySlug = (s: string) => VERIFIED_BROCHURES.filter((b) => b.slug === s);
  if (
    cat === "material-handling-equipment" ||
    txt.includes("mhe-") ||
    txt.includes("pallet truck") ||
    txt.includes("pallet stacker") ||
    txt.includes("drum stacker") ||
    txt.includes("drum trolley") ||
    txt.includes("drum carrier") ||
    txt.includes("drum tipper") ||
    txt.includes("scissor lift") ||
    txt.includes("scissor table") ||
    txt.includes("platform trolley") ||
    txt.includes("hydraulic stacker")
  ) {
    return bySlug("material-handling-equipment");
  }
  if (/\b(spare|carburetor|recoil|piston|clutch|gasket|spark plug|air filter|guide bar|blade only|bearing|cylinder kit|seal kit|harness|trimmer line)\b/.test(txt)) {
    return [];
  }
  if (txt.includes("tr15d") || txt.includes("tr-15d") || txt.includes("tr150") || txt.includes("portable chain trencher") || txt.includes("portable trencher")) return bySlug("kg-tr15d-portable-chain-trencher");
  if (txt.includes("dehydrator") || txt.includes("freeze dryer") || txt.includes("kg-sd0") || txt.includes("kg-dfd")) {
    return VERIFIED_BROCHURES.filter(
      (b) => b.slug === "food-dehydrators-range" || b.slug === "krishigears-food-dehydrator-cookbook-2026"
    );
  }
  if (txt.includes("vardhman")) return bySlug("vardhman-crop-reapers");
  if (txt.includes("mw-70") || txt.includes("mw70") || txt.includes("earth auger") || txt.includes("earthing") || txt.includes("post hole") || txt.includes("ea63") || txt.includes("ea70") || txt.includes("lmp-212") || cat === "earth-augers") {
    return bySlug("earth-augers-and-land-tools");
  }
  if (txt.includes("brush cutter") || txt.includes("crop cutter") || txt.includes("gx35lt") || txt.includes("bch-430") || txt.includes("bch-520") || txt.includes("x1-630") || txt.includes("gx50lt") || cat === "brush-cutters") {
    return bySlug("x1-brush-cutters");
  }
  if (txt.includes("chainsaw") || txt.includes("chain saw") || txt.includes("tea harvester") || txt.includes("x1-5900") || txt.includes("x1-6200") || txt.includes("x1-6258") || txt.includes("x1-6500") || txt.includes("x1-7200")) {
    return bySlug("x1-chainsaws-and-tea-harvesters");
  }
  if (txt.includes("wood chipper") || txt.includes("chaff cutter") || txt.includes("sz15p") || txt.includes("sz30p") || txt.includes("9z-")) {
    return bySlug("x1-wood-chippers-and-chaff-cutters");
  }
  if (txt.includes("back rotary") || txt.includes("back-rotary") || txt.includes("rear rotary") || txt.includes("rear-rotary") || txt.includes("186br") || txt.includes("186-br") || txt.includes("188d") || txt.includes("1350") || txt.includes("1000d") || txt.includes("1050d") || txt.includes("1150d")) {
    return bySlug("x1-diesel-back-rotary-weeders");
  }
  if (cat === "power-weeders" || txt.includes("power weeder") || txt.includes("power tiller") || txt.includes("weeder")) {
    return txt.includes("diesel") ? bySlug("x1-diesel-back-rotary-weeders") : bySlug("power-weeders-centre-rotary-range");
  }
  if (cat === "material-handling-equipment" || txt.includes("mhe-") || txt.includes("pallet truck") || txt.includes("pallet stacker") || txt.includes("drum stacker") || txt.includes("drum trolley") || txt.includes("drum carrier") || txt.includes("drum tipper") || txt.includes("scissor lift") || txt.includes("scissor table") || txt.includes("platform trolley") || txt.includes("hydraulic stacker")) {
    return bySlug("material-handling-equipment");
  }
  if (cat === "sprayers" || cat === "htp-sprayers" || txt.includes("ps34f") || txt.includes("ps35d") || txt.includes("ps35n") || txt.includes("ks35") || txt.includes("psk22") || txt.includes("psk30") || txt.includes("pse22") || txt.includes("pse-30") || txt.includes("htp-22") || txt.includes("htp-30") || txt.includes("power sprayer") || txt.includes("htp pump") || txt.includes("htp sprayer") || txt.includes("spray hose")) {
    return bySlug("x1-sprayers-and-htp-pumps");
  }
  if (cat === "water-pumps" || cat === "pressure-washers" || txt.includes("wp20") || txt.includes("wp30") || txt.includes("wp10") || txt.includes("wp15") || txt.includes("water pump") || txt.includes("pressure washer") || txt.includes("pw-160") || txt.includes("pw-180") || txt.includes("pw-280") || txt.includes("x1-170f") || txt.includes("x1-168f") || txt.includes("x1-170t")) {
    return bySlug("x1-water-pumps-and-pressure-washers");
  }
  if (cat === "food-processing-machinery" || cat === "rice-mills" || txt.includes("kg-fp-") || txt.includes("rm40") || txt.includes("rice mill") || txt.includes("pulveriser") || txt.includes("flour mill") || txt.includes("dough kneader") || txt.includes("valona") || txt.includes("madhani") || txt.includes("bain marie") || txt.includes("khoya") || txt.includes("mawa")) {
    return bySlug("food-processing-machinery-kg-fp");
  }
  return [];
}
