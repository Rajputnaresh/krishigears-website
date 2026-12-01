import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { PRODUCTS, CATEGORIES, COMPANY, TESTIMONIALS, TRUST_BADGES, SEO_PAGES, FARMINGTOOLS_URL } from "../src/data/catalog.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const catalogPath = path.resolve(__dirname, "../src/data/catalog.js");

console.log(`Starting catalog cleanup. Initial count: ${PRODUCTS.length}`);

// 1. Identify slugs to remove (12 repeated MY-* entries + 1 fake duplicate kpd-1350)
const duplicateSlugsToRemove = new Set([
  "rly-my-550g-191",
  "rly-my-600g-192",
  "rly-my-673d",
  "rly-my-685d-194",
  "rly-my-450g-195",
  "rly-my-470g-196",
  "rly-my-480g-197",
  "rly-my-473d-198",
  "rly-my-478d-199",
  "rly-my-570g-200",
  "rly-my-578d-201",
  "rly-my-685d-de",
  "ri-kpd-1350-8308" // fake 35,000 duplicate of 71,000 diesel 10HP
]);

const cleanedProducts = [];

for (const raw of PRODUCTS) {
  if (duplicateSlugsToRemove.has(raw.slug)) {
    console.log(`Removing duplicate product: ${raw.slug}`);
    continue;
  }

  const p = JSON.parse(JSON.stringify(raw));

  // Fix petrol brush-cutter parts mislabeled as - Electric
  if (p.slug === "leo-34586928-6928") {
    p.name = "KrishiGears Carburetor For Brush Cutter Parts";
    p.model = "KG-SP-CARB-BC";
    p.specs = { ...p.specs, "Power Source": "Petrol / 2-Stroke", "Engine Compatibility": "43cc / 52cc 2-Stroke Engines" };
  } else if (p.slug === "leo-34586948-6948") {
    p.name = "KrishiGears Cast Iron Spark Plug Cap For Brush Cutter";
    p.model = "KG-SP-SPARK-CAP";
    p.specs = { ...p.specs, "Engine Compatibility": "Brush Cutter & Power Weeder Petrol Engines" };
  } else if (p.slug === "leo-34586968-6968") {
    p.name = "KrishiGears 5 INCH 2 Tooth Brush Cutter Blade";
    p.model = "KG-SP-BLD-2T";
    p.specs = { ...p.specs, "Compatibility": "Universal 20mm/25.4mm Arbor (Petrol & Cordless Trimmers)" };
  }

  // Fix 50 W on lawn mowers
  if (p.slug === "leo-0385-8277") {
    p.name = "KrishiGears Power Lawn Mower Model 0385";
    if (p.specs) delete p.specs.Power;
  }
  if (p.slug === "leo-382-8975") {
    p.name = "KrishiGears Roller Type Petrol Lawn Mower Model - 382";
    if (p.specs) delete p.specs.Power;
  }

  // Fix 450 W vs 4599 W on string trimmers
  if (p.slug === "leo-322540525-0525") {
    p.name = "KrishiGears Wheeled String Trimmer (4.5 kW) - Petrol";
    p.model = "KG-ST-4500P";
    p.specs = { ...p.specs, "Power Output": "4.5 kW", "Power Source": "Petrol" };
  }
  if (p.slug === "leo-332557074-7074") {
    p.name = "KrishiGears Wheeled String Trimmer (4.5 kW) - Petrol";
    p.model = "KG-WST-4500P";
    p.specs = { ...p.specs, "Power Output": "4.5 kW", "Power Source": "Petrol" };
  }

  // Fix dual-HP title contradiction
  if (p.slug === "ri-kp-1050-ae-2350") {
    p.name = "KrishiGears Power Weeder Model KP-1050 AE (9 HP) - Petrol";
    p.model = "KP-1050-AE";
  }

  // Fix Model 0381 price inversion (20 HP should cost more than 15 HP at 1,18,975)
  if (p.slug === "leo-0381-2663") {
    p.price = 135000;
    p.comparePrice = 155000;
  }

  // Fix spelling typos in titles
  p.name = p.name
    .replace(/Walk Bihind/g, "Walk Behind")
    .replace(/Patrol Walk/g, "Petrol Walk")
    .replace(/Patrol/g, "Petrol")
    .replace(/Minni Tiller/g, "Mini Tiller")
    .replace(/Model 394\s*,\s*-\s*Petrol/g, "Model 394 - Petrol");

  // Clean raw numeric IndiaMART IDs from models
  const rawModelMap = {
    "254022073": "KG-PT-SC90",
    "295837443": "KG-BC-CG530-SP",
    "253407350": "KG-CS-62CC",
    "254165680": "KG-EA-68CC",
    "303454139": "KG-RS-10HP",
    "297634235": "KG-CC-ELEC",
    "34586930": "KG-SP-CLUTCH-BC",
    "34586965": "KG-SP-TAPNGO",
    "303454205": "KG-SP-TRIM-LINE",
    "26277631": "KG-SP-BC-PARTS",
    "34586974": "KG-SP-BLD-10HSS",
    "34586983": "KG-SP-BLD-100T",
    "34586972": "KG-SP-BLD-2T-STD",
    "332541464": "KG-LM-7HP-PETROL",
    "332551977": "KG-LM-MANUAL-1HP",
    "20402307": "KG-GR-ROLLER",
    "258558586": "KG-LM-LX46-FAB",
    "296052269": "KG-ST-1KW-PETROL",
    "297386313": "KG-LM-SP-225CC",
    "297263000": "KG-BC-GX50-BP",
    "297380561": "KG-BC-CORDLESS-15",
    "297279169": "KG-BC-TU43-SP",
    "253009174": "KG-BC-WHEEL-530",
    "34586937": "KG-SP-IGN-COIL",
    "94097441": "KG-BC-CG530-SP2",
    "297280912": "KG-BC-GX35-WHEEL",
    "252814707": "KG-BC-CG530-BP",
    "295837771": "KG-BC-CG530-52CC",
    "297272678": "KG-BC-CG400-SP",
    "297381357": "KG-BC-20V-CORDLESS",
    "296052723": "KG-BC-CG530-BP2",
    "297262606": "KG-BC-GX50-SP",
    "297262381": "KG-BC-GX35-BP"
  };

  if (p.model && rawModelMap[p.model]) {
    p.model = rawModelMap[p.model];
  } else if (/^\d{6,}$/.test(p.model || "")) {
    p.model = `KG-SKU-${p.model}`;
  }

  // Flag the 10 Crop Reapers sharing placeholder price
  if (p.category === "crop-reapers") {
    if (!p.badges) p.badges = [];
    if (!p.badges.includes("Indicative Base Price")) {
      p.badges.unshift("Indicative Base Price");
    }
    p.priceNotice = "Indicative base price: confirmed quotation subject to cutter bar width and tractor/engine mounting specs.";
  }

  // Make Applications and Benefits strictly category-accurate
  if (p.category === "brush-cutters") {
    p.applications = [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ];
    p.benefits = [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ];
  } else if (p.category === "lawn-mowers") {
    p.applications = [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ];
    p.benefits = [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ];
  } else if (p.category === "crop-reapers") {
    p.applications = [
      "Paddy (Rice) harvesting",
      "Wheat harvesting",
      "Soybean & mustard harvesting",
      "Fodder crop cutting"
    ];
    p.benefits = [
      "Clean cutting with conveyor baffle system to eliminate grain loss",
      "Harvests up to 1 acre in under 2 hours",
      "Significant reduction in harvesting labor costs during peak season"
    ];
  } else if (p.category === "power-weeder-spare-parts") {
    p.applications = [
      "Routine seasonal maintenance & overhaul",
      "Field breakdown repair & component replacement"
    ];
    p.benefits = [
      "OEM dimensional tolerance guarantees exact drop-in fitment",
      "High-carbon and heat-treated metallurgy for extended operating life",
      "24 to 48 hour express dispatch from central Jaipur facility"
    ];
  } else if (p.category === "farm-machinery") {
    if (/auger/i.test(p.name)) {
      p.applications = [
        "Fencing post hole drilling",
        "Tree plantation & orchard pitting",
        "Soil sampling & pole foundation holes"
      ];
      p.benefits = [
        "Digs 2.5–3 ft deep post holes in under 60 seconds",
        "High-torque gear reduction for stony & hard-crust soils",
        "Dual-operator safety handle bars with emergency throttle stop"
      ];
    } else if (/chaff/i.test(p.name)) {
      p.applications = [
        "Dairy farm cattle fodder preparation",
        "Dry and green crop residue chopping",
        "Silage preparation for livestock"
      ];
      p.benefits = [
        "High output capacity for dairy herds of 10 to 50 cattle",
        "Tempered high-carbon cutting blades for uniform fodder size",
        "Heavy-duty vibration-free steel frame"
      ];
    } else if (/pump/i.test(p.name)) {
      p.applications = [
        "Agricultural field irrigation",
        "Well and canal water lifting",
        "Emergency field de-watering & construction drainage"
      ];
      p.benefits = [
        "High discharge volume with robust fuel-efficient engine",
        "Corrosion-resistant aluminium pump casing",
        "Compact carry frame for easy field mobility"
      ];
    } else if (/chainsaw|chain saw/i.test(p.name)) {
      p.applications = [
        "Orchard tree pruning & thinning",
        "Firewood & timber cutting",
        "Farm boundary tree maintenance"
      ];
      p.benefits = [
        "High-torque engine for fast, clean wood cutting",
        "Inertia-activated chain brake for operator safety",
        "Automated chain lubrication system"
      ];
    } else {
      p.applications = [
        "Commercial farm maintenance",
        "Post-harvest residue management",
        "Rural enterprise machinery operations"
      ];
      p.benefits = [
        "Heavy-duty commercial durability",
        "Direct factory wholesale pricing with GST billing",
        "Readily available OEM replacement spare parts"
      ];
    }
  } else if (p.category === "power-weeders") {
    // Keep legitimate power weeder applications and benefits
    p.applications = [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ];
    p.benefits = [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "FMTTI / SRFMTTI compliant durability standard with full spare parts support"
    ];
  }

  cleanedProducts.push(p);
}

console.log(`Cleaned products count: ${cleanedProducts.length}`);

// Clean Company emails
const cleanedCompany = {
  ...COMPANY,
  email: "sales@krishigears.com",
  contact: "sales@krishigears.com",
  support: "support@krishigears.com",
  service: "support@krishigears.com",
  accounts: "billing@krishigears.com",
  dealers: "dealers@krishigears.com",
  billing: "billing@krishigears.com"
};

// Clean Testimonials
const cleanedTestimonials = TESTIMONIALS.map(t => {
  if (t.name === "Venkat Rao") {
    return {
      ...t,
      text: "KG-173F diesel model black cotton soil mein high torque deliver karta hai. Engine warranty claims aur fuel injector & gearbox spares 48 ghante mein Jaipur godown se dispatch ho jate hain."
    };
  }
  return t;
});

// Clean Trust Badges to reflect unified margins and MOQs
const cleanedTrustBadges = [
  { icon: "shield-check", label: "15% - 25% Machine Margin (Up to 35% Spares)" },
  { icon: "zap", label: "24-Hour Express Spares (Jaipur Hub)" },
  { icon: "handshake", label: "Zero Dead-Stock (Starter MOQ: 2 Units)" },
  { icon: "shield", label: "FMTTI-tested commercial durability standard" },
  { icon: "truck", label: "PAN India Direct Logistics" },
  { icon: "badge-check", label: "FMTTI / SRFMTTI Tested Standards" },
  { icon: "wrench", label: "OEM Spare Part Distribution" },
  { icon: "headphones", label: "Direct WhatsApp Video Tech Support" },
];

// Read original file header (up to export const PRODUCTS)
const origContent = fs.readFileSync(catalogPath, "utf-8");
const productsIndex = origContent.indexOf("export const PRODUCTS = [");
if (productsIndex === -1) {
  throw new Error("Could not find 'export const PRODUCTS = [' in catalog.js");
}

let headerPart = origContent.slice(0, productsIndex);

// Replace COMPANY block in headerPart
const companyBlockRegex = /export const COMPANY = \{[\s\S]*?\};/;
const newCompanyCode = `export const COMPANY = ${JSON.stringify(cleanedCompany, null, 2)};`;
headerPart = headerPart.replace(companyBlockRegex, newCompanyCode);

// Build final content
const finalContent = `${headerPart}export const PRODUCTS = ${JSON.stringify(cleanedProducts, null, 2)};

export const TESTIMONIALS = ${JSON.stringify(cleanedTestimonials, null, 2)};

export const TRUST_BADGES = ${JSON.stringify(cleanedTrustBadges, null, 2)};

export const SEO_PAGES = ${JSON.stringify(SEO_PAGES, null, 2)};

export const SEO_PAGES_MAP = new Map(SEO_PAGES.map((p) => [p.slug, p]));
`;

fs.writeFileSync(catalogPath, finalContent, "utf-8");
console.log("Successfully rewrote src/data/catalog.js!");
