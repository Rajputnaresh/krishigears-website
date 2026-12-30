// KrishiGears product catalog — premium agricultural machinery range.
// Agricultural machinery & spare parts commercial catalog for B2B buyers, dealers, FPOs & contractors across India.

import {
  Tractor, Wrench, Scissors, Drill, SprayCan, Droplets,
  Trees, Sprout, Wheat, Cog, Settings, CircleDot, Package
} from "lucide-react";

import { SUPPLIER_PRODUCTS } from "./supplierCatalog.generated.js";

export const LOGO_URL = "/logo-96.webp";
export const LOGO_LARGE_URL = "/logo512.png";
export const HERO_BG = "/assets/brand/hero-bg.webp";
export const INDIA_MAP = "/assets/brand/india-map.webp";
export const ABSTRACT_TERRAIN = "/assets/brand/abstract-terrain.webp";

// Category cover images (Self-hosted WebP for high Core Web Vitals performance)
const COVER = {
  weeder: "/images/products/weeder.webp",
  brushCutter: "/images/products/brush-cutter.webp",
  chainsaw: "/images/products/chainsaw.webp",
  earthAuger: "/images/products/earth-auger.webp",
  waterPump: "/images/products/water-pump.webp",
  hosePipe: "/images/products/hosepipe.webp",
  engine: "/images/products/engine.webp",
  sprayer: "/images/products/sprayer.webp",
  chaffCutter: "/images/products/chaff-cutter.webp",
  maizeThresher: "/images/products/maize-thresher.webp",
  reaper: "/images/products/reaper.webp",
  grassMower: "/images/products/grass-mower.webp",
  miniInter: "/images/products/mini-inter.webp",
  babyWeeder: "/images/products/baby-weeder.webp",
  seeder: "/images/products/seeder.webp",
  crankshaft: "/images/products/crankshaft.webp",
  piston: "/images/products/piston.webp",
  carburetor: "/images/products/carburetor.webp",
  recoil: "/images/products/recoil.webp",
};

export const FARMER_FIELD = "https://images.pexels.com/photos/29039798/pexels-photo-29039798.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";
export const FIELD_TRACTOR = "https://images.pexels.com/photos/2933243/pexels-photo-2933243.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";
export const PLOWING = FIELD_TRACTOR;

export const COMPANY = {
  "name": "KrishiGears",
  "legalName": "KRISHIGEARS INDIA PRIVATE LIMITED",
  "tagline": "For the Farmers, With the Farmer, To the Farmer, HAMESHA",
  "website": "KrishiGears.com",
  "email": "sales@krishigears.com",
  "contact": "sales@krishigears.com",
  "support": "support@krishigears.com",
  "service": "support@krishigears.com",
  "accounts": "billing@krishigears.com",
  "dealers": "dealers@krishigears.com",
  "phone": "+91 60060 78815",
  "whatsapp": "916006078815",
  "address": "Flat No.: T5-202, Mahima Shubh Nilay Apartments, Jaisinghpura, Ajmer Road, Jaipur, Rajasthan 302026",
  "city": "Jaipur",
  "state": "Rajasthan",
  "pincode": "302026",
  "gst": "08AANCK2216L1ZA",
  "cin": "U46539RJ2026PTC117758",
  "pan": "AANCK2216L",
  "tan": "JPRK10437A",
  "retailBrand": "FarmingTools.in",
  "retailWebsite": "https://farmingtools.in",
  "billing": "billing@krishigears.com"
};

// FarmingTools.in — sister B2C ecommerce site for consumer transactions.
// KrishiGears.com is the B2B / dealer / OEM / institutional brand site.
// All retail "buy" intent on KrishiGears redirects here.
export const FARMINGTOOLS_URL = (process.env.REACT_APP_FARMINGTOOLS_URL || process.env.NEXT_PUBLIC_FARMINGTOOLS_URL || "https://farmingtools.in").replace(/\/$/, "");

const FARMINGTOOLS_COLLECTION_HANDLES = {
  "agricultural-accessories": "accessories-spares",
  "agricultural-engines": "engines-motors",
  "agricultural-spare-parts": "spare-parts",
  "battery-sprayers": "battery-sprayers",
  "brush-cutter-spare-parts": "accessories-spares",
  "brush-cutters": "brush-cutters",
  "commercial-contractor-fleet": "krishigears",
  "commercial-food-dehydrators": "commercial-food-dehydrators",
  "crop-reapers": "power-reapers",
  "farm-machinery": "krishigears",
  "food-processing-machinery": "krishigears",
  "material-handling-equipment": "krishigears",
  "lawn-mowers": "lawn-mowers",
  "chaff-cutters": "chaff-cutters",
  "chain-saws": "chainsaws",
  "earth-augers": "earth-augers",
  "htp-pumps": "sprayers",
  "mini-cultivators": "mini-power-tillers",
  "portable-trenchers": "portable-trenchers",
  "power-sprayers": "sprayers",
  "power-tillers": "weeders-tillers",
  "power-weeder-spare-parts": "power-weeder-spares",
  "power-weeders": "power-weeders",
  "rear-rotary-power-weeders": "rear-rotary-power-weeders",
  "reapers": "power-reapers",
  "rotavator-blades": "accessories-spares",
  "seeders": "seeders",
  "water-pumps": "water-pumps",
};

const FARMINGTOOLS_PRODUCT_HANDLES = {
  "kg-170f": "krishigears-kg-7500-7hp-petrol-power-weeder",
  "bi-750-pto-kibao": "stg-krishigears-kg-stg-x1-750-pto-kibao",
  "bi-750-pro-series-orange": "stg-krishigears-kg-stg-x1-750-pto-kibao",
  "bi-750-pro-series-yellow": "stg-krishigears-kg-stg-x1-750-pto-kibao",
  "bi-850-series": "stg-krishigears-kg-stg-x1-850-series",
  "bi-950-series": "stg-krishigears-kg-stg-x1-950-series",
  "kg-1000d-kibao": "stg-krishigears-kg-stg-x1-x1-1000d",
  "bi-bi-1000": "stg-krishigears-kg-stg-x1-x1-1000d",
  "kg-1050d-kibao": "stg-krishigears-kg-stg-x1-x1p-1050d",
  "kg-188d-recoil": "stg-krishigears-x1-188d-diesel",
  "kg-188d-electric": "stg-krishigears-x1-188d-diesel",
  "bi-1250-pro": "stg-krishigears-kg-stg-x1-1250-pro",
  "bi-1250": "stg-krishigears-kg-stg-x1-1250-pro",
  "kg-750p-diesel": "stg-krishigears-kg-stg-x1-x1-750p",
  "kg-tr15d-trencher": "krishigears-kg-tr15d-commercial-chain-trencher",
  "krishigears-kg-tr15d-commercial-chain-trencher": "kg-tr15d-trencher",
  "kg-eea700-earthing-auger": "krishigears-kg-eea700-deep-earthing-auger",
  "krishigears-kg-eea700-deep-earthing-auger": "kg-eea700-earthing-auger",
  "kg-fd16-dehydrator": "krishigears-kg-fd16-commercial-food-dehydrator",
  "krishigears-kg-fd16-commercial-food-dehydrator": "kg-fd16-dehydrator",
  "x1-186br-backrotary": "x1-power-x1-186br-back-rotary-diesel-weeder",
  "x1-power-x1-186br-back-rotary-diesel-weeder": "x1-186br-backrotary",
  "kg-stg-commercial-tray-dehydrator": "kg-fd16-dehydrator",
  "kg-ea70": "kg-stg-x1-power-x1-ea70-3de94fe1",
  "kg-186-backrotary": "krishigears-kg-186-back-rotary-diesel-weeder",
  "kg-1350-4wd": "stg-krishigears-kg-stg-x1-x1-1350-4wd",
  "bi-bi-600": "kg-stg-mitsuyama-my-hpw-1600-e8a7a3fc",
  "bi-bi-600p-h-l": "stg-krishigears-kg-stg-x1-bi-600p-h-l",
  "kg-mw-70-mini": "kg-stg-x1-power-x1-mw-70-035bf2fc",
  "leo-ba-021-2486": "krishigears-ba-021-petrol-power-weeder",
  "ri-kpe-1000-17-2343": "stg-krishigears-kg-stg-x1-x1-1000d",
  "ri-no-kpd-1350-2352": "stg-krishigears-kg-stg-kat-kpd-1350-e",
  "ri-kpe-1000-2342": "stg-krishigears-kg-stg-x1-x1-1000d",
  "ri-kp-750-2344": "stg-krishigears-kg-stg-x1-750-pto-kibao",
  "ri-kpd-1000-2347": "stg-krishigears-kg-stg-kat-kpd-1000",
  "ri-kpde-1000-2348": "stg-krishigears-kg-stg-kat-kpde-1000",
  "ri-kpd-1350-2349": "stg-krishigears-kg-stg-kat-kpd-1350-e",
  "ri-kp-1050-ae-2350": "stg-krishigears-kg-stg-ri-kp-1050-ae",
  "ri-kpe-1050-a-2351": "stg-krishigears-kg-stg-x1-x1p-1050d",
  "ri-sc-820-6698": "stg-krishigears-kg-stg-kat-sc-820",
  "ri-sc-55-6691": "stg-krishigears-kg-stg-kat-sc-55",
  "ri-model-no-kp-2341": "stg-krishigears-kg-stg-x1-x1-1000d",
  "ri-sc-1150-6699": "stg-krishigears-kg-stg-ri-sc-1150",
  "ri-kpd-1350-e-2356": "stg-krishigears-kg-stg-kat-kpd-1350-e",
  "ri-sc-1000-d-4542": "stg-krishigears-kg-stg-ri-sc-1000-d",
  "ri-kp-1050-a-e-5777": "stg-krishigears-kg-stg-ri-kp-1050-ae",
  "ri-kp-500-2346": "stg-krishigears-kg-stg-ri-kp-500",
  "ri-sc-800-6692": "stg-krishigears-kg-stg-kat-sc-800",
  "ri-fj-1200-0927": "stg-krishigears-kg-stg-ri-fj-1200",
  "ri-gx-160-2719": "stg-krishigears-kg-stg-ri-gx-160",
  "ri-sc-1000-8480": "stg-krishigears-kg-stg-ri-sc-1000-d",
  "ri-sc-1000-s-7307": "stg-krishigears-kg-stg-ri-sc-1000-s",
  "ri-kp-1250-8465": "stg-krishigears-kg-stg-ri-kp-1250",
  "ri-cg-530-0002": "stg-krishigears-kg-stg-ri-cg-530",
  "ri-sc-1000-z-e-3146": "stg-krishigears-kg-stg-ri-sc-1000-z-e",
  "ri-cg-600-3322": "stg-krishigears-kg-stg-ri-cg-600",
  "leo-cg-520-4521": "stg-krishigears-kg-stg-leo-cg-520-cg-530",
  "leo-cg-680-0294": "stg-krishigears-kg-stg-leo-cg-680",
  "leo-rover-850-sp-1843": "stg-krishigears-kg-stg-x1-850-series",
  "leo-wp-15-2557": "kg-stg-x1-power-x1-wp15-5c528ade",
  "leo-392-9514": "kg-stg-x1-power-x1-6200-3e3923a8",
  "leo-393-9876": "stg-krishigears-kg-stg-ra-rapl-ks-3935",
  "leo-0378-1872": "stg-krishigears-kg-stg-leo-0378",
  "leo-chain-saw-sh-6799": "kg-stg-x1-power-x1-5900-587b6f13",
  "leo-303454205-4205": "kg-stg-mecstroke-sm-ht23-d53be687",
  "leo-397-9478": "stg-krishigears-kg-stg-kat-397",
  "leo-391-7692": "stg-krishigears-kg-stg-kat-391",
  "leo-395-9215": "stg-krishigears-kg-stg-kat-395",
  "leo-zf-6123-4367": "stg-krishigears-kg-stg-kat-zf-6123",
  "leo-376-8052": "stg-krishigears-kg-stg-leo-376",
  "leo-0382-18-inc-2366": "stg-krishigears-kg-stg-leo-0382",
  "leo-376-in-22-in-5239": "stg-krishigears-kg-stg-ri-376",
  "ri-394-8942": "stg-krishigears-kg-stg-leo-394",
  "leo-376-in-17-7094": "stg-krishigears-kg-stg-ri-376",
  "leo-0385-8277": "stg-krishigears-kg-stg-leo-0385",
  "leo-390-7210": "stg-krishigears-kg-stg-kat-390",
  "leo-pro-cut-910-3461": "kg-stg-sun-6n100-sasfm3-66756afd",
  "leo-zf-6124-1571": "stg-krishigears-kg-stg-leo-zf-6124",
  "ri-bkr-ri-1800-3962": "stg-krishigears-kg-stg-mit-my-hpw-1800",
  "leo-pro-cut-910-8493": "kg-stg-sun-6n100-sasfm3-66756afd",
  "leo-model-rover-9908": "stg-krishigears-kg-stg-x1-850-series",
  "ri-376-in-17-2952": "stg-krishigears-kg-stg-ri-376",
  "ri-376-in-22-in-6681": "stg-krishigears-kg-stg-ri-376",
  "ri-392-7363": "kg-stg-x1-power-x1-6200-3e3923a8",
  "leo-386-9195": "stg-krishigears-kg-stg-leo-386",
  "leo-382-8975": "stg-krishigears-kg-stg-leo-382",
  "leo-258558586-8586": "kg-stg-mecstroke-sm-68hp-18fab2c0",
  "leo-model-pro-cu-0732": "kg-stg-sun-6n100-sasfm3-66756afd",
  "leo-pro-cut-950-4145": "kg-stg-sun-6n100-sasfm3-66756afd",
  "leo-model-rover-7967": "stg-krishigears-kg-stg-kat-sc-820",
  "leo-375-3993": "kg-stg-sun-sa-msfm-ba375ffb",
  "leo-386-8522": "stg-krishigears-kg-stg-leo-386",
  "leo-zf6127-leo-e-3513": "kg-stg-x1-power-x1-lmp-212-9794abfa",
  "leo-cg-530-9160": "stg-krishigears-kg-stg-ri-cg-530",
  "leo-cg-530-8458": "stg-krishigears-kg-stg-ri-cg-530",
  "leo-297263000-3000": "kg-stg-x1-power-x1-gx50lt-1e1c9186",
  "leo-re-1400-6087": "stg-krishigears-kg-stg-kat-re-1400",
  "leo-re-2200-9709": "stg-krishigears-kg-stg-leo-re-2200",
  "leo-253009174-9174": "stg-krishigears-kg-stg-ri-cg-530",
  "leo-297280912-0912": "kg-stg-x1-power-x1-gx35lt-d69636d2",
  "leo-295837771-7771": "stg-krishigears-ra-wp-52g",
  "leo-gx-35-2041": "kg-stg-x1-power-x1-gx35lt-d69636d2",
  "leo-297262606-2606": "kg-stg-x1-power-x1-gx50lt-1e1c9186",
  "leo-297262381-2381": "kg-stg-x1-power-x1-gx35lt-d69636d2",
  "leo-gx-35-8104": "kg-stg-x1-power-x1-gx35lt-d69636d2",
  "rly-170f": "stg-krishigears-kg-stg-ra-my-470g-hl-upgraded",
  "rly-cr-r50-b": "stg-krishigears-kg-stg-ra-cr-r50-b",
  "rly-cr-r52-b": "stg-krishigears-kg-stg-ra-cr-r52-b",
  "rly-cr-r52-s": "stg-krishigears-kg-stg-ra-cr-r52-s",
  "rly-cr-r35-b": "stg-krishigears-kg-stg-ra-cr-r35-b",
  "rly-cr-r35-s": "stg-krishigears-kg-stg-ra-cr-r35-s",
  "rly-cr-r50-s": "stg-krishigears-kg-stg-ra-cr-r50-s",
  "rly-rapl-tb-52": "stg-krishigears-kg-stg-ra-rapl-tb-52",
  "rly-m-52": "stg-krishigears-kg-stg-mec-sm-52sp",
  "rly-m-35s": "stg-krishigears-kg-stg-mit-m-35s",
  "vardhman-2fp": "kg-stg-reaper-2fp",
  "vardhman-2fd": "stg-krishigears-kg-stg-var-2fd",
  "vardhman-3fd": "stg-krishigears-var-3fd",
  "rly-rh-3800d-sp": "stg-krishigears-kg-stg-ra-rh-3800d-sp",
  "rly-rh-3800d": "stg-krishigears-kg-stg-ra-rh-3800d-sp",
  "rly-rh-3800g-sp": "stg-krishigears-kg-stg-ra-rh-3800g-sp",
  "rly-rh-3800g": "stg-krishigears-kg-stg-ra-rh-3800g-sp",
  "rly-rh-2600": "stg-krishigears-kg-stg-ra-rh-2600",
  "rly-rh-2000": "stg-krishigears-kg-stg-ra-rh-2000",
  "rly-rap-l-rh-6301": "stg-krishigears-kg-stg-ra-rap-l-rh-6301",
  "rly-my-300g": "stg-krishigears-kg-stg-mit-my-300g",
  "rly-my-573d-upgraded": "stg-krishigears-kg-stg-ra-my-573d-upgraded",
  "rly-my-550g": "stg-krishigears-kg-stg-ra-my-550g-upgraded",
  "rly-my-470g-hl": "stg-krishigears-kg-stg-ra-my-470g-hl-upgraded",
  "rly-my-473d-upgraded": "stg-krishigears-kg-stg-ra-my-473d-upgraded",
  "rly-my-800gh": "stg-krishigears-kg-stg-mit-my-800gh",
  "rly-rapl-rh-773d-premium": "stg-krishigears-kg-stg-ra-rapl-rh-773d-premium",
  "rly-my-750gh": "stg-krishigears-kg-stg-mit-my-750gh",
  "rly-rapl-rh-700g": "stg-krishigears-kg-stg-ra-rapl-rh-700g",
  "rly-my-600g": "stg-krishigears-kg-stg-mit-my-600g",
  "rly-my-673d-kama-engine": "stg-krishigears-kg-stg-mit-my-673d-kama-engine",
  "rly-my-685d": "stg-krishigears-kg-stg-ra-my-685d-de-rt",
  "rly-my-685d-de-kama-engine": "stg-krishigears-kg-stg-mit-my-685d-de-kama-engine",
  "rly-my-570g": "stg-krishigears-kg-stg-mit-my-570g",
  "kg-my-573d": "stg-krishigears-kg-my-573d",
  "rly-my-578d": "stg-krishigears-kg-stg-mit-my-578d",
  "kg-my-585d": "stg-krishigears-kg-my-585d",
  "rly-my-585d-de": "stg-krishigears-kg-my-585d",
  "rly-my-480g": "stg-krishigears-kg-stg-mit-my-480g",
  "rly-my-478d": "stg-krishigears-kg-stg-mit-my-478d",
  "rly-my-473d": "stg-krishigears-kg-stg-ra-my-473d-upgraded",
  "rly-my-470g": "stg-krishigears-kg-stg-ra-my-470g-hl-upgraded",
  "rly-my-450g": "stg-krishigears-kg-stg-mit-my-450g",
  "rly-my-380g": "stg-krishigears-kg-stg-ra-my-380g",
  "rly-my-370g": "stg-krishigears-kg-stg-ra-my-370g",
  "rly-my-360g": "stg-krishigears-kg-stg-ra-my-360g",
  "rly-my-373d": "stg-krishigears-kg-stg-ra-my-373d",
  "rly-rapl-sm-g90": "stg-krishigears-kg-stg-ra-rapl-sm-g90",
  "rly-rapl-sm-g50": "stg-krishigears-kg-stg-ra-rapl-sm-g50",
  "rly-rapl-apw-7000d": "stg-krishigears-kg-stg-ra-rapl-apw-7000d",
  "rly-rapl-apw-6000g": "stg-krishigears-kg-stg-ra-rapl-apw-6000g",
  "rly-rapl-apw-5000g": "stg-krishigears-kg-stg-ra-rapl-apw-5000g",
  "rly-my-573d": "stg-krishigears-kg-stg-ra-my-573d-upgraded",
  "rly-my-470-gh": "stg-krishigears-kg-stg-ra-my-470g-hl-upgraded",
  "rly-my-550g-es": "stg-krishigears-kg-stg-mit-my-550g-es",
  "rly-my-585d": "stg-krishigears-kg-my-585d",
  "rly-my-585-de": "stg-krishigears-kg-stg-mit-my-585-de"
};

export const farmingtoolsCategoryUrl = (slug) => {
  const handle = FARMINGTOOLS_COLLECTION_HANDLES[slug] || slug;
  return handle ? `${FARMINGTOOLS_URL}/collections/${handle}` : FARMINGTOOLS_URL;
};

export const farmingtoolsProductUrl = (productOrSlug, categorySlug) => {
  const slug = typeof productOrSlug === "object" ? productOrSlug?.slug : productOrSlug;
  const fallbackCategory = typeof productOrSlug === "object" ? productOrSlug?.category : categorySlug;
  const handle = FARMINGTOOLS_PRODUCT_HANDLES[slug];

  if (handle) return `${FARMINGTOOLS_URL}/products/${handle}`;
  if (fallbackCategory) return farmingtoolsCategoryUrl(fallbackCategory);
  return FARMINGTOOLS_URL;
};


export const CATEGORIES = [
  {
    slug: "power-weeders",
    name: "Power Weeders & Tillers",
    icon: Tractor,
    image: COVER.weeder,
    featured: true,
    short: "Commercial petrol & diesel intercultivators, rotary tillers, chain cultivators, and walking tractors for Indian farming.",
  },
  {
    slug: "lawn-mowers",
    name: "Commercial Lawn Mowers",
    icon: CircleDot,
    image: COVER.grassMower,
    featured: true,
    short: "Commercial walk-behind rotary mowers, heavy-duty roller mowers, and diesel ride-on grass cutters for farms, estates, and turf.",
  },
  {
    slug: "brush-cutters",
    name: "Brush Cutters & Crop Trimmers",
    icon: Scissors,
    image: COVER.brushCutter,
    featured: true,
    short: "Heavy-duty 2-stroke and 4-stroke backpack & side-pack brush cutters, multi-crop weed cutters, and cordless trimmers.",
  },
  {
    slug: "crop-reapers",
    name: "Crop Harvesters & Reapers",
    icon: Wheat,
    image: COVER.reaper,
    featured: true,
    short: "High-efficiency baffle crop reapers and paddy/wheat harvesters engineered for clean cutting and zero-grain loss.",
  },
  {
    slug: "farm-machinery",
    name: "Farm Machinery & Implements",
    icon: Settings,
    image: COVER.chaffCutter,
    featured: false,
    short: "Heavy-duty chaff cutters, post hole earth augers, agricultural water pumps, chainsaws, garden rollers, and stubble mowers.",
  },
  {
    slug: "power-weeder-spare-parts",
    name: "Universal & Engine-Code Spare Parts",
    icon: Wrench,
    image: COVER.crankshaft,
    featured: true,
    short: "1,746 universal aftermarket spares indexed by generic engine code (170F, 173F, 178F, 186F, GX35, 52cc, 63cc, HTP30), shaft size and spline count — quote-only B2B procurement.",
  },
  {
    slug: "commercial-contractor-fleet",
    name: "Chain Trenchers, Earthing Rigs & Dehydrators",
    icon: Drill,
    image: COVER.earthAuger,
    featured: true,
    short: "15 HP self-propelled portable chain trenchers (KG-TR15D), 20-ft deep solar earthing rigs (KG-EEA700), and stainless steel commercial food dehydrators.",
  },
  {
    slug: "earth-augers",
    name: "Earth Augers & Deep Earthing Bore Rigs",
    icon: Drill,
    image: COVER.earthAuger,
    featured: false,
    short: "Single-man & trolley earth augers (52cc–70cc) and 7.5 HP vertical deep-earthing bore rigs with tungsten carbide drill bits for plantation, fencing, and solar projects.",
  },
  {
    slug: "food-processing-machinery",
    name: "Food Processing & Flour Mills",
    icon: Package,
    image: "/images/catalog/onboarding/cat-food-processing.webp",
    featured: false,
    short: "Domestic & commercial flour mills, SS/MS pulverisers, dough kneaders, oil expellers, vegetable cutters, juicers, dryers, and snack-making machines.",
  },
  {
    slug: "material-handling-equipment",
    name: "Material Handling Equipment",
    icon: Settings,
    image: "/images/catalog/onboarding/cat-mhe.webp",
    featured: false,
    short: "Heavy-duty 3T/5T pallet trucks, manual & electric stackers, platform trolleys, scissor lift tables, drum trolleys, and warehouse handling gear.",
  },
];

// ----------- Spec helpers -----------
const baseFeatures = (extra = []) => [
  "Genuine KrishiGears branded product",
  "Backed by manufacturer warranty",
  "PAN India delivery from KrishiGears",
  "Genuine spare parts support",
  ...extra,
];

const baseApps = (apps) => apps;
const baseBenefits = (extra = []) => [
  "Saves significant manual labour",
  "Reduces operating cost over time",
  "Commercial field-duty durability & GST tax invoice",
  ...extra,
];
const warrantyStd = "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.";
const warranty6 = "6 months manufacturer warranty + KrishiGears after-sales service network.";

// ----------- PRODUCT CATALOG -----------
const CURATED_PRODUCTS = [
  {
    "brand": "KrishiGears",
    "slug": "kg-7500",
    "category": "power-weeders",
    "featured": true,
    "name": "KrishiGears KG-7500 Self-Propelled 7.5 HP Petrol Power Weeder",
    "model": "KG-7500",
    "badges": [
      "First Branded Edition",
      "New 2026"
    ],
    "images": [
      "/images/catalog/kg-7500.webp",
      "/images/catalog/kg-7500-field.webp",
      "/images/catalog/kg-7500-front.webp",
      "/images/catalog/kg-7500-nameplate.webp"
    ],
    "specs": {
      "Engine Model": "170F (212cc 4-Stroke OHV Petrol)",
      "Prime Mover": "7.5 HP @ 3600 RPM",
      "Type": "Self-Propelled Walk-Behind",
      "Transmission": "Direct Gear (2F + 1R + N)",
      "Tilling Width": "24-42 in (600-1050 mm)",
      "Tilling Depth": "4-8 in (100-200 mm)",
      "Fuel Tank": "3.6 L Petrol (~650-800 ml/hr)",
      "Dimensions (MM)": "840 × 450 × 660",
      "Blades": "4-Row Rotary (32 Tines) + Side Discs",
      "Mfg Date": "November 2026"
    },
    "features": [
      "First official Krishi Gears serialized nameplate edition",
      "170F 4-Stroke OHV petrol engine rated 7.5 HP @ 3600 RPM",
      "Self-propelled walk-behind drive with lugged agricultural traction tyres",
      "4-row hardened rotary tiller blades with crop-guard side discs",
      "Official GST Tax Invoice (HSN 8432 · 5% GST) & 24-48 hr pan-India spares"
    ],
    "applications": [
      "Vegetable row weeding (tomato, chilli, brinjal, onion)",
      "Cotton, maize & pulses inter-cultivation",
      "Orchard basin tillage & fertilizer incorporation",
      "Dryland & medium-loam soil bed preparation"
    ],
    "benefits": [
      "Cuts inter-cultivation manual labor cost by up to 70%",
      "Compact 840 × 450 × 660 mm chassis for tight crop rows",
      "Standardized 170F engine spares available for 24-48 hr dispatch"
    ],
    "warranty": warrantyStd,
    "video": "https://cdn.shopify.com/videos/c/vp/63b749b5372541069c43879300999ce1/63b749b5372541069c43879300999ce1.SD-480p-1.0Mbps-105527131.mp4"
  },
  {
    "brand": "KrishiGears",
    "slug": "kg-170f",
    "category": "power-weeders",
    "name": "KrishiGears KG-170F Petrol Power Weeder (7.5 HP)",
    "model": "KG-170F (KS 1000 / SC-1000)",
    "badges": [
      "Bestseller",
      "Commercial Duty"
    ],
    "price": 26000,
    "images": [
      "/images/catalog/clicked-v2/pw-riga-italy-ks1000-170f-hero.webp",
      "/images/catalog/clicked-v2/pw-riga-italy-ks1000-170f-side.webp",
      "/images/catalog/clicked-v2/pw-riga-italy-ks1000-170f-front.webp",
      "/images/catalog/clicked-v2/pw-riga-italy-ks1000-170f-rear.webp",
      "/images/catalog/clicked-v2/pw-riga-italy-ks1000-170f-nameplate.webp"
    ],
    "specs": {
      "Engine": "4 Stroke Petrol",
      "Power": "7.5 HP / 212cc",
      "Start": "Recoil",
      "Blades": "32 Dryland",
      "PTO": "Yes"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Heavy-duty rotary attachment",
      "Adjustable handlebar",
      "Deep tilling capability"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-173f-diesel",
    "category": "power-weeders",
    "name": "KrishiGears KG-173F Diesel Power Weeder (5.5 HP)",
    "model": "KG-173F",
    "badges": [
      "High Torque"
    ],
    "price": 34000,
    "images": [
      "/images/catalog/kg-173f-diesel.webp"
    ],
    "specs": {
      "Engine": "4 Stroke Diesel",
      "Power": "5.5 HP",
      "Start": "Recoil",
      "WorkingWidth": "3.5 Feet"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "High torque at low RPM",
      "Fuel efficient diesel engine",
      "Rugged transmission"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-177f-wolf",
    "category": "power-weeders",
    "name": "KrishiGears KG-177F Wolf Petrol Weeder (9 HP)",
    "model": "KG-177F",
    "badges": [
      "Heavy Duty"
    ],
    "price": 36000,
    "images": [
      "/images/catalog/kg-177f-wolf.webp"
    ],
    "specs": {
      "Engine": "4 Stroke Petrol",
      "Power": "9 HP / 270cc",
      "Start": "Recoil",
      "WorkingDepth": "8-10 inches"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "9 HP massive power",
      "Direct drive transmission",
      "Wide tilling span"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-icp-p170-lde",
    "category": "power-weeders",
    "name": "KrishiGears KG-ICP-P170-LDE Electric Start Weeder",
    "model": "KG-ICP-P170-LDE",
    "badges": [
      "Premium",
      "Self Start"
    ],
    "price": 30000,
    "images": [
      "/images/catalog/kg-icp-p170-lde.webp"
    ],
    "specs": {
      "Engine": "Petrol",
      "Power": "7.5 HP",
      "Start": "Key / Electric Start",
      "Weight": "85 kg"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Electric Key Start",
      "LED Headlight for night work",
      "Anti-vibration mount"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-icp-up170-sh",
    "category": "power-weeders",
    "name": "KrishiGears KG-ICP-UP170-SH Back-Rotary Weeder",
    "model": "KG-ICP-UP170-SH",
    "badges": [
      "Back Rotary"
    ],
    "price": 38000,
    "images": [
      "/images/catalog/kg-icp-up170-sh.webp"
    ],
    "specs": {
      "Engine": "Petrol",
      "Power": "7.5 HP",
      "Start": "Recoil",
      "Transmission": "Gear Drive"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Active back rotary action",
      "Perfectly balanced center of gravity"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=MB_yQ1EkmUo"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-icd-up186-sh",
    "category": "power-weeders",
    "name": "KrishiGears KG-ICD-UP186-SH Diesel (10 HP)",
    "model": "KG-ICD-UP186-SH",
    "badges": [
      "Professional",
      "10 HP"
    ],
    "price": 46000,
    "images": [
      "/images/catalog/kg-icd-up186-sh.webp"
    ],
    "specs": {
      "Engine": "Diesel",
      "Power": "10 HP",
      "Start": "Recoil / Electric",
      "PTO": "Dual PTO"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Massive 10 HP diesel engine",
      "Multi-attachment ready (Reaper, Water Pump)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=tW62bIWnJwc"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-baby-weeder",
    "category": "power-weeders",
    "name": "KrishiGears KG Baby Weeder (Lightweight)",
    "model": "KG-BW",
    "badges": [
      "Compact"
    ],
    "price": 14500,
    "images": [
      "/images/catalog/clicked-v2/mini-weeder-4hp-82cc-hero.webp",
      "/images/catalog/clicked-v2/mini-weeder-4hp-82cc-front.webp",
      "/images/catalog/clicked-v2/mini-weeder-4hp-82cc-side.webp",
      "/images/catalog/clicked-v2/mini-weeder-4hp-82cc-rear.webp"
    ],
    "specs": {
      "Type": "Compact Baby Weeder",
      "Weight": "Ultra Light"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Lightweight & maneuverable",
      "Easy for women & senior farmers"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-crankshaft",
    "category": "power-weeder-spare-parts",
    "name": "KrishiGears Crankshaft Assembly (7.5 HP / 9 HP)",
    "model": "KG-CRANK-WEEDER",
    "badges": [
      "Spare Part"
    ],
    "price": 1850,
    "images": [
      "/images/products/crankshaft.webp"
    ],
    "specs": {
      "Type": "Crankshaft",
      "Grade": "OEM",
      "Compatibility": "KG-170F, KG-177F"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine OEM grade forged steel",
      "Precision machined"
    ],
    "applications": [
      "Routine seasonal maintenance & overhaul",
      "Field breakdown repair & component replacement"
    ],
    "benefits": [
      "OEM dimensional specifications; verify measurements on your existing part before ordering",
      "High-carbon and heat-treated metallurgy for extended operating life",
      "Genuine replacement spare parts (PAN-India GST supply)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8407",
    "gst": 18
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-piston-ring",
    "category": "power-weeder-spare-parts",
    "name": "KrishiGears Piston & Ring Set (Standard & Oversize)",
    "model": "KG-PISTON-WEEDER",
    "badges": [
      "Spare Part"
    ],
    "price": 750,
    "images": [
      "/images/products/piston.webp"
    ],
    "specs": {
      "Type": "Piston & Ring",
      "Grade": "OEM",
      "Compatibility": "All Petrol Weeders"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Low friction alloy",
      "Heat resistant rings"
    ],
    "applications": [
      "Routine seasonal maintenance & overhaul",
      "Field breakdown repair & component replacement"
    ],
    "benefits": [
      "OEM dimensional specifications; verify measurements on your existing part before ordering",
      "High-carbon and heat-treated metallurgy for extended operating life",
      "Genuine replacement spare parts (PAN-India GST supply)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8407",
    "gst": 18
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-recoil-starter",
    "category": "power-weeder-spare-parts",
    "name": "KrishiGears Recoil Starter Assembly (Pull Cord)",
    "model": "KG-RECOIL-WEEDER",
    "badges": [
      "Spare Part"
    ],
    "price": 650,
    "images": [
      "/images/products/recoil.webp"
    ],
    "specs": {
      "Type": "Recoil Starter Assembly",
      "Compatibility": "KG-170F, KG-173F"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Easy-pull ratcheting mechanism",
      "Heavy duty nylon cord"
    ],
    "applications": [
      "Routine seasonal maintenance & overhaul",
      "Field breakdown repair & component replacement"
    ],
    "benefits": [
      "OEM dimensional specifications; verify measurements on your existing part before ordering",
      "High-carbon and heat-treated metallurgy for extended operating life",
      "Genuine replacement spare parts (PAN-India GST supply)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8407",
    "gst": 18
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-rotary-blades",
    "category": "power-weeder-spare-parts",
    "name": "KrishiGears Dryland / Wetland Tiller Blades (Set of 32)",
    "model": "KG-BLADES-32",
    "badges": [
      "Fast Moving Spare"
    ],
    "price": 1400,
    "images": [
      "/images/catalog/kg-rotary-blades.webp"
    ],
    "specs": {
      "Type": "Rotary Tine",
      "Material": "High Carbon Steel",
      "Hardness": "HRC 45+"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Self-sharpening edge",
      "Rust resistant coating"
    ],
    "applications": [
      "Routine seasonal maintenance & overhaul",
      "Field breakdown repair & component replacement"
    ],
    "benefits": [
      "OEM dimensional specifications; verify measurements on your existing part before ordering",
      "High-carbon and heat-treated metallurgy for extended operating life",
      "Genuine replacement spare parts (PAN-India GST supply)"
    ],
    "warranty": "Covered against physical transit damage when reported upon delivery",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "bi-750-pto-kibao",
    "category": "power-weeders",
    "name": "KrishiGears 750 PTO Kibao Series (7.5 HP max, Petrol / 4 Litre)",
    "model": "750 PTO Kibao Series",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "ISO 9001:2015",
      "Commercial Grade"
    ],
    "price": 36000,
    "comparePrice": null,
    "images": [
      "/images/catalog/bi-750-pto-kibao.webp"
    ],
    "specs": {
      "Starting": "Manual",
      "RPM": "3600",
      "Transmission": "Gear Drive",
      "RPM Rotary": "800",
      "Power": "7.5 HP max",
      "Driving Mode": "Gear",
      "Displacement": "212 cc",
      "Gear": "1, 0, 2, R",
      "Fuel": "Petrol / 4 Litre",
      "Tilling Width": "100 cms (36 inch) Adjustable",
      "Consumption": "550 ml / hour",
      "Tilling Depth": "10 cm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/330b48a6a9c84f8d9edde43a859346a7/330b48a6a9c84f8d9edde43a859346a7.SD-480p-1.0Mbps-105528414.mp4",
    "hsn": "8432",
    "gst": 5
  },
  {
    "slug": "x1-186br-backrotary",
    "category": "power-weeders",
    "name": "X1 Power X1-186BR 10 HP Back Rotary Diesel Power Weeder",
    "model": "X1-186BR",
    "brand": "X1 Power",
    "badges": [
      "10 HP Diesel",
      "Rear Rotary PTO",
      "Heavy Black Cotton Soil",
      "Contractor Grade"
    ],
    "price": 143990,
    "comparePrice": 165000,
    "images": [
      "/images/catalog/hero-verified/x1-186-back-rotary-rear-tine.webp"
    ],
    "specs": {
      "Engine": "10 HP Air-Cooled Direct Injection Diesel (186FA)",
      "Transmission": "Direct Gear Drive with Independent Rear Rotary PTO",
      "Tilling Width": "600mm - 900mm Adjustable Inter-Row",
      "Tilling Depth": "150mm - 300mm Deep Tillage",
      "Starting": "Recoil & Electric Key Start",
      "Drive System": "Heavy-Duty Iron Grip Lug Tyres + Independent Tine Shaft",
      "Applications": "Ratoon Sugarcane, Cotton, Turmeric, Ginger & Heavy Clay"
    },
    "features": [
      "Independent rear PTO drive isolates rotary blades from driving wheels to prevent bucking and soil compaction",
      "10 HP high-torque diesel engine provides immense lugging power through unworked hardpan and sugarcane trash",
      "Reverse and neutral PTO safety lockouts prevent accidental reverse engagement while blades are spinning",
      "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply."
    ],
    "description": "The X1 Power X1-186BR is a premier 10 HP diesel back-rotary power weeder engineered specifically for commercial sugarcane farmers and agricultural contractors facing heavy clay or black cotton soils. Unlike standard front-tine tillers that buck and cause severe operator fatigue, the X1-186BR powers forward on heavy tractor-tread wheels while its rear-mounted rotary tines pulverize weeds and aerate soil at high RPM.",
    "whatsInTheBox": [
      "1x X1 Power X1-186BR Diesel Power Weeder Power Unit",
      "1x Rear Rotary Tine Set (24 Heat-Treated Deep Tilling Blades)",
      "2x Heavy-Duty Pneumatic Lug Wheels (4.00-8)",
      "1x Adjustable Depth Resistance Skid Bar",
      "1x Factory Toolkit, Instruction Manual & Warranty Card"
    ],
    "applications": [
      "Sugarcane ratoon de-weeding & root aeration",
      "Cotton & maize deep inter-row tilling",
      "Black cotton & heavy clay soil cultivation",
      "Turmeric & ginger ridge tillage"
    ],
    "benefits": [
      "Zero operator fatigue with rear-mounted counter-rotating tines",
      "10 HP diesel torque delivers 2.5 to 3 acres per day output",
      "Sub-Mission on Agricultural Mechanization (SMAM) DBT subsidy compliant"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/b5f9aad52a464610ad9a470946ddfc74/b5f9aad52a464610ad9a470946ddfc74.SD-480p-1.0Mbps-105527201.mp4",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "bi-750-pro-series-orange",
    "category": "power-weeders",
    "name": "KrishiGears 750 Pro Series – Orange (7.5 HP max, Petrol / 4 Litre)",
    "model": "750 Pro Series – Orange",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "ISO 9001:2015",
      "Commercial Grade"
    ],
    "price": 36000,
    "comparePrice": null,
    "images": [
      "/images/catalog/bi-750-pro-series-orange.webp"
    ],
    "specs": {
      "Starting": "Manual",
      "RPM": "3600",
      "Transmission": "Gear Drive",
      "RPM Rotary": "800",
      "Power": "7.5 HP max",
      "Driving Mode": "Gear",
      "Displacement": "212 cc",
      "Gear": "1, 0, 2, R",
      "Fuel": "Petrol / 4 Litre",
      "Tilling Width": "100 cms (36 inch) Adjustable",
      "Consumption": "550 ml / hour",
      "Tilling Depth": "10 cm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": null,
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "bi-750-pro-series-yellow",
    "category": "power-weeders",
    "name": "KrishiGears 750 Pro Series – Yellow (7.5 HP max, Petrol / 4 Litre)",
    "model": "750 Pro Series – Yellow",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "ISO 9001:2015",
      "Commercial Grade"
    ],
    "price": 36000,
    "comparePrice": null,
    "images": [
      "/images/catalog/bi-750-pro-series-yellow.webp"
    ],
    "specs": {
      "Starting": "Manual",
      "RPM": "3600",
      "Transmission": "Gear Drive",
      "RPM Rotary": "800",
      "Power": "7.5 HP max",
      "Driving Mode": "Gear",
      "Displacement": "212 cc",
      "Gear": "1, 0, 2, R",
      "Fuel": "Petrol / 4 Litre",
      "Tilling Width": "100 cms (36 inch) Adjustable",
      "Consumption": "550 ml / hour",
      "Tilling Depth": "10 cm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": null,
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "bi-850-series",
    "category": "power-weeders",
    "name": "KrishiGears 850 Kibao Series (7.5 HP max, Petrol / 4 Litre)",
    "model": "850 Kibao Series",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "ISO 9001:2015",
      "Commercial Grade"
    ],
    "price": 36000,
    "comparePrice": null,
    "images": [
      "/images/catalog/bi-850-series.webp",
      "/images/catalog/bi-850-series-1.webp"
    ],
    "specs": {
      "Starting": "Manual",
      "RPM": "3000",
      "Transmission": "Gear Drive",
      "RPM Rotary": "800",
      "Power": "7.5 HP max",
      "Driving Mode": "Gear",
      "Displacement": "246 cc",
      "Gear": "1, 0, 2, R",
      "Fuel": "Petrol / 4 Litre",
      "Tilling Width": "100 cms (36 inch) Adjustable",
      "Consumption": "400 ml / hour",
      "Tilling Depth": "10 cm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": null,
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "bi-950-series",
    "category": "power-weeders",
    "name": "KrishiGears 950 Kibao Series (7.5 HP max, Petrol / 4 Litre)",
    "model": "950 Kibao Series",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "ISO 9001:2015",
      "Commercial Grade"
    ],
    "price": 45000,
    "comparePrice": 52000,
    "images": [
      "/images/catalog/bi-950-series.webp"
    ],
    "specs": {
      "Starting": "Manual",
      "RPM": "3600",
      "Transmission": "Gear Drive",
      "RPM Rotary": "800",
      "Power": "7.5 HP max",
      "Driving Mode": "Gear",
      "Displacement": "212 cc",
      "Gear": "1, 0, 2, R",
      "Fuel": "Petrol / 4 Litre",
      "Tilling Width": "100 cms (36 inch) Adjustable",
      "Consumption": "550 ml / hour",
      "Tilling Depth": "10 cm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": null,
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "kg-1000d-kibao",
    "category": "power-weeders",
    "name": "KrishiGears KG-1000D Kibao Series (7.5 HP max, Diesel)",
    "model": "KG-1000D Kibao Series",
    "brand": "KrishiGears",
    "confirmBranding": false,
    "brandingNote": "OEM-supplied unit (photo shows B-Impex decal) — confirm exact brand decal & nameplate on quotation.",
    "badges": [
      "Commercial Duty",
      "ISO 9001:2015",
      "Commercial Grade"
    ],
    "price": 58000,
    "comparePrice": 68000,
    "images": [
      "/images/catalog/clicked-v2/pw-7hp-diesel-173f-b1000d-hero.webp",
      "/images/catalog/clicked-v2/pw-7hp-diesel-173f-b1000d-side.webp",
      "/images/catalog/clicked-v2/pw-7hp-diesel-173f-b1000d-front.webp",
      "/images/catalog/clicked-v2/pw-7hp-diesel-173f-b1000d-rear.webp"
    ],
    "specs": {
      "Starting": "Manual",
      "RPM": "3600",
      "Transmission": "Gear Drive",
      "RPM Rotary": "800",
      "Power": "7.5 HP max",
      "Driving Mode": "Gear",
      "Displacement": "260 cc",
      "Gear": "1, 0, 2, R",
      "Fuel": "Diesel",
      "Tilling Width": "100 cms (36 inch) Adjustable",
      "Consumption": "550 ml / hour",
      "Tilling Depth": "10 cm"
    },
    "features": [
      "OEM-supplied diesel power weeder — confirm brand decal on quotation",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Commercial-duty agricultural machinery supplied with GST invoice",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": null,
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "bi-bi-1000",
    "category": "power-weeders",
    "name": "KrishiGears Bi-1000 Diesel Series (7.5 HP max, Diesel)",
    "model": "Bi-1000 Diesel Series",
    "brand": "KrishiGears",
    "confirmBranding": false,
    "brandingNote": "OEM-supplied unit (photo shows B-Impex decal) — confirm exact brand decal & nameplate on quotation.",
    "badges": [
      "Commercial Duty",
      "ISO 9001:2015",
      "Commercial Grade"
    ],
    "price": 58000,
    "comparePrice": 68000,
    "images": [
      "/images/catalog/clicked-v2/pw-7hp-diesel-173f-b1000d-hero.webp",
      "/images/catalog/clicked-v2/pw-7hp-diesel-173f-b1000d-side.webp",
      "/images/catalog/clicked-v2/pw-7hp-diesel-173f-b1000d-front.webp",
      "/images/catalog/clicked-v2/pw-7hp-diesel-173f-b1000d-rear.webp"
    ],
    "specs": {
      "Starting": "Manual",
      "RPM": "3600",
      "Transmission": "Gear Drive",
      "RPM Rotary": "800",
      "Power": "7.5 HP max",
      "Driving Mode": "Gear",
      "Displacement": "260 cc",
      "Gear": "1, 0, 2, R",
      "Fuel": "Diesel",
      "Tilling Width": "100 cms (36 inch) Adjustable",
      "Consumption": "550 ml / hour",
      "Tilling Depth": "10 cm"
    },
    "features": [
      "OEM-supplied diesel power weeder — confirm brand decal on quotation",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Commercial-duty agricultural machinery supplied with GST invoice",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": null,
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "kg-1050d-kibao",
    "category": "power-weeders",
    "name": "KrishiGears KG-1050D Kibao Series (7.5 HP max, Diesel / 4 Litre)",
    "model": "KG-1050D Kibao Series",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "ISO 9001:2015",
      "Commercial Grade"
    ],
    "price": 58000,
    "comparePrice": 68000,
    "images": [
      "/images/catalog/kg-1050d-kibao.webp"
    ],
    "specs": {
      "Starting": "Manual",
      "RPM": "3600",
      "Transmission": "Gear Drive",
      "RPM Rotary": "800",
      "Power": "7.5 HP max",
      "Driving Mode": "Gear",
      "Displacement": "296 cc",
      "Gear": "1, 0, 2, R",
      "Fuel": "Diesel / 4 Litre",
      "Tilling Width": "105 cms (36 inch) Adjustable",
      "Consumption": "550 ml / hour",
      "Tilling Depth": "10 cm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": null,
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "kg-1150d-manual",
    "category": "power-weeders",
    "name": "KrishiGears KG-1150D Diesel (Manual Start) (7.5 HP, Diesel)",
    "model": "KG-1150D Diesel (Manual Start)",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "ISO 9001:2015",
      "Commercial Grade"
    ],
    "price": 58000,
    "comparePrice": 68000,
    "images": [
      "/images/catalog/clicked-v2/pw-x1-1150e-186fa-diesel-hero.webp",
      "/images/catalog/clicked-v2/pw-x1-1150e-186fa-diesel-side.webp",
      "/images/catalog/clicked-v2/pw-x1-1150e-186fa-diesel-front.webp",
      "/images/catalog/clicked-v2/pw-x1-1150e-186fa-diesel-rear.webp"
    ],
    "specs": {
      "Starting": "Manual",
      "Transmission": "Gear Drive",
      "Displacement": "406 cc",
      "Fuel": "Diesel",
      "Consumption": "650 ml / hour",
      "RPM": "3000",
      "RPM Rotary": "800",
      "Driving Mode": "Gear",
      "Gear": "1, 0, 2, 0, R",
      "Tilling Width": "135 cms (48 inch) Adjustable",
      "Tilling Depth": "10 cm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": null,
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "kg-1150d-electric",
    "category": "power-weeders",
    "name": "KrishiGears KG-1150D Diesel (Electric Start) (7.5 HP, Diesel)",
    "model": "KG-1150D Diesel (Electric Start)",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "ISO 9001:2015",
      "Commercial Grade"
    ],
    "price": 68000,
    "comparePrice": 78000,
    "images": [
      "/images/catalog/clicked-v2/pw-x1-1150e-186fa-diesel-hero.webp",
      "/images/catalog/clicked-v2/pw-x1-1150e-186fa-diesel-side.webp",
      "/images/catalog/clicked-v2/pw-x1-1150e-186fa-diesel-front.webp",
      "/images/catalog/clicked-v2/pw-x1-1150e-186fa-diesel-rear.webp"
    ],
    "specs": {
      "Starting": "Electric",
      "Transmission": "Gear Drive",
      "Displacement": "406 cc",
      "Fuel": "Diesel",
      "Consumption": "650 ml / hour",
      "RPM": "3000",
      "RPM Rotary": "800",
      "Driving Mode": "Gear",
      "Gear": "1, 0, 2, 0, R",
      "Tilling Width": "135 cms (48 inch) Adjustable",
      "Tilling Depth": "10 cm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": null,
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "kg-188d-recoil",
    "category": "power-weeders",
    "name": "KrishiGears KG-188D Diesel (Recoil) (7.5 HP max, Diesel / 5.5 Litre)",
    "model": "KG-188D Diesel (Recoil)",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "ISO 9001:2015",
      "Commercial Grade"
    ],
    "price": 68000,
    "comparePrice": 78000,
    "images": [
      "/images/catalog/clicked-v2/pw-12hp-188fa-1200k-hero.webp",
      "/images/catalog/clicked-v2/pw-12hp-188fa-1200k-front.webp",
      "/images/catalog/clicked-v2/pw-12hp-188fa-1200k-side.webp",
      "/images/catalog/clicked-v2/pw-12hp-188fa-1200k-rear.webp",
      "/images/catalog/clicked-v2/pw-12hp-188fa-1200k-nameplate.webp"
    ],
    "specs": {
      "Starting": "Recoil",
      "Transmission": "Gear Drive",
      "Power": "7.5 HP max",
      "Displacement": "406 cc",
      "Fuel": "Diesel / 5.5 Litre",
      "Consumption": "650 ml / hour",
      "RPM": "3000",
      "RPM Rotary": "800",
      "Gear": "1, 0, 2, 0, R",
      "Tilling Width": "135 cms (48 inch) Adjustable",
      "Tilling Depth": "10 cm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": null,
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "kg-188d-electric",
    "category": "power-weeders",
    "name": "KrishiGears KG-188D Diesel (Electric Start) (7.5 HP max, Diesel / 5.5 Litre)",
    "model": "KG-188D Diesel (Electric Start)",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "ISO 9001:2015",
      "Commercial Grade"
    ],
    "price": 68000,
    "comparePrice": 78000,
    "images": [
      "/images/catalog/clicked-v2/pw-12hp-188fa-1200k-hero.webp",
      "/images/catalog/clicked-v2/pw-12hp-188fa-1200k-front.webp",
      "/images/catalog/clicked-v2/pw-12hp-188fa-1200k-side.webp",
      "/images/catalog/clicked-v2/pw-12hp-188fa-1200k-rear.webp",
      "/images/catalog/clicked-v2/pw-12hp-188fa-1200k-nameplate.webp"
    ],
    "specs": {
      "Starting": "Electric",
      "Transmission": "Gear Drive",
      "Power": "7.5 HP max",
      "Displacement": "406 cc",
      "Fuel": "Diesel / 5.5 Litre",
      "Consumption": "650 ml / hour",
      "RPM": "3000",
      "RPM Rotary": "800",
      "Gear": "1, 0, 2, 0, R",
      "Tilling Width": "135 cms (48 inch) Adjustable",
      "Tilling Depth": "10 cm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": null,
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "bi-1250-pro",
    "category": "power-weeders",
    "name": "KrishiGears 1250 PRO Series (7.5 HP max, Petrol)",
    "model": "1250 PRO Series",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "ISO 9001:2015",
      "Commercial Grade"
    ],
    "price": 45000,
    "comparePrice": 52000,
    "images": [
      "/images/catalog/bi-1250-pro.webp"
    ],
    "specs": {
      "Starting": "Manual",
      "RPM": "3600",
      "Transmission": "Gear Drive",
      "RPM Rotary": "800",
      "Power": "7.5 HP max",
      "Driving Mode": "Gear",
      "Displacement": "270 cc",
      "Gear": "1, 0, 2, R",
      "Fuel": "Petrol",
      "Tilling Width": "100 cms (36 inch) Adjustable",
      "Consumption": "550 ml / hour",
      "Tilling Depth": "10 cm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": null,
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "bi-1250",
    "category": "power-weeders",
    "name": "KrishiGears 1250 Series (7.5 HP max, Petrol)",
    "model": "1250 Series",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "ISO 9001:2015",
      "Commercial Grade"
    ],
    "price": 45000,
    "comparePrice": 52000,
    "images": [
      "/images/catalog/bi-1250.webp"
    ],
    "specs": {
      "Starting": "Manual",
      "RPM": "3600",
      "Transmission": "Gear Drive",
      "RPM Rotary": "800",
      "Power": "7.5 HP max",
      "Driving Mode": "Gear",
      "Displacement": "270 cc",
      "Gear": "1, 0, 2, R",
      "Fuel": "Petrol",
      "Tilling Width": "100 cms (36 inch) Adjustable",
      "Consumption": "550 ml / hour",
      "Tilling Depth": "10 cm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": null,
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "kg-750p-diesel",
    "category": "power-weeders",
    "name": "KrishiGears KG-750P Series (7.5 HP max, Diesel)",
    "model": "KG-750P Series",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "ISO 9001:2015",
      "Commercial Grade"
    ],
    "price": 58000,
    "comparePrice": 68000,
    "images": [
      "/images/catalog/kg-750p-diesel.webp"
    ],
    "specs": {
      "Starting": "Manual",
      "RPM": "3600",
      "Transmission": "Gear Drive",
      "RPM Rotary": "800",
      "Power": "7.5 HP max",
      "Driving Mode": "Gear",
      "Displacement": "540 cc",
      "Gear": "1, 0, 2, R",
      "Fuel": "Diesel",
      "Tilling Width": "135 cms (48 inch) Adjustable",
      "Consumption": "550 ml / hour",
      "Tilling Depth": "10 cm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/92d4a0aeb3a94cdfb31cd7297bfabb82/92d4a0aeb3a94cdfb31cd7297bfabb82.SD-480p-1.2Mbps-105527851.mp4",
    "hsn": "8432",
    "gst": 5
  },
    {
    "slug": "kg-tr15d-trencher",
    "category": "commercial-contractor-fleet",
    "name": "KrishiGears KG-TR15D 15 HP Commercial Chain Trencher (Self-Propelled)",
    "model": "KG-TR15D",
    "brand": "KrishiGears",
    "badges": [
      "15 HP Diesel",
      "Self-Propelled",
      "Tungsten Chain",
      "Contractor Grade"
    ],
    "price": 350000,
    "comparePrice": null,
    "images": [
      "/images/catalog/hero-verified/tr15d-wheeled-front.webp",
      "/images/catalog/hero-verified/tr15d-wheeled-field.webp",
      "/images/catalog/hero-verified/tr15d-wheeled-side.webp",
      "/images/catalog/hero-verified/tr15d-wheeled-op.webp"
    ],
    "specs": {
      "Drive": "Self-propelled on pneumatic rubber tires (not crawler tracks)",
      "Trenching Boom": "Single or double tungsten-alloy cutting chain",
      "Engine": "15 HP / 455cc Commercial 4-Stroke OHV Diesel (Electric Start)",
      "Excavation Speed": "1 to 3 Meters/Min (~60–100 Meters/Hour)",
      "Trench Dimensions": "Single Chain: 150 mm × 900 mm (12–20 cm configurable) · Double Chain: 300 mm × 500–600 mm (25–30 cm configurable)",
      "Chain Teeth": "Carbon-steel chain with alternating left-middle-right (2+1+2) blades & cutters",
      "Drive System": "Self-Propelled Heavy-Duty Roller Chain Drive",
      "Applications": "Drip Irrigation, Optical Fiber & Electrical Conduits"
    },
    "features": [
      "Genuine KrishiGears commercial heavy-duty machinery",
      "10x faster than manual trenching crews",
      "High-tensile alloy digging chain with heat-treated sprockets",
      "PAN India delivery with verified GST tax invoice",
      "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply."
    ],
    "applications": [
      "Agricultural drip sub-main pipeline installation",
      "Solar farm electrical cabling and earthing channels",
      "Telecom fiber-optic conduit trenching",
      "Civil drainage and municipal conduit trenching"
    ],
    "benefits": [
      "Reduces manual excavation labor by 90%",
      "Clean 150–300mm trench profile (500–900mm depth depending on single or double chain) prevents pipe crushing and backfill waste",
      "Self-propelled operation allows single-operator deployment"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/c88fa597305747af88b62207d3882524/c88fa597305747af88b62207d3882524.SD-480p-1.2Mbps-105528577.mp4",
    "hsn": "8432",
    "gst": 18
  },
  {
    "slug": "kg-eea700-earthing-auger",
    "category": "commercial-contractor-fleet",
    "name": "KrishiGears KG-EEA700 7.5 HP Deep Earthing Vertical Earth Auger Rig (20 Ft Depth)",
    "model": "KG-EEA700",
    "brand": "KrishiGears",
    "badges": [
      "7.5 HP Petrol",
      "20-FT Depth Boring",
      "Heavy Trolley Rig",
      "Solar Earthing Specialist"
    ],
    "price": 48500,
    "comparePrice": null,
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/krishigears-kg-eea700-deep-earthing-auger_bd4e258d-7a81-4fd7-9aa4-42a959d60850.jpg?v=1795271982"
    ],
    "specs": {
      "Engine": "7.5 HP / 212cc 4-Stroke Commercial OHV Petrol Engine",
      "Max Boring Depth": "20 Feet (6 Meters) with Modular 5-Ft Connecting Rods",
      "Drill Bit Included": "4-Inch (100mm) Heavy-Duty Spiral Auger Bit with Carbide Tip",
      "Rig Framework": "6-Foot Heavy-Gauge Welded Steel Upright Guide Columns",
      "Mobility Chassis": "Dual Pneumatic Heavy-Duty Wheels for Rough Terrain",
      "Drive Transmission": "High-Torque Reduction Worm & Bevel Gearbox",
      "Application": "Chemical Earthing Pits, Lightning Arresters, Solar Plant Grounding"
    },
    "features": [
      "Specialist vertical earthing rig engineered for electrical and solar EPC contractors",
      "Completes a 20-foot deep vertical earthing bore in under 15 minutes",
      "Heavy trolley structure provides vertical stability and minimizes operator fatigue",
      "Modular 5-foot extension shafts with precision quick-lock coupler pins",
      "GST billed tax invoice eligible for contractor input tax credit (ITC)"
    ],
    "applications": [
      "Ground-mounted and rooftop solar power plant chemical earthing pits",
      "Substation lightning protection grounding systems",
      "Telecom tower ground grid installations",
      "Deep agricultural soil sampling and tree plantation anchoring"
    ],
    "benefits": [
      "Bores deep vertical holes with perfect 4-inch diameter for chemical earthing pipes",
      "Replaces backhoe excavation and manual laborers for earthing hole creation",
      "Fits inside standard utility vehicles and pick-ups for easy site transit"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/40866bb705394dca89771602423feb21/40866bb705394dca89771602423feb21.SD-480p-1.0Mbps-105527241.mp4",
    "hsn": "8430",
    "gst": 18
  },
  {
    "slug": "kg-fd16-dehydrator",
    "category": "commercial-contractor-fleet",
    "name": "KrishiGears Stainless Steel Commercial Food Dehydrator (12 / 24 / 48 Trays)",
    "model": "KG-FD12 / FD24 / FD48",
    "brand": "KrishiGears",
    "badges": [
      "12 / 24 / 48 Trays",
      "SUS304 Food-Grade",
      "Digital PID Control",
      "18% GST"
    ],
    "price": 45000,
    "comparePrice": 45000,
    "images": [
      "/images/catalog/hero-verified/kg-fd12.webp",
      "/images/catalog/hero-verified/kg-fd16-std.webp",
      "/images/catalog/hero-verified/kg-fd48.webp"
    ],
    "specs": {
      "Tray Capacity": "16 Removable SUS304 Food-Grade Stainless Steel Trays (400 x 380 mm)",
      "Heating Power": "1500 Watts High-Efficiency Heating Element",
      "Circulation System": "Dual Rear-Mounted Horizontal Convection Circulation Fans",
      "Temperature Range": "30°C to 90°C (Digital Touchscreen Microprocessor Control)",
      "Timer Range": "0 to 24 Hours with Automatic Auto-Cool & Shutoff",
      "Door Construction": "High-Impact Tempered Visual Glass with Magnetic Latches & LED Lighting",
      "Dimensions": "550mm (W) x 420mm (D) x 680mm (H) | Approx 23.5 kg"
    },
    "features": [
      "Commercial agribusiness dehydration machine for farm-level value addition",
      "100% Food-Grade SUS304 stainless steel chamber, shelves, and drip trays",
      "Even horizontal airflow eliminates tray rotation during commercial drying cycles",
      "Precision PID thermal regulation preserves color, aroma, and essential nutrients",
      "Supplied with verified GST invoice and 1-Year Standard Service Warranty (branded machines; OEM-approved core parts back-to-back)"
    ],
    "applications": [
      "Dehydration of onion flakes, garlic powder, ginger slices, and turmeric roots",
      "Drying of high-value culinary herbs, moringa leaves, and medicinal botanicals",
      "Dehydration of seasonal fruits (mango, banana, apple chips, tomatoes)",
      "Processing of mushrooms, chili flakes, and solar dry replacement"
    ],
    "benefits": [
      "Transforms perishable farm surplus into 12-month shelf-stable premium value products",
      "Eliminates dust, insect, and bird contamination inherent in open-air sun drying",
      "Low operating cost: draws approx. 1.2 units of electricity per operating hour"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/9e7fa4ef1bba4fa588db3863a8d8bfa5/9e7fa4ef1bba4fa588db3863a8d8bfa5.SD-480p-0.9Mbps-103907844.mp4",
    "hsn": "8419",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "kg-ea70",
    "category": "earth-augers",
    "name": "KrishiGears KG-EA70 3.5 HP (70cc) Commercial Earth Auger with Drill Bit",
    "model": "KG-EA70",
    "brand": "KrishiGears",
    "badges": [
      "3.5 HP 70cc",
      "Planetary Gear",
      "Earthing Specialist",
      "Commercial Grade"
    ],
    "price": 15400,
    "comparePrice": 18500,
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-ea70-3de94fe1_d0b35ee9-e08c-4154-86e3-01f454092317.jpg?v=1795339979"
    ],
    "specs": {
      "Engine": "3.5 HP / 70cc High-Torque 2-Stroke Petrol",
      "Reduction Gear": "Commercial Heavy-Duty Planetary Gearbox",
      "Boring Speed": "45 Seconds per 3-Foot Hole in Hard Soil",
      "Bit Compatibility": "6-inch, 8-inch, 10-inch, 12-inch Earth Drill Bits",
      "Frame": "Dual-Operator Anti-Vibration Heavy Steel Frame"
    },
    "features": [
      "Genuine KrishiGears high-output earth boring equipment",
      "High reduction planetary gear delivers extreme digging torque",
      "Includes double-spiral tungsten tipped ground drill bit",
      "PAN India delivery with full GST tax input credit invoice"
    ],
    "applications": [
      "Solar park chemical earthing pits and grounding rods",
      "Highway and agricultural boundary fencing pole erection",
      "Horticulture sapling plantation and orchard pit preparation"
    ],
    "benefits": [
      "Bores 300+ holes per day with a two-person crew",
      "Eliminates manual digging fatigue in rocky and compacted clays"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/0579288e52a34547b7aa1449649c7e77/0579288e52a34547b7aa1449649c7e77.SD-480p-1.0Mbps-105529630.mp4",
    "hsn": "8432",
    "gst": 12
  },
{
    "slug": "kg-186-backrotary",
    "category": "power-weeders",
    "name": "KrishiGears KG-186 10 HP Back Rotary Diesel Power Weeder (PTO Rotavator)",
    "model": "KG-186 Back Rotary",
    "brand": "KrishiGears",
    "badges": [
      "10 HP Diesel",
      "Commercial Duty",
      "Rear Rotary PTO",
      "Contractor Grade"
    ],
    "price": 74900,
    "comparePrice": 89900,
    "images": [
      "/images/catalog/hero-verified/x1-186-back-rotary-rear-tine.webp"
    ],
    "specs": {
      "Starting": "Manual",
      "RPM": "3000",
      "Transmission": "Gear Drive",
      "RPM Rotary": "800",
      "Power": "7.5 HP max",
      "Driving Mode": "Gear",
      "Displacement": "460 cc",
      "Gear": "1, 0, 2, R",
      "Fuel": "Diesel / 5.5 Litre",
      "Tilling Width": "135 cms (48 inch) Adjustable",
      "Consumption": "650 ml / hour",
      "Tilling Depth": "10 cm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/b5f9aad52a464610ad9a470946ddfc74/b5f9aad52a464610ad9a470946ddfc74.SD-480p-1.0Mbps-105527201.mp4",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "kg-1350-4wd",
    "category": "power-weeders",
    "name": "KrishiGears KG-1350 4WD Series (7.5 HP max, Diesel)",
    "model": "KG-1350 4WD Series",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "ISO 9001:2015",
      "Commercial Grade"
    ],
    "price": 145000,
    "comparePrice": 165000,
    "images": [
      "/images/catalog/kg-1350-4wd.webp"
    ],
    "specs": {
      "Starting": "Manual",
      "RPM": "3600",
      "Transmission": "Gear Drive",
      "RPM Rotary": "800",
      "Power": "7.5 HP max",
      "Driving Mode": "Gear",
      "Displacement": "540 cc",
      "Gear": "1, 0, 2, R",
      "Fuel": "Diesel",
      "Tilling Width": "135 cms (48 inch) Adjustable",
      "Consumption": "550 ml / hour",
      "Tilling Depth": "10 cm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": null,
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "bi-bi-600",
    "category": "power-weeders",
    "name": "KrishiGears Bi-600 ATV Series (7.5 HP, Petrol)",
    "model": "Bi-600 ATV Series",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "ISO 9001:2015",
      "Commercial Grade"
    ],
    "price": 36000,
    "comparePrice": null,
    "images": [
      "/images/catalog/bi-bi-600.webp",
      "/images/catalog/oem-x1/bi-600-atv-series-2.webp",
      "/images/catalog/oem-x1/bi-600-atv-series.webp"
    ],
    "specs": {
      "Starting": "Recoil",
      "Transmission": "Gear Drive",
      "Gear": "1, 0, 2, R",
      "Max Power": "7.5 HP",
      "Fuel": "Petrol",
      "RPM": "3600",
      "Handle Bar": "Up/Down/Left/Right Adjustable",
      "Tyre": "4.0-8",
      "Blades (Dry)": "32 pcs"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": null,
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "bi-bi-600p-h-l",
    "category": "power-weeders",
    "name": "KrishiGears Bi-600P H/l Series (7.5 HP, Petrol)",
    "model": "Bi-600P H/L Series",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "ISO 9001:2015",
      "Commercial Grade"
    ],
    "price": 36000,
    "comparePrice": null,
    "images": [
      "/images/catalog/bi-bi-600p-h-l.webp",
      "/images/catalog/oem-x1/bi-600p-hl-series.webp"
    ],
    "specs": {
      "Transmission": "Gear Drive",
      "Starting": "Manual",
      "Displacement": "212 cc",
      "Gear": "1, 0, 2, R",
      "Max Power": "7.5 HP",
      "Fuel": "Petrol",
      "RPM": "3600",
      "Handle Bar": "Up/Down/Left/Right Adjustable",
      "Tyre": "4.0-8",
      "Blades (Dry)": "32 pcs"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": null,
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "kg-mw-70-mini",
    "category": "power-weeders",
    "name": "KrishiGears KG-MW-70 Mini Weeder (7.5 HP, Petrol)",
    "model": "KG-MW-70 Mini Weeder",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "ISO 9001:2015",
      "Commercial Grade"
    ],
    "price": 24000,
    "comparePrice": 28000,
    "images": [
      "/images/catalog/kg-mw-70-mini.webp",
      "/images/catalog/oem-x1/x1-mw-70-mini-weeder.webp"
    ],
    "specs": {
      "Engine Model": "1E48F-S",
      "Engine Power": "2.2 kW / 2.99 HP / 7000 r/min",
      "Engine Displacement": "74 cc",
      "Idling Speed": "2800-3200 r/min",
      "Fuel Tank Capacity": "1200 ml",
      "Tilling Depth": "45 cm (20 inch)",
      "Capacity": "0.3-0.6 Acre/Hour"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/17fda9d5e3474e1cbfbaa7819b647a79/17fda9d5e3474e1cbfbaa7819b647a79.SD-480p-1.0Mbps-105529300.mp4",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-gr-8002-7762",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder 9 Hp Model-GR 8002 - Petrol",
    "model": "GR-8002",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 52307,
    "comparePrice": 61722,
    "images": [
      "/images/catalog/ri-gr-8002-7762.webp"
    ],
    "specs": {
      "Power": "9 Hp",
      "Engine Type": "Petrol",
      "Grade Type": "Fully-Automatic",
      "Cutting Capacity": "400-600 kg/hr",
      "Brand": "KrishiGears",
      "Model Name/Number": "GR-8002"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-ba-021-2486",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder 7.5hp Model No Ba-021 (7.5 Hp) - Petrol",
    "model": "BA-021",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 35000,
    "comparePrice": 41300,
    "images": [
      "/images/catalog/leo-ba-021-2486.webp"
    ],
    "specs": {
      "Power": "7.5 Hp",
      "Engine Type": "Petrol",
      "Grade Type": "Manual",
      "Power Source": "Petrol",
      "Brand": "KrishiGears",
      "Model Name/Number": "BA-021"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-kpe-1000-17-2343",
    "category": "power-weeders",
    "name": "KrishiGears Model - Kpe- 1000 With Radial Tyre (7.5 Hp) - Petrol",
    "model": "KPE-1000 170F Gasoline Engine 4 Stroke",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 49232,
    "comparePrice": 58094,
    "images": [
      "/images/catalog/ri-kpe-1000-17-2343.webp"
    ],
    "specs": {
      "Power": "7.5 Hp",
      "Engine Type": "Petrol",
      "Grade Type": "Fully-Automatic",
      "Power Source": "Petrol",
      "Brand": "KrishiGears",
      "Model no": "KPE-1000 170F Gasoline Engine 4 Stroke"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-no-kpd-1350-2352",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder 10 Hp Model No Kpd-1350 E - Diesel",
    "model": "No Kpd-1350 E",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 80000,
    "comparePrice": 94400,
    "images": [
      "/images/catalog/ri-no-kpd-1350-2352.webp"
    ],
    "specs": {
      "Engine Power": "10 hp",
      "Working Width": "1350 mm",
      "Fuel Type": "Diesel",
      "Grade Type": "Semi-Automatic",
      "Engine Type": "Diesel",
      "Starting System": "Recoil + Self"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-kpe-1000-2342",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Model - Kpe - 1000 (7.5 Hp) - Diesel",
    "model": "KPE-1000",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 43847,
    "comparePrice": 51739,
    "images": [
      "/images/catalog/ri-kpe-1000-2342.webp"
    ],
    "specs": {
      "Power": "7.5 Hp",
      "Grade Type": "Semi-Automatic",
      "Power Source": "Diesel",
      "Brand": "KrishiGears",
      "Model no": "KPE-1000"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-kp-750-2344",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Model Kp-750 (5 Hp) - Petrol",
    "model": "KP-750",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 32307,
    "comparePrice": 38122,
    "images": [
      "/images/catalog/ri-kp-750-2344.webp"
    ],
    "specs": {
      "Power": "5 Hp",
      "Engine Type": "Petrol",
      "Grade Type": "Manual",
      "Power Source": "Petrol",
      "Brand": "KrishiGears",
      "Model no": "KP-750"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-kpd-1000-2347",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Model Kpd - 1000 (7.5 Hp) - Diesel",
    "model": "KPD-1000",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 52307,
    "comparePrice": 61722,
    "images": [
      "/images/catalog/ri-kpd-1000-2347.webp"
    ],
    "specs": {
      "Power": "7.5 Hp",
      "Engine Type": "Diesel",
      "Grade Type": "Manual",
      "Power Source": "Diesel",
      "Brand": "KrishiGears",
      "Model no": "KPD-1000"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-kpde-1000-2348",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Model Kpde - 1000 (7.5 Hp) - Diesel",
    "model": "KPDE-1000",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 66154,
    "comparePrice": 78062,
    "images": [
      "/images/catalog/ri-kpde-1000-2348.webp"
    ],
    "specs": {
      "Power": "7.5 Hp",
      "Engine Type": "Diesel",
      "Grade Type": "Semi-Automatic",
      "Power Source": "Battery",
      "Brand": "KrishiGears",
      "Model no": "KPDE-1000"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-kpd-1350-2349",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Model Kpd- 1350 (10 hp) - Diesel",
    "model": "Kpd- 1350",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 71000,
    "comparePrice": 83780,
    "images": [
      "/images/catalog/ri-kpd-1350-2349.webp"
    ],
    "specs": {
      "Engine Power": "10 hp",
      "Working Width": "1350 mm",
      "Fuel Type": "Diesel",
      "Grade Type": "Manual",
      "Engine Type": "Diesel",
      "Starting System": "Recoil Start"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-kp-1050-ae-2350",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Model KP-1050 AE (9 HP) - Petrol",
    "model": "KP-1050-AE",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 66154,
    "comparePrice": 78062,
    "images": [
      "/images/catalog/ri-kp-1050-ae-2350.webp"
    ],
    "specs": {
      "Engine Type": "Petrol",
      "Grade Type": "Manual",
      "Power Source": "Battery",
      "Brand": "KrishiGears",
      "Model no": "KP-1050 AE",
      "Power": "9 Hp"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-kpe-1050-a-2351",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder 10hp Model No Kpe-1050 A (10 Hp) - Diesel",
    "model": "KPE-1050 A",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 55385,
    "comparePrice": 65354,
    "images": [
      "/images/catalog/ri-kpe-1050-a-2351.webp"
    ],
    "specs": {
      "Power": "10 Hp",
      "Grade Type": "Manual",
      "Power Source": "Diesel",
      "Brand": "KrishiGears",
      "Model no": "KPE-1050 A"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-sc-820-6698",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder 7.5 Hp Sc -820 - Petrol",
    "model": "SC -820",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 34616,
    "comparePrice": 40847,
    "images": [
      "/images/catalog/ri-sc-820-6698.webp"
    ],
    "specs": {
      "Power": "7.5 Hp",
      "Engine Type": "Petrol",
      "Grade Type": "Manual",
      "Brand": "KrishiGears",
      "Model": "SC -820"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-sc-55-6691",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Model Sc - 55 (7.5 Hp) - Petrol",
    "model": "SC -55",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 30000,
    "comparePrice": 35400,
    "images": [
      "/images/catalog/ri-sc-55-6691.webp"
    ],
    "specs": {
      "Power": "7.5 Hp",
      "Engine Type": "Petrol",
      "Grade Type": "Manual",
      "Power Source": "Petrol",
      "Brand": "KrishiGears",
      "MODEL": "SC -55"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-model-no-kp-2341",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Model - Kp - 1000 (7.5 Hp) - Petrol",
    "model": "Model No KP-1000",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 35000,
    "comparePrice": 41300,
    "images": [
      "/images/catalog/ri-model-no-kp-2341.webp"
    ],
    "specs": {
      "Power": "7.5 Hp",
      "Engine Type": "Petrol",
      "Grade Type": "Semi-Automatic",
      "Power Source": "Petrol",
      "Brand": "KrishiGears",
      "Model": "Model No KP-1000"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-sc-1150-6699",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Model Sc - 1150 (9 Hp) - Petrol",
    "model": "SC -1150",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 40000,
    "comparePrice": 47200,
    "images": [
      "/images/catalog/ri-sc-1150-6699.webp"
    ],
    "specs": {
      "Power": "9 Hp",
      "Engine Type": "Petrol",
      "Grade Type": "Manual",
      "Power Source": "Petrol",
      "Brand": "KrishiGears",
      "Model": "SC -1150"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-kpd-1350-e-2356",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Model KPD- 1350-E (6 Hp) - OHV 4-Stroke",
    "model": "KPD- 1350-E",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 44000,
    "comparePrice": 51920,
    "images": [
      "/images/catalog/ri-kpd-1350-e-2356.webp"
    ],
    "specs": {
      "Power": "6 Hp",
      "Grade Type": "Semi-Automatic",
      "Engine Type": "OHV 4-Stroke",
      "Usage/Application": "Agriculture",
      "Tilling Width": "60 cm",
      "Fuel Tank Capacity": "3.6 L"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-sc-1000-d-4542",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Model Sc - 1000-D (12 HP) - 4 Stroke",
    "model": "Sc - 1000-D",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 141538,
    "comparePrice": 167015,
    "images": [
      "/images/catalog/ri-sc-1000-d-4542.webp"
    ],
    "specs": {
      "Engine Power": "12 HP",
      "Fuel": "Diesel",
      "Working Width": "4 feet",
      "Fuel Type": "Diesel",
      "Engine Type": "4 Stroke",
      "Grade Type": "Semi-Automatic"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-kp-1050-a-e-5777",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Model KP- 1050 A E (9 Hp) - Petrol",
    "model": "KP- 1050 A E",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 30000,
    "comparePrice": 35400,
    "images": [
      "/images/catalog/ri-kp-1050-a-e-5777.webp"
    ],
    "specs": {
      "Power": "9 Hp",
      "Material": "Metal",
      "Engine Type": "Petrol",
      "Grade Type": "Fully-Automatic",
      "Usage/Application": "Office",
      "Color": "RED"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-kp-500-2346",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Model Kp- 500 (5 Hp) - Petrol",
    "model": "KP-500",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 52307,
    "comparePrice": 61722,
    "images": [
      "/images/catalog/ri-kp-500-2346.webp"
    ],
    "specs": {
      "Power": "5 Hp",
      "Engine Type": "Petrol",
      "Grade Type": "Manual",
      "Power Source": "Petrol",
      "Brand": "KrishiGears",
      "Model no": "KP-500"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-sc-800-6692",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Model - Sc- 800 (7.5 Hp) - Petrol",
    "model": "SC -800",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 29231,
    "comparePrice": 34493,
    "images": [
      "/images/catalog/ri-sc-800-6692.webp"
    ],
    "specs": {
      "Power": "7.5 Hp",
      "Engine Type": "Petrol",
      "Grade Type": "Manual",
      "Power Source": "Petrol",
      "Brand": "KrishiGears",
      "Model": "SC -800"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-fj-1200-0927",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Model Fj -1200",
    "model": "Fj -1200",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 150000,
    "comparePrice": 177000,
    "images": [
      "/images/catalog/ri-fj-1200-0927.webp"
    ],
    "specs": {
      "Fuel Tank Capacity": "1 L",
      "Fuel": "Petrol",
      "Usage/Application": "Agriculture",
      "Net Power Output": "9 hp / 6.3kW, 3600 RPM",
      "Fuel Consumption": "2.4 L per hour, 3600 RPM",
      "Wheels": "4.00 x 8 Agricultural"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-fj-600-ho-2081",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Model Fj - 600 Honda Powered (7.5 Hp)",
    "model": "Fj - 600 Honda Powered",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 61539,
    "comparePrice": 72616,
    "images": [
      "/images/catalog/ri-fj-600-ho-2081.webp"
    ],
    "specs": {
      "Power": "7.5 Hp",
      "Brand": "KrishiGears"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-254022073-2073",
    "category": "power-weeders",
    "name": "KrishiGears Power Tiller Sc -90 7.5hp - 4 Stroke",
    "model": "KG-PT-SC90",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 30000,
    "comparePrice": 35400,
    "images": [
      "/images/catalog/ri-254022073-2073.webp"
    ],
    "specs": {
      "Fuel Type": "Petrol, Petrol",
      "Engine Type": "4 Stroke",
      "Starting System": "Manual",
      "No of Gears": "2 + 2 forward",
      "Number of Tynes": "6 tynes",
      "Displacement": "208 CC"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-gx-160-2719",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder 7.5 Hp Model Gx-160 - 4 Stroke",
    "model": "Gx-160",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 38000,
    "comparePrice": 44840,
    "images": [
      "/images/catalog/ri-gx-160-2719.webp"
    ],
    "specs": {
      "Engine Power": "7.5 HP",
      "Fuel": "Petrol",
      "Fuel Type": "Petrol",
      "Working Width": "7 feet",
      "Engine Type": "4 Stroke",
      "Fuel Tank Capacity": "3 Litre"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-sc-1000-8480",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Model - Sc-1000 (7.5 HP) - 4 Stroke OHV Petrol Engine",
    "model": "Sc-1000",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 33000,
    "comparePrice": 38940,
    "images": [
      "/images/catalog/ri-sc-1000-8480.webp"
    ],
    "specs": {
      "Engine Power": "7.5 HP",
      "Fuel": "Petrol",
      "Fuel Type": "Petrol",
      "Working Width": "4 feet",
      "Engine Type": "4 Stroke OHV Petrol Engine",
      "Fuel Tank Capacity": "3.5 Litre"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-sc-1000-s-7307",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Model - Sc 1000-S (7.5 HP) - 170F Gasoline Engine 4 Stroke OHV Petrol Engine",
    "model": "Sc 1000-S",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 40000,
    "comparePrice": 47200,
    "images": [
      "/images/catalog/ri-sc-1000-s-7307.webp"
    ],
    "specs": {
      "Engine Power": "7.5 HP",
      "Fuel": "Petrol",
      "Fuel Type": "Petrol",
      "Working Width": "7 feet",
      "Engine Type": "170F Gasoline Engine 4 Stroke OHV Petrol Engine",
      "Fuel Tank Capacity": "3 Litre"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-kp-1250-8465",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Model-Kp 1250 (7.5 Hp) - Petrol",
    "model": "Kp 1250",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 37000,
    "comparePrice": 43660,
    "images": [
      "/images/catalog/ri-kp-1250-8465.webp"
    ],
    "specs": {
      "Power": "7.5 Hp",
      "Engine Type": "Petrol",
      "Grade Type": "Manual",
      "Power Source": "Petrol",
      "Brand": "KrishiGears"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-cg-530-0002",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Model Cg - 530 (3 hp) - 2 stroke",
    "model": "Cg - 530",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 13077,
    "comparePrice": 15431,
    "images": [
      "/images/catalog/ri-cg-530-0002.webp"
    ],
    "specs": {
      "Engine Power": "3 hp",
      "Fuel": "Petrol",
      "Fuel Type": "Petrol",
      "Working Width": "7 feet",
      "Engine Type": "2 stroke",
      "Fuel Tank Capacity": "3 Litre"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-sc-1000-z-e-3146",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Model Sc 1000 Z- E (10 Hp) - Diesel",
    "model": "Sc 1000 Z- E",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 80000,
    "comparePrice": 94400,
    "images": [
      "/images/catalog/ri-sc-1000-z-e-3146.webp"
    ],
    "specs": {
      "Power": "10 Hp",
      "Engine Type": "Diesel",
      "Grade Type": "Semi-Automatic",
      "Power Source": "Diesel",
      "Brand": "KrishiGears"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-cg-600-3322",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Model - Cg - 600 (3 Hp) - Petrol",
    "model": "Cg - 600",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 22308,
    "comparePrice": 26323,
    "images": [
      "/images/catalog/ri-cg-600-3322.webp"
    ],
    "specs": {
      "Power": "3 Hp",
      "Engine Type": "Petrol",
      "Grade Type": "Manual",
      "Power Source": "Petrol",
      "Brand": "KrishiGears"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-cg-520-4521",
    "category": "power-weeders",
    "name": "KrishiGears Mini Tiller Model Cg 520 (2.4 Hp / 52 Cc) Cg 530 - 2-Stroke",
    "model": "Cg 520",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 13077,
    "comparePrice": 15431,
    "images": [
      "/images/catalog/leo-cg-520-4521.webp"
    ],
    "specs": {
      "Tiller Type": "Mini",
      "Fuel Type": "Petrol",
      "Engine Type": "2-Stroke",
      "Working Width": "7 feet",
      "Starting System": "Manual",
      "Number of Gears": "2 + 2 forward"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-295837443-7443",
    "category": "brush-cutters",
    "name": "KrishiGears Side Pack Brushcutter CG-530 (2.4 HP) - 2 Stroke",
    "model": "KG-BC-CG530-SP",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 8924,
    "comparePrice": 10530,
    "images": [
      "/images/catalog/leo-295837443-7443.webp"
    ],
    "specs": {
      "Engine Displacement": "52 cc",
      "Engine Type": "2 Stroke",
      "Mounting Type": "Side Pack",
      "Power Source": "Petrol",
      "Power Output": "2.4 HP",
      "Handle Type": "Bike Handle (U)"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-cg-680-0294",
    "category": "power-weeders",
    "name": "KrishiGears Mini Tiller - Model CG-680 - 2-Stroke",
    "model": "CG-680",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 12000,
    "comparePrice": 14160,
    "images": [
      "/images/catalog/leo-cg-680-0294.webp"
    ],
    "specs": {
      "Tiller Type": "Mini",
      "Fuel": "Gas, Petrol",
      "Engine Type": "2-Stroke",
      "Working Width": "6 feet",
      "Starting System": "Manual",
      "Number of Gears": "1 + 1 forward"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-253407350-7350",
    "category": "farm-machinery",
    "name": "KrishiGears Chain Saw 62 Cc 2 Stroke (2.2 kW)",
    "model": "KG-CS-62CC",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 20000,
    "comparePrice": 23600,
    "images": [
      "/images/catalog/leo-253407350-7350.webp"
    ],
    "specs": {
      "Engine Displacement": "62 cc",
      "Bar Length": "22 inch",
      "Engine Power": "2.2 kW",
      "Chain Pitch": "0.325 inch",
      "Fuel Mixture Ratio": "25:1"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Orchard tree pruning & thinning",
      "Firewood & timber cutting",
      "Farm boundary tree maintenance"
    ],
    "benefits": [
      "High-torque engine for fast, clean wood cutting",
      "Inertia-activated chain brake for operator safety",
      "Automated chain lubrication system"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-rover-850-sp-1843",
    "category": "lawn-mowers",
    "name": "KrishiGears Walk Behind Mowers Model ROVER-850 SP (5.5 HP)",
    "model": "ROVER-850 SP",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 20000,
    "comparePrice": 23600,
    "images": [
      "/images/catalog/leo-rover-850-sp-1843.webp"
    ],
    "specs": {
      "Cutting Width": "18\"",
      "Cutting Height": "25 mm",
      "Forward Speed": "Adjustable",
      "Power": "5.5 HP",
      "Color": "Red",
      "Size": "15 to 55 L"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-254165680-5680",
    "category": "farm-machinery",
    "name": "KrishiGears Earth Auger Wheel Type 3.5hp / 68cc",
    "model": "KG-EA-68CC",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 28000,
    "comparePrice": 33040,
    "images": [
      "/images/catalog/leo-254165680-5680.webp"
    ],
    "specs": {
      "Drill Diameter": "More Than 18 inch",
      "Material": "7.5 HP 4 Stroke Air Cooled Petrol Engine",
      "Color": "black/red",
      "Weight": "16kgs",
      "Digging Depth": "18kgs",
      "Capacity": "3 Ltrs"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Fencing post hole drilling",
      "Tree plantation & orchard pitting",
      "Soil sampling & pole foundation holes"
    ],
    "benefits": [
      "Digs 2.5–3 ft deep post holes in under 60 seconds",
      "High-torque gear reduction for stony & hard-crust soils",
      "Dual-operator safety handle bars with emergency throttle stop"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-wp-15-2557",
    "category": "farm-machinery",
    "name": "KrishiGears Water Pump Model Wp -15 (1 HP) - 4 Stroke",
    "model": "Wp -15",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 9923,
    "comparePrice": 11709,
    "images": [
      "/images/catalog/leo-wp-15-2557.webp"
    ],
    "specs": {
      "Power": "1 HP",
      "Power Source": "Petrol",
      "Engine Type": "4 Stroke",
      "Automation Grade": "Automatic",
      "Pump Size": "25 mm",
      "Max Flow Rate": "170 Lpm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Agricultural field irrigation",
      "Well and canal water lifting",
      "Emergency field de-watering & construction drainage"
    ],
    "benefits": [
      "High discharge volume with robust fuel-efficient engine",
      "Corrosion-resistant aluminium pump casing",
      "Compact carry frame for easy field mobility"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8413",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-303454139-4139",
    "category": "brush-cutters",
    "name": "KrishiGears Rotary Slasher Shrub Master (10 hp) - Petrol",
    "model": "KG-RS-10HP",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 80000,
    "comparePrice": 94400,
    "images": [
      "/images/catalog/leo-303454139-4139.webp"
    ],
    "specs": {
      "Cutting Capacity": "400 kg/hr",
      "Power": "10 hp",
      "Grade Type": "Semi-Automatic",
      "Engine Type": "Petrol",
      "Country of Origin": "Made in India"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-392-9514",
    "category": "lawn-mowers",
    "name": "KrishiGears Rotary Lawn Mower Model 392 (7.5 HP) - Petrol",
    "model": "392",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 28461,
    "comparePrice": 33584,
    "images": [
      "/images/catalog/leo-392-9514.webp"
    ],
    "specs": {
      "Power Source": "Petrol",
      "Drive Type": "Push",
      "Cutting Width": "20 Inch",
      "Engine Power": "7.5 HP",
      "Cutting Height": "50 mm",
      "Grass Collector": "With Collector"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-393-9876",
    "category": "lawn-mowers",
    "name": "KrishiGears Rotary Lawn Mower Model 393 (7.5 HP) - Petrol",
    "model": "393",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 32308,
    "comparePrice": 38123,
    "images": [
      "/images/catalog/leo-393-9876.webp"
    ],
    "specs": {
      "Power Source": "Petrol",
      "Drive Type": "Self Propelled",
      "Cutting Width": "20 Inch",
      "Forward Speed": "Adjustable",
      "Engine Power": "7.5 HP",
      "Cutting Height": "50 mm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-0378-1872",
    "category": "lawn-mowers",
    "name": "KrishiGears Wheel Type Manual Lawn Mower (steel Frame) (Model 0378 )",
    "model": "0378",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 4000,
    "comparePrice": 4720,
    "images": [
      "/images/catalog/leo-0378-1872.webp"
    ],
    "specs": {
      "Cutting Height": "75 mm",
      "Number Of Blades": "6 blades",
      "Cutting Width": "14\"",
      "Forward Speed": "Adjustable",
      "Drive Type": "Push",
      "Grass Collector": "With Collector"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-297634235-4235",
    "category": "farm-machinery",
    "name": "KrishiGears Chaff Cutter Machine - Electric",
    "model": "KG-CC-ELEC",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 17500,
    "comparePrice": 20650,
    "images": [
      "/images/catalog/leo-297634235-4235.webp"
    ],
    "specs": {
      "Type": "Heavy Duty",
      "Power Source": "Electric",
      "Feed Material": "Corn Stalk",
      "Output Mechanism": "Side Discharge",
      "Machine Feed": "Corn Stalk",
      "Transmission Type": "Gear"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Dairy farm cattle fodder preparation",
      "Dry and green crop residue chopping",
      "Silage preparation for livestock"
    ],
    "benefits": [
      "High output capacity for dairy herds of 10 to 50 cattle",
      "Tempered high-carbon cutting blades for uniform fodder size",
      "Heavy-duty vibration-free steel frame"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8436",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-chain-saw-sh-6799",
    "category": "power-weeder-spare-parts",
    "name": "KrishiGears Electric Chain Sharpener",
    "model": "Chain Saw Sharpener",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 4308,
    "comparePrice": 5083,
    "images": [
      "/images/catalog/leo-chain-saw-sh-6799.webp"
    ],
    "specs": {
      "Voltage": "250W",
      "Model Name/Number": "Chain Saw Sharpener"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Routine seasonal maintenance & overhaul",
      "Field breakdown repair & component replacement"
    ],
    "benefits": [
      "OEM dimensional specifications; verify measurements on your existing part before ordering",
      "High-carbon and heat-treated metallurgy for extended operating life",
      "Genuine replacement spare parts (PAN-India GST supply)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-34586930-6930",
    "category": "power-weeder-spare-parts",
    "name": "KrishiGears Cast Iron Clutch Brush Cutter - Petrol/Diesel",
    "model": "KG-SP-CLUTCH-BC",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 300,
    "comparePrice": 354,
    "images": [
      "/images/catalog/leo-34586930-6930.webp"
    ],
    "specs": {
      "Power Source": "Petrol/Diesel",
      "Material": "Cast Iron",
      "Usage/Application": "Brush Cutter",
      "Weight": "290 gm",
      "Color": "Grey",
      "Pack Type": "Box"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Routine seasonal maintenance & overhaul",
      "Field breakdown repair & component replacement"
    ],
    "benefits": [
      "OEM dimensional specifications; verify measurements on your existing part before ordering",
      "High-carbon and heat-treated metallurgy for extended operating life",
      "Genuine replacement spare parts (PAN-India GST supply)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8407",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-34586928-6928",
    "category": "power-weeder-spare-parts",
    "name": "KrishiGears Carburetor For Brush Cutter Parts",
    "model": "KG-SP-CARB-BC",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 750,
    "comparePrice": 885,
    "images": [
      "/images/catalog/leo-34586928-6928.webp"
    ],
    "specs": {
      "Power Source": "Petrol / 2-Stroke",
      "Material": "Aluminium",
      "Usage/Application": "Brush Cutter",
      "Displacement": "25.4 cc",
      "Engine": "2-stroke / 4-stroke",
      "Pack Type": "Box",
      "Engine Compatibility": "43cc / 52cc 2-Stroke Engines"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Routine seasonal maintenance & overhaul",
      "Field breakdown repair & component replacement"
    ],
    "benefits": [
      "OEM dimensional specifications; verify measurements on your existing part before ordering",
      "High-carbon and heat-treated metallurgy for extended operating life",
      "Genuine replacement spare parts (PAN-India GST supply)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8407",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-34586965-6965",
    "category": "power-weeder-spare-parts",
    "name": "KrishiGears Tap N GO Brush Cutter - Petrol/Diesel",
    "model": "KG-SP-TAPNGO",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 250,
    "comparePrice": 295,
    "images": [
      "/images/catalog/leo-34586965-6965.webp"
    ],
    "specs": {
      "Power Source": "Petrol/Diesel",
      "Material": "Plastic",
      "Usage/Application": "Brush Cutter",
      "Color": "Red",
      "Pack Type": "Box",
      "Width": "5inch"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Routine seasonal maintenance & overhaul",
      "Field breakdown repair & component replacement"
    ],
    "benefits": [
      "OEM dimensional specifications; verify measurements on your existing part before ordering",
      "High-carbon and heat-treated metallurgy for extended operating life",
      "Genuine replacement spare parts (PAN-India GST supply)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-303454205-4205",
    "category": "power-weeder-spare-parts",
    "name": "KrishiGears Brush Cutter Trimmer Line",
    "model": "KG-SP-TRIM-LINE",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 600,
    "comparePrice": 708,
    "images": [
      "/images/catalog/leo-303454205-4205.webp"
    ],
    "specs": {
      "Size": "2.5 mm",
      "Brand": "KrishiGears",
      "Length": "52 METER",
      "Color": "GREEN",
      "Country of Origin": "Made in India"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Routine seasonal maintenance & overhaul",
      "Field breakdown repair & component replacement"
    ],
    "benefits": [
      "OEM dimensional specifications; verify measurements on your existing part before ordering",
      "High-carbon and heat-treated metallurgy for extended operating life",
      "Genuine replacement spare parts (PAN-India GST supply)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-34586948-6948",
    "category": "power-weeder-spare-parts",
    "name": "KrishiGears Cast Iron Spark Plug Cap For Brush Cutter",
    "model": "KG-SP-SPARK-CAP",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 100,
    "comparePrice": 118,
    "images": [
      "/images/catalog/leo-34586948-6948.webp"
    ],
    "specs": {
      "Power Source": "Electric",
      "Material": "Cast Iron",
      "Usage/Application": "Brush Cutter",
      "Size": "1/4\"",
      "Pack Type": "Box",
      "Weight": "1.6 ounces",
      "Engine Compatibility": "Brush Cutter & Power Weeder Petrol Engines"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Routine seasonal maintenance & overhaul",
      "Field breakdown repair & component replacement"
    ],
    "benefits": [
      "OEM dimensional specifications; verify measurements on your existing part before ordering",
      "High-carbon and heat-treated metallurgy for extended operating life",
      "Genuine replacement spare parts (PAN-India GST supply)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8407",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-26277631-7631",
    "category": "power-weeder-spare-parts",
    "name": "KrishiGears Brush Cutter Spare Parts",
    "model": "KG-SP-BC-PARTS",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 100,
    "comparePrice": 118,
    "images": [
      "/images/catalog/leo-26277631-7631.webp"
    ],
    "specs": {
      "Part type": "Trimmer head",
      "Compatible brand": "KrishiGears / Universal",
      "Suitable engine cc": "52 cc",
      "Material": "Alunimium",
      "Shaft size": "28 mm",
      "Model reference": "CG- 530"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Routine seasonal maintenance & overhaul",
      "Field breakdown repair & component replacement"
    ],
    "benefits": [
      "OEM dimensional specifications; verify measurements on your existing part before ordering",
      "High-carbon and heat-treated metallurgy for extended operating life",
      "Genuine replacement spare parts (PAN-India GST supply)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-34586968-6968",
    "category": "power-weeder-spare-parts",
    "name": "KrishiGears 5 INCH 2 Tooth Brush Cutter Blade",
    "model": "KG-SP-BLD-2T",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 300,
    "comparePrice": 354,
    "images": [
      "/images/catalog/leo-34586968-6968.webp"
    ],
    "specs": {
      "Power Source": "Electric",
      "Size": "5 Inch",
      "Usage/Application": "Brush Cutter",
      "Material": "HSS",
      "Color": "Black",
      "Pack Type": "Box",
      "Compatibility": "Universal 20mm/25.4mm Arbor (Petrol & Cordless Trimmers)"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Routine seasonal maintenance & overhaul",
      "Field breakdown repair & component replacement"
    ],
    "benefits": [
      "OEM dimensional specifications; verify measurements on your existing part before ordering",
      "High-carbon and heat-treated metallurgy for extended operating life",
      "Genuine replacement spare parts (PAN-India GST supply)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8202",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-34586974-6974",
    "category": "power-weeder-spare-parts",
    "name": "KrishiGears 10 INCH HSS Brush Cutter Blades",
    "model": "KG-SP-BLD-10HSS",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 400,
    "comparePrice": 472,
    "images": [
      "/images/catalog/leo-34586974-6974.webp"
    ],
    "specs": {
      "Color": "Silver",
      "Material": "HSS",
      "Usage/Application": "Brush Cutter",
      "Blade Diameter": "10 inch",
      "Number Of Teeth": "80 Teeth",
      "Packaging Type": "Box"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Routine seasonal maintenance & overhaul",
      "Field breakdown repair & component replacement"
    ],
    "benefits": [
      "OEM dimensional specifications; verify measurements on your existing part before ordering",
      "High-carbon and heat-treated metallurgy for extended operating life",
      "Genuine replacement spare parts (PAN-India GST supply)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8202",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-34586983-6983",
    "category": "power-weeder-spare-parts",
    "name": "KrishiGears 10 INCH Silver 100 T Brush Cutter Blade",
    "model": "KG-SP-BLD-100T",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 400,
    "comparePrice": 472,
    "images": [
      "/images/catalog/leo-34586983-6983.webp"
    ],
    "specs": {
      "Usage/Application": "Brush Cutter",
      "Material": "Steel",
      "Color": "Silver",
      "Packaging Type": "Box",
      "Number Of Teeth": "100 Teeth",
      "Blade Diameter": "10 inch"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Routine seasonal maintenance & overhaul",
      "Field breakdown repair & component replacement"
    ],
    "benefits": [
      "OEM dimensional specifications; verify measurements on your existing part before ordering",
      "High-carbon and heat-treated metallurgy for extended operating life",
      "Genuine replacement spare parts (PAN-India GST supply)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8202",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-34586972-6972",
    "category": "power-weeder-spare-parts",
    "name": "KrishiGears 2 Tooth Brush Cutter Blade",
    "model": "KG-SP-BLD-2T-STD",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 300,
    "comparePrice": 354,
    "images": [
      "/images/catalog/leo-34586972-6972.webp"
    ],
    "specs": {
      "Blade type": "3 teeth",
      "Blade diameter": "255 mm",
      "Bore size": "25.4 mm",
      "Size": "10 Inch",
      "Usage/Application": "Brush Cutter",
      "Material": "Steel"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Routine seasonal maintenance & overhaul",
      "Field breakdown repair & component replacement"
    ],
    "benefits": [
      "OEM dimensional specifications; verify measurements on your existing part before ordering",
      "High-carbon and heat-treated metallurgy for extended operating life",
      "Genuine replacement spare parts (PAN-India GST supply)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8202",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-397-9478",
    "category": "lawn-mowers",
    "name": "KrishiGears Wheel Type Lawn Mower Model- 397",
    "model": "397",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 7794,
    "comparePrice": 9197,
    "images": [
      "/images/catalog/leo-397-9478.webp"
    ],
    "specs": {
      "Cutting Width": "14 Inch",
      "Cutting Height": "15 mm",
      "Brand": "KrishiGears",
      "Usage/Application": "Grass Cutting",
      "Structure": "Special Hardened Iron Frame"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-391-7692",
    "category": "lawn-mowers",
    "name": "KrishiGears Rotary Lawn Mower Model 391 (5 hp 139 cc)",
    "model": "391",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 33846,
    "comparePrice": 39938,
    "images": [
      "/images/catalog/leo-391-7692.webp"
    ],
    "specs": {
      "Cutting Width": "18 Inch",
      "Cutting Height": "50 mm",
      "Forward Speed": "Adjustable",
      "Power": "5 hp 139 cc",
      "Color": "Red"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-395-9215",
    "category": "lawn-mowers",
    "name": "KrishiGears Rotary Lawn Mower Model 395 - Petrol",
    "model": "395",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 36000,
    "comparePrice": 42480,
    "images": [
      "/images/catalog/leo-395-9215.webp"
    ],
    "specs": {
      "Power Source": "Petrol",
      "Drive Type": "Self Propelled",
      "Cutting Width": "20 Inch",
      "Forward Speed": "Adjustable",
      "Cutting Height": "25 mm",
      "Grass Collector": "With Collector"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-zf-6123-4367",
    "category": "lawn-mowers",
    "name": "KrishiGears Rotary Lawn Mower Model ZF - 6123 (1600 W) - Electric",
    "model": "ZF - 6123",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 13847,
    "comparePrice": 16339,
    "images": [
      "/images/catalog/leo-zf-6123-4367.webp"
    ],
    "specs": {
      "Power Source": "Electric",
      "Drive Type": "Push",
      "Cutting Width": "380mm",
      "Power": "1600 W",
      "Forward Speed": "Adjustable",
      "Engine Power": "5 HP"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-376-8052",
    "category": "lawn-mowers",
    "name": "KrishiGears Rotary Lawn Mower Model 376 (1600 W)",
    "model": "376",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 20000,
    "comparePrice": 23600,
    "images": [
      "/images/catalog/leo-376-8052.webp"
    ],
    "specs": {
      "Cutting Width": "14 Inch",
      "Cutting Height": "50 mm",
      "Forward Speed": "Adjustable",
      "Power": "1600 W",
      "Product Code": "0376",
      "Color": "Red"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-0382-18-inc-2366",
    "category": "lawn-mowers",
    "name": "KrishiGears Engine Heavy Duty Roller Model 0382 18 INCH Lawn Mower",
    "model": "0382 18 INCH LAWN MOWER",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 21000,
    "comparePrice": 24780,
    "images": [
      "/images/catalog/leo-0382-18-inc-2366.webp"
    ],
    "specs": {
      "Cutting Width": "18 Inch",
      "Cutting Height": "25 mm",
      "Forward Speed": "Adjustable",
      "Displacement": "125 CC",
      "Color": "Green",
      "Country of Origin": "Made in India"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-376-in-22-in-5239",
    "category": "lawn-mowers",
    "name": "KrishiGears Rotary Lawn Mower Model 376 in 22 inch - Electric",
    "model": "376 in 22 inch",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 37693,
    "comparePrice": 44478,
    "images": [
      "/images/catalog/leo-376-in-22-in-5239.webp"
    ],
    "specs": {
      "Power Source": "Electric",
      "Drive Type": "Self Propelled",
      "Cutting Width": "21 Inch",
      "Forward Speed": "Adjustable",
      "Cutting Height": "10 mm",
      "Grass Collector": "Without Collector"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-394-8942",
    "category": "lawn-mowers",
    "name": "KrishiGears Rotary Lawn Mower Model 394 - Petrol",
    "model": "394",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 41026,
    "comparePrice": 48411,
    "images": [
      "/images/catalog/ri-394-8942.webp"
    ],
    "specs": {
      "Power Source": "Petrol",
      "Drive Type": "Push",
      "Cutting Width": "21 Inch",
      "Cutting Height": "25-75 mm",
      "Grass Collector": "With Collector",
      "Brand": "KrishiGears"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-376-in-17-7094",
    "category": "lawn-mowers",
    "name": "KrishiGears Rotary Lawn Mower Model 376 in 17 (1200 W) - Electric",
    "model": "376 in 17",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 26300,
    "comparePrice": 31034,
    "images": [
      "/images/catalog/leo-376-in-17-7094.webp"
    ],
    "specs": {
      "Power Source": "Electric",
      "Drive Type": "Self Propelled",
      "Cutting Width": "18 Inch",
      "Forward Speed": "Adjustable",
      "Power": "1200 W",
      "Engine Power": "2 HP"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-0385-8277",
    "category": "lawn-mowers",
    "name": "KrishiGears Power Lawn Mower Model 0385",
    "model": "0385",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 20000,
    "comparePrice": 23600,
    "images": [
      "/images/catalog/leo-0385-8277.webp"
    ],
    "specs": {
      "Cutting Width": "6",
      "Cutting Height": "10 mm",
      "Forward Speed": "Adjustable",
      "Cutting Capacity": "large capacity",
      "Color": "Green"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-332541464-1464",
    "category": "lawn-mowers",
    "name": "KrishiGears Rotary Lawn Mower (7.5 HP) - Petrol",
    "model": "KG-LM-7HP-PETROL",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 41050,
    "comparePrice": 48439,
    "images": [
      "/images/catalog/ri-332541464-1464.webp"
    ],
    "specs": {
      "Power Source": "Petrol",
      "Cutting Width": "600 mm",
      "Drive Type": "Push",
      "Engine Power": "7.5 HP",
      "Cutting Height": "25-75 mm",
      "Grass Collector": "With Collector"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-390-7210",
    "category": "lawn-mowers",
    "name": "KrishiGears Rotary Lawn Mower Model 390 (5 HP 139cc)",
    "model": "390",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 22308,
    "comparePrice": 26323,
    "images": [
      "/images/catalog/leo-390-7210.webp"
    ],
    "specs": {
      "Cutting Width": "18 Inch",
      "Cutting Height": "25 mm",
      "Power": "5 HP 139cc",
      "Color": "Red"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-pro-cut-910-3461",
    "category": "lawn-mowers",
    "name": "KrishiGears 50 mm Model Pro Cut-910 Walk Behind Mowers (2.04 HP)",
    "model": "Pro Cut-910 Walk Behind Mowers",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 20000,
    "comparePrice": 23600,
    "images": [
      "/images/catalog/leo-pro-cut-910-3461.webp"
    ],
    "specs": {
      "Cutting Width": "21\"",
      "Cutting Height": "50 mm",
      "Forward Speed": "Adjustable",
      "Cutting Capacity": "0.47\"-2.24\"",
      "Power": "2.04 HP",
      "Weight": "48 KG"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-zf-6127-7076",
    "category": "lawn-mowers",
    "name": "KrishiGears Rotary Lawn Mower Model ZF - 6127 (1600 W)",
    "model": "ZF - 6127",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 20000,
    "comparePrice": 23600,
    "images": [
      "/images/catalog/leo-zf-6127-7076.webp"
    ],
    "specs": {
      "Cutting Width": "460mm",
      "Cutting Height": "50 mm",
      "Forward Speed": "Adjustable",
      "Power": "1600 W",
      "Product Code": "6127",
      "Cutting Capacity": "75 MM"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-zf-6124-1571",
    "category": "lawn-mowers",
    "name": "KrishiGears Rotary Lawn Mower Model Zf - 6124 (1200 W)",
    "model": "Zf - 6124",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 13334,
    "comparePrice": 15734,
    "images": [
      "/images/catalog/leo-zf-6124-1571.webp"
    ],
    "specs": {
      "Cutting Width": "320mm",
      "Cutting Height": "25 mm",
      "Forward Speed": "Adjustable",
      "Power": "1200 W",
      "Product Code": "6122",
      "Cutting Capacity": "3 Height Poastion 25/40/55mm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-bkr-ri-1800-3962",
    "category": "lawn-mowers",
    "name": "KrishiGears Rotary Lawn Mower Model - 396 (1800 W)",
    "model": "BKR-RI-1800",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 25000,
    "comparePrice": 29500,
    "images": [
      "/images/catalog/ri-bkr-ri-1800-3962.webp"
    ],
    "specs": {
      "Cutting Width": "18 Inch",
      "Voltage": "240 V",
      "Model": "BKR-RI-1800",
      "Brand": "KrishiGears",
      "Cutting Height": "75mm",
      "Power": "1800 W"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-pro-cut-910-8493",
    "category": "lawn-mowers",
    "name": "KrishiGears 14 Inch Model Pro Cut-910 Walk Behind Lawn Mowers (2.1 hp)",
    "model": "Pro Cut-910 Walk Behind Lawn Mowers",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 21000,
    "comparePrice": 24780,
    "images": [
      "/images/catalog/leo-pro-cut-910-8493.webp"
    ],
    "specs": {
      "Cutting Width": "14 Inch",
      "Cutting Height": "50 mm",
      "Forward Speed": "Adjustable",
      "Power": "2.1 hp",
      "Weight": "25kg",
      "Color": "Red"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-332551977-1977",
    "category": "lawn-mowers",
    "name": "KrishiGears 45cm 10mm Manual Cutting Lawn Mower (1 HP)",
    "model": "KG-LM-MANUAL-1HP",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 3800,
    "comparePrice": 4484,
    "images": [
      "/images/catalog/ri-332551977-1977.webp"
    ],
    "specs": {
      "Power Source": "Manual",
      "Cutting Width": "400 mm",
      "Drive Type": "Push",
      "Engine Power": "1 HP",
      "Cutting Height": "20-60 mm",
      "Grass Collector": "With Collector"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-model-rover-9908",
    "category": "lawn-mowers",
    "name": "KrishiGears Rover- Model- 850 SP Walk Behind Lawn Mowers",
    "model": "Model Rover-850 SP",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 21000,
    "comparePrice": 24780,
    "images": [
      "/images/catalog/leo-model-rover-9908.webp"
    ],
    "specs": {
      "Cutting Width": "20 Inch",
      "Cutting Height": "10 mm",
      "Forward Speed": "Adjustable",
      "Displacement": "159CC Petrol",
      "Model": "Model Rover-850 SP",
      "Color": "Red"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-376-in-17-2952",
    "category": "lawn-mowers",
    "name": "KrishiGears Rotary Lawn Mower Model 376 in 17 (2 HP) - Electric",
    "model": "376 in 17",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 26500,
    "comparePrice": 31270,
    "images": [
      "/images/catalog/ri-376-in-17-2952.webp"
    ],
    "specs": {
      "Power Source": "Electric",
      "Cutting Width": "330 mm",
      "Drive Type": "Push",
      "Engine Power": "2 HP",
      "Cutting Height": "30-100 mm",
      "Grass Collector": "With Collector"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-376-in-22-in-6681",
    "category": "lawn-mowers",
    "name": "KrishiGears Rotary Lawn Mower Model 376 in 22 inch (3 HP) - Electric",
    "model": "376 in 22 inch",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 37700,
    "comparePrice": 44486,
    "images": [
      "/images/catalog/ri-376-in-22-in-6681.webp"
    ],
    "specs": {
      "Power Source": "Electric",
      "Cutting Width": "400 mm",
      "Drive Type": "Self Propelled",
      "Engine Power": "3 HP",
      "Cutting Height": "20-60 mm",
      "Grass Collector": "With Collector"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "ri-392-7363",
    "category": "lawn-mowers",
    "name": "KrishiGears Rotary Lawn Mower Model 392 (7.5 HP) - Petrol",
    "model": "392",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 28500,
    "comparePrice": 33630,
    "images": [
      "/images/catalog/ri-392-7363.webp"
    ],
    "specs": {
      "Power Source": "Petrol",
      "Cutting Width": "500 mm",
      "Drive Type": "Push",
      "Engine Power": "7.5 HP",
      "Cutting Height": "20-60 mm",
      "Grass Collector": "With Collector"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-0381-5052",
    "category": "lawn-mowers",
    "name": "KrishiGears Diesel Ride On Lawn Mower Model - 0381 (5 HP)",
    "model": "0381",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 71500,
    "comparePrice": 84370,
    "images": [
      "/images/catalog/leo-0381-5052.webp"
    ],
    "specs": {
      "Drive Type": "Ride On",
      "Engine Power": "5 HP",
      "Cutting Width": "20 Inch",
      "Forward Speed": "Adjustable",
      "Starting System": "Recoil Start",
      "Cutting Height": "50 mm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-386-9195",
    "category": "lawn-mowers",
    "name": "KrishiGears Roller Type Petrol Lawn Mower Model - 386",
    "model": "386",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 42000,
    "comparePrice": 49560,
    "images": [
      "/images/catalog/leo-386-9195.webp"
    ],
    "specs": {
      "Cutting Width": "41 cm",
      "Displacement": "125 CC",
      "Forward Speed": "Adjustable",
      "Cutting Height": "70 mm",
      "Brand": "KrishiGears",
      "Weight": "26 kg"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-20402307-2307",
    "category": "farm-machinery",
    "name": "KrishiGears Garden Roller",
    "model": "KG-GR-ROLLER",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 29500,
    "comparePrice": 34810,
    "images": [
      "/images/catalog/leo-20402307-2307.webp"
    ],
    "specs": {
      "Roller Width": "24 inch",
      "Drum Capacity": "150 kg",
      "Operation": "Tow behind",
      "Drum Material": "Heavy-duty steel or poly drum",
      "Filling Type": "Water filled",
      "Handle Type": "Fixed handle"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Commercial farm maintenance",
      "Post-harvest residue management",
      "Rural enterprise machinery operations"
    ],
    "benefits": [
      "Heavy-duty commercial durability",
      "Direct factory wholesale pricing with GST billing",
      "Readily available OEM replacement spare parts"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-382-8975",
    "category": "lawn-mowers",
    "name": "KrishiGears Roller Type Petrol Lawn Mower Model - 382",
    "model": "382",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 26950,
    "comparePrice": 31801,
    "images": [
      "/images/catalog/leo-382-8975.webp"
    ],
    "specs": {
      "Cutting Width": "24 Inch",
      "Cutting Height": "25 mm",
      "Forward Speed": "Adjustable",
      "Product Code": "0382",
      "Cutting Capacity": "24inch"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-258558586-8586",
    "category": "lawn-mowers",
    "name": "KrishiGears Cub Cadet - Lx46 Fab Lawn Mower (20 HP)",
    "model": "KG-LM-LX46-FAB",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 342000,
    "comparePrice": 403560,
    "images": [
      "/images/catalog/leo-258558586-8586.webp"
    ],
    "specs": {
      "Engine Power": "20 HP",
      "Cutting Width": "46 inch",
      "Transmission": "Hydrostatic",
      "Forward Speed": "Adjustable",
      "Fuel Type": "Petrol",
      "Cutting Height": "25 mm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-0381-9107",
    "category": "lawn-mowers",
    "name": "KrishiGears Roller Type Diesel Lawn Mower Model - 0381 (15 HP)",
    "model": "0381",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 118975,
    "comparePrice": 140390,
    "images": [
      "/images/catalog/leo-0381-9107.webp"
    ],
    "specs": {
      "Cutting Width": "20 Inch",
      "Power": "15 HP",
      "Brand": "KrishiGears",
      "Usage/Application": "Grass Cutting",
      "Model No": "0381",
      "Structure": "5mm Heavy Steel Frame For Long Life Of Machine"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-model-pro-cu-0732",
    "category": "lawn-mowers",
    "name": "KrishiGears 18 Inch Model Pro Cut-720 Walk Behind Mowers",
    "model": "Model Pro Cut-720",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 20000,
    "comparePrice": 23600,
    "images": [
      "/images/catalog/leo-model-pro-cu-0732.webp"
    ],
    "specs": {
      "Cutting Width": "18 Inch",
      "Displacement": "173cc Petrol",
      "Model": "Model Pro Cut-720",
      "Forward Speed": "Adjustable",
      "Cutting Height": "10 mm",
      "Color": "Red"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-296052269-2269",
    "category": "brush-cutters",
    "name": "KrishiGears Wheel String Trimmer (1.0 kW) - Petrol",
    "model": "KG-ST-1KW-PETROL",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 22500,
    "comparePrice": 26550,
    "images": [
      "/images/catalog/leo-296052269-2269.webp"
    ],
    "specs": {
      "Power Source": "Petrol",
      "Power Output": "1.0 kW",
      "Cutting Width": "380 mm",
      "Line Diameter": "2.4 mm",
      "Shaft Type": "Straight Shaft",
      "Handle Type": "Loop Handle"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-297386313-6313",
    "category": "lawn-mowers",
    "name": "KrishiGears Rotary Mower Self Propelled 225cc",
    "model": "KG-LM-SP-225CC",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 58461,
    "comparePrice": 68984,
    "images": [
      "/images/catalog/leo-297386313-6313.webp"
    ],
    "specs": {
      "Cutting Width": "21 Inch",
      "Forward Speed": "Adjustable"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-0381-2663",
    "category": "lawn-mowers",
    "name": "KrishiGears Roller Type Diesel Lawn Mower Model - 0381 (20 HP)",
    "model": "0381",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 135000,
    "comparePrice": 155000,
    "images": [
      "/images/catalog/leo-0381-2663.webp"
    ],
    "specs": {
      "Cutting Width": "12 Inch",
      "Power": "20 HP",
      "Usage/Application": "Grass Cutting",
      "Bottom Blade": "Steel",
      "No of Stroke": "4 Stroke",
      "Fuel Tank Capacity": "5 Ltr"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-pro-cut-950-4145",
    "category": "lawn-mowers",
    "name": "KrishiGears 15 Mm Model Pro Cut-950 Walk Behind Mowers (2.24 HP)",
    "model": "Pro Cut-950 Walk Behind Mowers",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 21000,
    "comparePrice": 24780,
    "images": [
      "/images/catalog/leo-pro-cut-950-4145.webp"
    ],
    "specs": {
      "Cutting Height": "15 mm",
      "Forward Speed": "Adjustable",
      "Power": "2.24 HP",
      "Weight": "196 CC",
      "Color": "Red",
      "Size": "0.47\"-2.24\""
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-model-rover-7967",
    "category": "lawn-mowers",
    "name": "KrishiGears 18 INCH Model ROVER-820 Petrol Walk Behind Mowers",
    "model": "Model Rover-820",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 20000,
    "comparePrice": 23600,
    "images": [
      "/images/catalog/leo-model-rover-7967.webp"
    ],
    "specs": {
      "Cutting Width": "18 Inch",
      "Displacement": "159CC Petrol",
      "Model": "Model Rover-820",
      "Forward Speed": "Adjustable",
      "Cutting Height": "10 mm",
      "Color": "Red"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-375-3993",
    "category": "lawn-mowers",
    "name": "KrishiGears Green Mower Model - 375 (5.5 HP)",
    "model": "375",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 95000,
    "comparePrice": 112100,
    "images": [
      "/images/catalog/leo-375-3993.webp"
    ],
    "specs": {
      "Engine Power": "5.5 HP",
      "Drive Type": "Self Propelled",
      "Cutting Width": "22 inches (56 mm)",
      "Forward Speed": "Adjustable",
      "Starting System": "Electric Start",
      "Cutting Height": "15 mm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-322540525-0525",
    "category": "brush-cutters",
    "name": "KrishiGears Wheeled String Trimmer (4.5 kW) - Petrol",
    "model": "KG-ST-4500P",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 80000,
    "comparePrice": 94400,
    "images": [
      "/images/catalog/leo-322540525-0525.webp"
    ],
    "specs": {
      "Power Source": "Petrol",
      "Power Output": "4.5 kW",
      "Cutting Width": "22 - 24 inch",
      "Line Diameter": "3.5 mm",
      "Shaft Type": "Vertical Shaft",
      "Handle Type": "D Handle"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-386-8522",
    "category": "lawn-mowers",
    "name": "KrishiGears Roller Type Electric Lawn Mower Model - 386 - Corded Electric",
    "model": "386",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 60000,
    "comparePrice": 70800,
    "images": [
      "/images/catalog/leo-386-8522.webp"
    ],
    "specs": {
      "Power Source": "Corded Electric",
      "Motor Power": "1600 W",
      "Cutting Width": "24 inches",
      "Cutting Height": "35-75 mm",
      "Grass Collector": "With Collector",
      "Drive Type": "Push"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-zf6127-leo-e-3513",
    "category": "lawn-mowers",
    "name": "KrishiGears Model ZF6127 Electric Lawn Mower (1600 W)",
    "model": "ZF6127 Electric Lawn Mower",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 22565,
    "comparePrice": 26627,
    "images": [
      "/images/catalog/leo-zf6127-leo-e-3513.webp"
    ],
    "specs": {
      "Cutting Width": "400 min",
      "Cutting Height": "25 mm",
      "Power": "1600 W",
      "Forward Speed": "Adjustable",
      "Product Code": "6127",
      "Cutting Capacity": "25-75 min"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-384-8837",
    "category": "lawn-mowers",
    "name": "KrishiGears Roller Type Lawn Mower Model - 384",
    "model": "384",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 20000,
    "comparePrice": 23600,
    "images": [
      "/images/catalog/leo-384-8837.webp"
    ],
    "specs": {
      "Cutting Height": "55 mm",
      "Number Of Blades": "6 blades",
      "Cutting Width": "heavy duty 6 blades running On ball bearings",
      "Forward Speed": "Adjustable",
      "Drive Type": "Push",
      "Grass Collector": "With Collector"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Estate & farmhouse lawn maintenance",
      "Commercial sports grounds & turf care",
      "Resort landscaping & orchard pathways",
      "Park vegetation & grass management"
    ],
    "benefits": [
      "Even turf clipping with multi-stage height adjustment",
      "Heavy-gauge steel cutting deck engineered for rugged continuous operation",
      "High-capacity grass collector reduces manual bagging toil"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "leo-cg-530-9160",
    "category": "brush-cutters",
    "name": "KrishiGears Brushcutter Model Cg-530 (2.4 hp 50cc) - 2 Stroke",
    "model": "Cg-530",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 8924,
    "comparePrice": 10530,
    "images": [
      "/images/catalog/leo-cg-530-9160.webp"
    ],
    "specs": {
      "Engine Displacement": "52 cc",
      "Engine Type": "2 Stroke",
      "Mounting Type": "Side Pack",
      "Power Output": "2.0 kW",
      "Fuel Tank Capacity": "0.7 L",
      "Power": "2.4 hp 50cc"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-cg-530-8458",
    "category": "brush-cutters",
    "name": "KrishiGears Multi Tool Brush Cutter Model -Cg 530 (2.4 HP 52cc) - 2 Stroke",
    "model": "Cg 530",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 14616,
    "comparePrice": 17247,
    "images": [
      "/images/catalog/leo-cg-530-8458.webp"
    ],
    "specs": {
      "Engine Displacement": "52 cc",
      "Engine Type": "2 Stroke",
      "Mounting Type": "Side Pack",
      "Power Output": "2.0 kW",
      "Fuel Tank Capacity": "0.6 L",
      "Power": "2.4 HP 52cc"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-297263000-3000",
    "category": "brush-cutters",
    "name": "KrishiGears Back Pack Brushcutter Gx- 50 (2.0 kW) - 4 stroke",
    "model": "KG-BC-GX50-BP",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 13230,
    "comparePrice": 15611,
    "images": [
      "/images/catalog/leo-297263000-3000.webp"
    ],
    "specs": {
      "Engine Type": "4 stroke",
      "Mounting Type": "Backpack",
      "Engine Displacement": "52 CC",
      "Power Output": "2.0 kW",
      "Fuel Tank Capacity": "1.0 L",
      "Cutting Attachment": "3 Tooth Blade"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-297380561-0561",
    "category": "brush-cutters",
    "name": "KrishiGears Cordless Brush Cutter (1.5 HP) - battery operated",
    "model": "KG-BC-CORDLESS-15",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 23078,
    "comparePrice": 27232,
    "images": [
      "/images/catalog/leo-297380561-0561.webp"
    ],
    "specs": {
      "Engine Displacement": "KrishiGears Cordless brush cutter",
      "Engine Type": "battery operated",
      "Mounting Type": "Side Pack",
      "Power Source": "Battery (Cordless)",
      "Power Output": "1.5 HP",
      "Handle Type": "Loop Handle (D)"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-re-1400-6087",
    "category": "brush-cutters",
    "name": "KrishiGears Electric Brush Cutter Model Re-1400 (1400 watts)",
    "model": "Re-1400",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 20000,
    "comparePrice": 23600,
    "images": [
      "/images/catalog/leo-re-1400-6087.webp"
    ],
    "specs": {
      "Cutting Width": "30 cm",
      "Displacement": "35 cc",
      "Overall Length": "1928 mm",
      "Type": "Cordless",
      "Power": "1400 watts"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-re-2200-9709",
    "category": "brush-cutters",
    "name": "KrishiGears Electric Brush Cutter Model Re-2200 (2.0 kW)",
    "model": "Re-2200",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 17500,
    "comparePrice": 20650,
    "images": [
      "/images/catalog/leo-re-2200-9709.webp"
    ],
    "specs": {
      "Power Source": "Electric",
      "Power Output": "2.0 kW",
      "Cutting Width": "400 mm",
      "Cutting Attachment": "Metal Blade, Trimmer head ,Double Harness Belt",
      "Shaft Type": "Straight Shaft",
      "Handle Type": "Bike Handle"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-297279169-9169",
    "category": "brush-cutters",
    "name": "KrishiGears Mitsubishi Powered Brushcutter - Tu-43 (2.1hp) - 2 Stroke",
    "model": "KG-BC-TU43-SP",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 18462,
    "comparePrice": 21785,
    "images": [
      "/images/catalog/leo-297279169-9169.webp"
    ],
    "specs": {
      "Engine Displacement": "43 cc",
      "Engine Type": "2 Stroke",
      "Mounting Type": "Side Pack",
      "Type": "Shoulder",
      "Displacement": "43 CC",
      "Power Output": "2.1HP"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-332557074-7074",
    "category": "brush-cutters",
    "name": "KrishiGears Wheeled String Trimmer (4.5 kW) - Petrol",
    "model": "KG-WST-4500P",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 80000,
    "comparePrice": 94400,
    "images": [
      "/images/catalog/leo-332557074-7074.webp"
    ],
    "specs": {
      "Power Source": "Petrol",
      "Power Output": "4.5 kW",
      "Cutting Width": "350 mm",
      "Line Diameter": "3.5 mm",
      "Shaft Type": "vertical shaft",
      "Handle Type": "D Handle"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-253009174-9174",
    "category": "brush-cutters",
    "name": "KrishiGears Wheel Type Brushcutter Cg - 530 (2.4 HP) - 2 Stroke",
    "model": "KG-BC-WHEEL-530",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 20000,
    "comparePrice": 23600,
    "images": [
      "/images/catalog/leo-253009174-9174.webp"
    ],
    "specs": {
      "Power Source": "Petrol",
      "Engine Displacement": "52 CC",
      "Engine Type": "2 Stroke",
      "Overall Length": "1483 mm",
      "Number Of Wheels": "2 Wheel",
      "Power": "2.4 HP"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-34586937-6937",
    "category": "brush-cutters",
    "name": "KrishiGears Ignition Coil For Brush Cutter",
    "model": "KG-SP-IGN-COIL",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 450,
    "comparePrice": 531,
    "images": [
      "/images/catalog/leo-34586937-6937.webp"
    ],
    "specs": {
      "Vehicle Brand": "Maruti",
      "Part No.": "3",
      "Usage/Application": "Brush Cutter",
      "Pack Type": "Box",
      "Displacement": "43 CC",
      "No of Stroke": "2 Stroke"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-94097441-7441",
    "category": "brush-cutters",
    "name": "KrishiGears Side Pack Brushcutter Cg-530 (2.4 HP) - 2 stroke",
    "model": "KG-BC-CG530-SP2",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 8462,
    "comparePrice": 9985,
    "images": [
      "/images/catalog/leo-94097441-7441.webp"
    ],
    "specs": {
      "Engine Type": "2 stroke",
      "Mounting Type": "Side Pack",
      "Engine Displacement": "52 CC",
      "Overall Length": "1483 mm",
      "Power Source": "Petrol",
      "Power Output": "2.4 HP"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-297280912-0912",
    "category": "brush-cutters",
    "name": "KrishiGears Wheel Type Brushcutter Gx-35 (1.3 HP) - 4 Stroke",
    "model": "KG-BC-GX35-WHEEL",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 13462,
    "comparePrice": 15885,
    "images": [
      "/images/catalog/leo-297280912-0912.webp"
    ],
    "specs": {
      "Engine Displacement": "35 cc",
      "Engine Type": "4 Stroke",
      "Mounting Type": "Trolley",
      "Carry Type": "Trolley",
      "Power Source": "Petrol",
      "Power Output": "1.3 HP"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-252814707-4707",
    "category": "brush-cutters",
    "name": "KrishiGears Back Pack Brushcutter Cg-530 (2.4 HP) - 2 Stroke",
    "model": "KG-BC-CG530-BP",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 24000,
    "comparePrice": 28320,
    "images": [
      "/images/catalog/leo-252814707-4707.webp"
    ],
    "specs": {
      "Engine Type": "2 Stroke",
      "Mounting Type": "Backpack",
      "Engine Displacement": "52 CC",
      "Overall Length": "1495 mm",
      "Power Source": "Petrol",
      "Power Output": "2.4 HP"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-295837771-7771",
    "category": "brush-cutters",
    "name": "KrishiGears Back Pack Brushcutter CG-530 (52cc) - 2 Stroke",
    "model": "KG-BC-CG530-52CC",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 9846,
    "comparePrice": 11618,
    "images": [
      "/images/catalog/leo-295837771-7771.webp"
    ],
    "specs": {
      "Engine Displacement": "52 cc",
      "Engine Type": "2 Stroke",
      "Mounting Type": "Backpack",
      "Power Source": "Petrol",
      "Power Output": "2.4 HP",
      "Power": "52CC"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "ri-297272678-2678",
    "category": "brush-cutters",
    "name": "KrishiGears Side Pack Brush cutter Cg-400 (2.6 HP 56 cc) - 2 Stroke",
    "model": "KG-BC-CG400-SP",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 18462,
    "comparePrice": 21785,
    "images": [
      "/images/catalog/ri-297272678-2678.webp"
    ],
    "specs": {
      "Engine Type": "2 Stroke",
      "Power": "2.6 HP 56 cc"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-297381357-1357",
    "category": "brush-cutters",
    "name": "KrishiGears 20v Cordless Multi Tool Brush Cutter",
    "model": "KG-BC-20V-CORDLESS",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 15384,
    "comparePrice": 18153,
    "images": [
      "/images/catalog/leo-297381357-1357.webp"
    ],
    "specs": {
      "Power": "20V"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-gx-35-2041",
    "category": "brush-cutters",
    "name": "KrishiGears Side Pack Brushcutter Model Gx - 35 (1.3 HP) - 4 Stroke",
    "model": "Gx - 35",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 8000,
    "comparePrice": 9440,
    "images": [
      "/images/catalog/leo-gx-35-2041.webp"
    ],
    "specs": {
      "Engine Displacement": "35.8 cc",
      "Engine Type": "4 Stroke",
      "Mounting Type": "Side Pack",
      "Power Source": "Petrol",
      "Power Output": "1.5 HP",
      "Power": "1.3 HP"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-296052723-2723",
    "category": "brush-cutters",
    "name": "KrishiGears Back Pack Brushcutter Cg-530 (2.4 HP) - 2 Stroke",
    "model": "KG-BC-CG530-BP2",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 9231,
    "comparePrice": 10893,
    "images": [
      "/images/catalog/leo-296052723-2723.webp"
    ],
    "specs": {
      "Engine Displacement": "52 cc",
      "Engine Type": "2 Stroke",
      "Mounting Type": "Backpack",
      "Carry Type": "Backpack",
      "Power Source": "Petrol",
      "Power Output": "2.4 HP"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-297262606-2606",
    "category": "brush-cutters",
    "name": "KrishiGears Side Pack Brushcutter Gx-50 (2 HP) - 4 Stroke",
    "model": "KG-BC-GX50-SP",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 12308,
    "comparePrice": 14523,
    "images": [
      "/images/catalog/leo-297262606-2606.webp"
    ],
    "specs": {
      "Engine Type": "4 Stroke",
      "Power": "2 HP"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-297262381-2381",
    "category": "brush-cutters",
    "name": "KrishiGears Back Pack Brushcutter Gx-35 (1.3 HP) - 4 Stroke",
    "model": "KG-BC-GX35-BP",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 10924,
    "comparePrice": 12890,
    "images": [
      "/images/catalog/leo-297262381-2381.webp"
    ],
    "specs": {
      "Engine Type": "4 Stroke",
      "Power": "1.3 HP"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "leo-gx-35-8104",
    "category": "brush-cutters",
    "name": "KrishiGears Side Pack Brushcutter Model GX - 35 (35.8cc) - 4 Stroke",
    "model": "GX - 35",
    "brand": "KrishiGears",
    "badges": [
      "Industrial Standard Quality",
      "Commercial Agro Tested",
      "Commercial Grade"
    ],
    "price": 10000,
    "comparePrice": 11800,
    "images": [
      "/images/catalog/leo-gx-35-8104.webp"
    ],
    "specs": {
      "Engine Type": "4 Stroke",
      "Power": "35.8CC",
      "Country of Origin": "Made in India"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Crop harvesting (Wheat, Paddy, Mustard)",
      "Orchard grass & weed trimming",
      "Fodder and green grass cutting",
      "Field border & bund clearing"
    ],
    "benefits": [
      "Replaces 6 to 8 manual farm laborers during harvesting season",
      "Interchangeable blade attachments (2T, 3T, 80T carbide, tap-n-go)",
      "Ergonomic backpack / shoulder harness reduces operator fatigue"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8467",
    "gst": 18
  },
  {
    "provisional": true,
    "slug": "rly-173f",
    "category": "power-weeders",
    "name": "KrishiGears RAPL-MC-173D Chain Cultivator | 247cc Diesel",
    "model": "173F",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 39000,
    "comparePrice": 46000,
    "images": [
      "/images/catalog/rly-173f.webp",
      "/images/catalog/rly-173f-1.webp",
      "/images/catalog/rly-173f-2.webp",
      "/images/catalog/rly-173f-3.webp"
    ],
    "specs": {
      "Product Name": "KrishiGears RAPL-MC-173D Chain Cultivator",
      "Engine Model": "173F",
      "Engine Type": "4-Stroke Diesel",
      "Engine Displacement": "247cc",
      "Engine Power": "3.6 kW",
      "Chain Width": "150 mm",
      "Gear Shifts": "2 Forward / 1 Reverse",
      "Fuel Type": "Diesel",
      "Standard Implements": "Leveler, Flip Plow, Ditcher, 3-Tyne Hoe",
      "Optional Accessory": "Seeder Fertilizer"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=VsoCx32SJl8"
  },
  {
    "provisional": true,
    "slug": "rly-170f",
    "category": "power-weeders",
    "name": "KrishiGears RAPL-MC-170G Chain Cultivator | 212cc Petrol",
    "model": "170F",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 39000,
    "comparePrice": 46000,
    "images": [
      "/images/catalog/rly-170f.webp",
      "/images/catalog/rly-170f-1.webp",
      "/images/catalog/rly-170f-2.webp",
      "/images/catalog/rly-170f-3.webp"
    ],
    "specs": {
      "Product Name": "KrishiGears RAPL-MC-170G Chain Cultivator",
      "Engine Model": "170F",
      "Engine Type": "4-Stroke Petrol",
      "Engine Displacement": "212cc",
      "Engine Power": "4 kW",
      "Chain Width": "150 mm",
      "Gear Shifts": "2 Forward / 1 Reverse",
      "Fuel Type": "Petrol",
      "Standard Implements": "Leveler, Flip Plow, Ditcher, 3-Tyne Hoe",
      "Optional Accessory": "Seeder Fertilizer"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=VsoCx32SJl8"
  },
  {
    "provisional": true,
    "slug": "rly-cr-r50-b",
    "category": "crop-reapers",
    "name": "KrishiGears CR-R50-B Baffle Crop Reaper | 50cc 4-Stroke Petrol Paddy Harvester",
    "model": "CR-R50-B",
    "brand": "KrishiGears",
    "badges": [
      "Indicative Base Price",
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 39000,
    "comparePrice": 46000,
    "images": [
      "/images/catalog/rly-cr-r50-b.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "CR-R50-B",
      "Product Type": "Baffle Crop Reaper / Brush Cutter",
      "Engine Model": "JX50 / 4-Stroke",
      "Engine Power / Displacement": "50 cc / 1.5 kW",
      "Fuel Type": "Petrol",
      "Carry Type": "Backpack"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Paddy (Rice) harvesting",
      "Wheat harvesting",
      "Soybean & mustard harvesting",
      "Fodder crop cutting"
    ],
    "benefits": [
      "Clean cutting with conveyor baffle system to eliminate grain loss",
      "Harvests up to 1 acre in under 2 hours",
      "Significant reduction in harvesting labor costs during peak season"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5,
    "priceNotice": "Indicative base price: confirmed quotation subject to cutter bar width and tractor/engine mounting specs."
  },
  {
    "provisional": true,
    "slug": "rly-cr-r52-b",
    "category": "crop-reapers",
    "name": "KrishiGears CR-R52-B Baffle Crop Reaper | 52cc 2-Stroke Backpack Paddy Harvester",
    "model": "CR-R52-B",
    "brand": "KrishiGears",
    "badges": [
      "Indicative Base Price",
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 39000,
    "comparePrice": 46000,
    "images": [
      "/images/catalog/rly-cr-r52-b.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "CR-R52-B",
      "Product Type": "Baffle Crop Reaper / Backpack Brush Cutter",
      "Engine Model": "1E44F / 2-Stroke",
      "Engine Power / Displacement": "52 cc / 1.5 kW",
      "Fuel Type": "Oil Mix Petrol (1:25 Ratio)",
      "Carry Type": "Backpack"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Paddy (Rice) harvesting",
      "Wheat harvesting",
      "Soybean & mustard harvesting",
      "Fodder crop cutting"
    ],
    "benefits": [
      "Clean cutting with conveyor baffle system to eliminate grain loss",
      "Harvests up to 1 acre in under 2 hours",
      "Significant reduction in harvesting labor costs during peak season"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5,
    "priceNotice": "Indicative base price: confirmed quotation subject to cutter bar width and tractor/engine mounting specs."
  },
  {
    "provisional": true,
    "slug": "rly-cr-r52-s",
    "category": "crop-reapers",
    "name": "KrishiGears CR-R52-S Baffle Crop Reaper | 52cc 2-Stroke Petrol Paddy Harvester",
    "model": "CR-R52-S",
    "brand": "KrishiGears",
    "badges": [
      "Indicative Base Price",
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 39000,
    "comparePrice": 46000,
    "images": [
      "/images/catalog/rly-cr-r52-s.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "CR-R52-S",
      "Product Type": "Baffle Crop Reaper / Heavy-Duty Brush Cutter",
      "Engine Model": "1E44F / 2-Stroke",
      "Engine Power / Displacement": "52 cc / 1.5 kW",
      "Fuel Type": "Oil Mix Petrol (1:25 Ratio)",
      "Carry Type": "Side Pack"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Paddy (Rice) harvesting",
      "Wheat harvesting",
      "Soybean & mustard harvesting",
      "Fodder crop cutting"
    ],
    "benefits": [
      "Clean cutting with conveyor baffle system to eliminate grain loss",
      "Harvests up to 1 acre in under 2 hours",
      "Significant reduction in harvesting labor costs during peak season"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5,
    "priceNotice": "Indicative base price: confirmed quotation subject to cutter bar width and tractor/engine mounting specs."
  },
  {
    "provisional": true,
    "slug": "rly-cr-r35-b",
    "category": "crop-reapers",
    "name": "KrishiGears CR-R35-B Baffle Crop Reaper | 35cc 4-Stroke Petrol Paddy Harvester",
    "model": "CR-R35-B",
    "brand": "KrishiGears",
    "badges": [
      "Indicative Base Price",
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 39000,
    "comparePrice": 46000,
    "images": [
      "/images/catalog/rly-cr-r35-b.webp",
      "/images/catalog/rly-cr-r35-b-1.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "CR-R35-B",
      "Product Type": "Baffle Crop Reaper / Brush Cutter",
      "Engine Model": "JX35 / 4-Stroke",
      "Engine Power / Displacement": "35 cc / 1 kW",
      "Fuel Type": "Petrol",
      "Carry Type": "Backpack"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Paddy (Rice) harvesting",
      "Wheat harvesting",
      "Soybean & mustard harvesting",
      "Fodder crop cutting"
    ],
    "benefits": [
      "Clean cutting with conveyor baffle system to eliminate grain loss",
      "Harvests up to 1 acre in under 2 hours",
      "Significant reduction in harvesting labor costs during peak season"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5,
    "priceNotice": "Indicative base price: confirmed quotation subject to cutter bar width and tractor/engine mounting specs."
  },
  {
    "provisional": true,
    "slug": "rly-cr-r35-s",
    "category": "crop-reapers",
    "name": "KrishiGears CR-R35-S Baffle Crop Reaper | 35cc 4-Stroke Petrol",
    "model": "CR-R35-S",
    "brand": "KrishiGears",
    "badges": [
      "Indicative Base Price",
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 39000,
    "comparePrice": 46000,
    "images": [
      "/images/catalog/rly-cr-r35-s.webp",
      "/images/catalog/rly-cr-r35-s-1.webp",
      "/images/catalog/rly-cr-r35-s-2.webp",
      "/images/catalog/rly-cr-r35-s-3.webp"
    ],
    "specs": {
      "Product Name": "KrishiGears CR-R35-S Baffle Crop Reaper",
      "Engine Type": "4-Stroke Petrol Engine",
      "Engine Displacement": "35cc",
      "Engine Power": "1 kW",
      "Fuel Type": "Petrol",
      "Carrying Type": "Side Pack",
      "Cutting Accessories": "Trimmer Head, 2mm 2T Blade, 80T TCT Blade, Paddy Harvester"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Paddy (Rice) harvesting",
      "Wheat harvesting",
      "Soybean & mustard harvesting",
      "Fodder crop cutting"
    ],
    "benefits": [
      "Clean cutting with conveyor baffle system to eliminate grain loss",
      "Harvests up to 1 acre in under 2 hours",
      "Significant reduction in harvesting labor costs during peak season"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5,
    "priceNotice": "Indicative base price: confirmed quotation subject to cutter bar width and tractor/engine mounting specs."
  },
  {
    "provisional": true,
    "slug": "rly-1e40f-2",
    "category": "crop-reapers",
    "name": "KrishiGears CR-R43W-S Baffle Crop Reaper | 43cc 2-Stroke Agricultural Cutter",
    "model": "1E40F-2",
    "brand": "KrishiGears",
    "badges": [
      "Indicative Base Price",
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 39000,
    "comparePrice": 46000,
    "images": [
      "/images/catalog/rly-1e40f-2.webp",
      "/images/catalog/rly-1e40f-2-1.webp",
      "/images/catalog/rly-1e40f-2-2.webp",
      "/images/catalog/rly-1e40f-2-3.webp"
    ],
    "specs": {
      "Product Name": "KrishiGears CR-R43W-S Baffle Crop Reaper",
      "Engine Model": "1E40F-2",
      "Engine Type": "2-Stroke Petrol Engine",
      "Engine Displacement": "43cc",
      "Engine Power": "1.5 kW",
      "Carburetor": "Walbro",
      "Fuel Type": "Petrol + 2-Stroke Oil",
      "Fuel Mixing Ratio": "1:25",
      "Carrying Type": "Side Pack",
      "Cutting Accessories": "Trimmer Head, 2mm 2T Blade, 80T TCT Blade, Paddy Harvester"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Paddy (Rice) harvesting",
      "Wheat harvesting",
      "Soybean & mustard harvesting",
      "Fodder crop cutting"
    ],
    "benefits": [
      "Clean cutting with conveyor baffle system to eliminate grain loss",
      "Harvests up to 1 acre in under 2 hours",
      "Significant reduction in harvesting labor costs during peak season"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5,
    "priceNotice": "Indicative base price: confirmed quotation subject to cutter bar width and tractor/engine mounting specs."
  },
  {
    "provisional": true,
    "slug": "rly-cr-r50-s",
    "category": "crop-reapers",
    "name": "KrishiGears CR-R50-S Baffle Crop Reaper | 50 CC",
    "model": "CR-R50-S",
    "brand": "KrishiGears",
    "badges": [
      "Indicative Base Price",
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 39000,
    "comparePrice": 46000,
    "images": [
      "/images/catalog/rly-cr-r50-s.webp",
      "/images/catalog/rly-cr-r50-s-1.webp",
      "/images/catalog/rly-cr-r50-s-2.webp",
      "/images/catalog/rly-cr-r50-s-3.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "CR-R50-S",
      "Product Type": "Baffle Crop Reaper",
      "Engine Model": "J50",
      "Engine Type": "4-Stroke",
      "Engine Capacity": "50 CC",
      "Engine Power": "1.5 kW",
      "Fuel": "Petrol",
      "Carry Type": "Backpack",
      "Accessories": "Trimmer Head, 2 mm 2T Blade, 80T CT Blade, Paddy Harvester"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Paddy (Rice) harvesting",
      "Wheat harvesting",
      "Soybean & mustard harvesting",
      "Fodder crop cutting"
    ],
    "benefits": [
      "Clean cutting with conveyor baffle system to eliminate grain loss",
      "Harvests up to 1 acre in under 2 hours",
      "Significant reduction in harvesting labor costs during peak season"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5,
    "priceNotice": "Indicative base price: confirmed quotation subject to cutter bar width and tractor/engine mounting specs."
  },
  {
    "provisional": true,
    "slug": "rly-rapl-tb-52",
    "category": "crop-reapers",
    "name": "KrishiGears RAPL-TB-52 Wheel Type Baffle Crop Reaper | 52 CC",
    "model": "RAPL-TB-52",
    "brand": "KrishiGears",
    "badges": [
      "Indicative Base Price",
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 39000,
    "comparePrice": 46000,
    "images": [
      "/images/catalog/rly-rapl-tb-52.webp",
      "/images/catalog/rly-rapl-tb-52-1.webp",
      "/images/catalog/rly-rapl-tb-52-2.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "RAPL-TB-52",
      "Product Type": "Wheel Type Baffle Crop Reaper",
      "Engine Model": "144F",
      "Engine Type": "2-Stroke",
      "Engine Capacity": "52 CC",
      "Engine Power": "1.5 kW",
      "Fuel": "Petrol",
      "Fuel Mix Ratio": "1:25",
      "Carry Type": "Trolley",
      "Mobility": "Wheels for Easy Movement",
      "Features": "Easy Start Technology, ON/OFF Switch",
      "Accessories": "Trimmer Head, 2 mm 2T Blade, Oil Can, Tool Kit",
      "Applications": "Grass Cutting, Crop Cutting, Lawn Cutting, Bush Cutting"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Paddy (Rice) harvesting",
      "Wheat harvesting",
      "Soybean & mustard harvesting",
      "Fodder crop cutting"
    ],
    "benefits": [
      "Clean cutting with conveyor baffle system to eliminate grain loss",
      "Harvests up to 1 acre in under 2 hours",
      "Significant reduction in harvesting labor costs during peak season"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5,
    "priceNotice": "Indicative base price: confirmed quotation subject to cutter bar width and tractor/engine mounting specs."
  },
  {
    "provisional": true,
    "slug": "rly-m-52",
    "category": "crop-reapers",
    "name": "KrishiGears M-52 Baffle Crop Reaper | 52 CC 2 HP",
    "model": "M-52",
    "brand": "KrishiGears",
    "badges": [
      "Indicative Base Price",
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 39000,
    "comparePrice": 46000,
    "images": [
      "/images/catalog/rly-m-52.webp",
      "/images/catalog/rly-m-52-1.webp",
      "/images/catalog/rly-m-52-2.webp",
      "/images/catalog/rly-m-52-3.webp"
    ],
    "specs": {
      "Model": "M-52",
      "Product Type": "Baffle Crop Reaper",
      "Displacement": "52 CC",
      "Engine Type": "2 Stroke",
      "Engine Power": "2 HP",
      "Engine Speed": "7000 RPM",
      "Fuel": "Oil Mix Petrol 1:25",
      "Carry Type": "Backpack",
      "Blade": "2 mm 2T Blade",
      "Additional Blade": "80T TCT Blade",
      "Trimmer Head": "Easy Refill Trimmer Head"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Paddy (Rice) harvesting",
      "Wheat harvesting",
      "Soybean & mustard harvesting",
      "Fodder crop cutting"
    ],
    "benefits": [
      "Clean cutting with conveyor baffle system to eliminate grain loss",
      "Harvests up to 1 acre in under 2 hours",
      "Significant reduction in harvesting labor costs during peak season"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5,
    "priceNotice": "Indicative base price: confirmed quotation subject to cutter bar width and tractor/engine mounting specs."
  },
  {
    "provisional": true,
    "slug": "rly-m-35s",
    "category": "crop-reapers",
    "name": "KrishiGears M-35S Baffle Crop Reaper | 35 CC 4-Stroke",
    "model": "M-35S",
    "brand": "KrishiGears",
    "badges": [
      "Indicative Base Price",
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 39000,
    "comparePrice": 46000,
    "images": [
      "/images/catalog/rly-m-35s.webp",
      "/images/catalog/rly-m-35s-1.webp",
      "/images/catalog/rly-m-35s-2.webp",
      "/images/catalog/rly-m-35s-3.webp"
    ],
    "specs": {
      "Model": "M-35S",
      "Product Type": "Baffle Crop Reaper",
      "Displacement": "35 CC",
      "Engine Type": "4 Stroke",
      "Engine Power": "1.25 HP",
      "Engine Speed": "7000 RPM",
      "Fuel": "Petrol",
      "Carry Type": "Side Pack",
      "Shaft Thickness": "2 mm",
      "Handle": "One Piece Premium Handle",
      "Gear Box": "Premium Durable Gear Box",
      "Blade": "2 mm 2T Blade",
      "Additional Blade": "80T TCT Blade",
      "Trimmer Head": "Easy Refill Trimmer Head",
      "Safety Feature": "Safety Guard"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Paddy (Rice) harvesting",
      "Wheat harvesting",
      "Soybean & mustard harvesting",
      "Fodder crop cutting"
    ],
    "benefits": [
      "Clean cutting with conveyor baffle system to eliminate grain loss",
      "Harvests up to 1 acre in under 2 hours",
      "Significant reduction in harvesting labor costs during peak season"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5,
    "priceNotice": "Indicative base price: confirmed quotation subject to cutter bar width and tractor/engine mounting specs."
  },
  {
    "slug": "vardhman-2fp",
    "category": "crop-reapers",
    "name": "Vardhman 2FP 5HP Petrol Walk-Behind Multi-Crop Reaper",
    "model": "2FP",
    "brand": "Vardhman",
    "badges": [
      "Quotation on Request",
      "5.0 HP Petrol",
      "Self-Propelled",
      "Paddy & Wheat Harvester"
    ],
    "price": 110000,
    "comparePrice": 125000,
    "images": [
      "/images/products/vardhman/vardhman-2fp.webp"
    ],
    "specs": {
      "Brand": "Vardhman",
      "Model": "2FP",
      "Product Type": "Self-Propelled Walk-Behind Crop Reaper",
      "Engine Power": "5.0 HP (GX200 type, 4-Stroke OHV)",
      "Fuel Type": "Petrol",
      "Fuel Tank Capacity": "3.5 Litres",
      "Cutting Width": "1200 mm (4 Feet)",
      "Cutting Height": "50 mm - 100 mm (Adjustable)",
      "Working Capacity": "1 to 1.5 Acres / Hour",
      "Fuel Consumption": "800 - 1000 ml / Hour",
      "Weight": "130 kg",
      "Drive System": "Gear / Belt Transmission"
    },
    "features": [
      "Heavy-duty 5.0 HP petrol engine delivering consistent harvesting torque",
      "Dual-conveyor star-wheel mechanism engineered for tangle-free crop conveyance",
      "1200 mm cutter bar engineered for wheat, paddy, soybean, and fodder harvesting",
      "Self-propelled walk-behind design reducing operator fatigue on multi-acre farms",
      "Direct factory supply with verified manufacturer warranty & pan-India spares"
    ],
    "applications": [
      "Paddy (Rice) harvesting",
      "Wheat harvesting",
      "Soybean harvesting",
      "Mustard & cereal crop cutting"
    ],
    "benefits": [
      "Replaces 12-15 manual laborers per acre, completing harvesting in ~1 hour",
      "Clean cutting mechanism eliminates shattering and grain loss during harvest",
      "Protected dealer margins with full GST invoice and institutional financing support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "slug": "vardhman-2fd",
    "category": "crop-reapers",
    "name": "Vardhman 2FD 5HP Diesel Heavy-Duty Soybean & Crop Reaper",
    "model": "2FD",
    "brand": "Vardhman",
    "badges": [
      "Quotation on Request",
      "5.0 HP Diesel",
      "High Fuel Efficiency",
      "Soybean Specialist"
    ],
    "price": 125000,
    "comparePrice": 145000,
    "images": [
      "/images/products/vardhman/vardhman-2fd.webp"
    ],
    "specs": {
      "Brand": "Vardhman",
      "Model": "2FD",
      "Product Type": "Self-Propelled Walk-Behind Diesel Crop Reaper",
      "Engine Power": "5.0 HP Air-Cooled Diesel Engine",
      "Fuel Type": "Diesel",
      "Fuel Tank Capacity": "5.0 Litres",
      "Cutting Width": "1200 mm (4 Feet)",
      "Cutting Height": "50 mm - 100 mm (Adjustable)",
      "Working Capacity": "1 to 1.5 Acres / Hour",
      "Fuel Consumption": "700 - 900 ml / Hour",
      "Weight": "145 kg",
      "Drive System": "Heavy-Duty Oil-Bath Gearbox"
    },
    "features": [
      "Fuel-efficient 5.0 HP diesel engine providing maximum torque for dense and tough stalks",
      "Low running cost per acre making it ideal for custom hiring centres (CHCs) and contractors",
      "Mild steel reinforced chassis built for uneven Indian paddy and soybean fields",
      "High-capacity 5.0-litre fuel tank enabling extended field shifts without refuelling",
      "Official Vardhman manufacturer warranty backed by KrishiGears spares network"
    ],
    "applications": [
      "Soybean harvesting specialist",
      "Paddy (Rice) harvesting",
      "Wheat & barley harvesting",
      "Fodder and pulse cutting"
    ],
    "benefits": [
      "Extreme diesel fuel economy: harvests 1 acre on less than 1 litre of diesel",
      "Robust cutting blade engineered for hard crop stems and low-cut soybean harvesting",
      "Wholesale quotation support with fast door-step logistics across India"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "slug": "vardhman-2fpc",
    "category": "crop-reapers",
    "name": "Vardhman 2FPC 5HP Compact Petrol Multi-Crop Reaper",
    "model": "2FPC",
    "brand": "Vardhman",
    "badges": [
      "Quotation on Request",
      "5.0 HP Petrol",
      "Compact & Agile",
      "Terraced Field Specialist"
    ],
    "price": 105000,
    "comparePrice": 120000,
    "images": [
      "/images/products/vardhman/vardhman-2fpc.webp"
    ],
    "specs": {
      "Brand": "Vardhman",
      "Model": "2FPC",
      "Product Type": "Compact Self-Propelled Multi-Crop Reaper",
      "Engine Power": "5.0 HP Petrol Engine",
      "Fuel Type": "Petrol",
      "Fuel Tank Capacity": "3.5 Litres",
      "Cutting Width": "1000 mm / 1200 mm",
      "Weight": "135 kg",
      "Drive System": "Gear Transmission"
    },
    "features": [
      "Compact chassis designed specifically for smallholders, narrow bunds, and terraced plots",
      "Lightweight 135 kg construction allowing easy loading onto pick-up trucks and field transfer",
      "Precision cutter bar delivering clean cuts without lodging grain heads",
      "Ergonomic handle controls for effortless tight-radius turning at field borders"
    ],
    "applications": [
      "Terraced & smallholder paddy harvesting",
      "Wheat harvesting in bounded plots",
      "Millets & pulse harvesting"
    ],
    "benefits": [
      "High agility in small, fragmented Indian landholdings where full-size harvesters cannot enter",
      "Quick field deployment with zero setup time",
      "Wholesale supply with dealer territorial exclusivity options"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "slug": "vardhman-3fd",
    "category": "crop-reapers",
    "name": "Vardhman 3FD 5HP 3-Conveyor Diesel Heavy-Duty Crop Reaper",
    "model": "3FD",
    "brand": "Vardhman",
    "badges": [
      "Quotation on Request",
      "5.0 HP Diesel",
      "3-Conveyor System",
      "Walk-Behind & Ride-On Seat"
    ],
    "price": 145000,
    "comparePrice": 170000,
    "images": [
      "/images/products/vardhman/vardhman-3fd.webp"
    ],
    "specs": {
      "Brand": "Vardhman",
      "Model": "3FD",
      "Product Type": "Heavy-Duty 3-Conveyor Diesel Crop Reaper",
      "Engine Power": "5.0 HP Diesel Engine",
      "Fuel Type": "Diesel",
      "Fuel Tank Capacity": "5.0 Litres",
      "Conveyor System": "3-Star Wheel / 3-Belt Conveyor System",
      "Cutting Width": "1200 mm (4 Feet)",
      "Working Capacity": "1 to 1.5 Acres / Hour",
      "Configurations": "Walk-Behind Handles & Operator Ride-On Seat Attachment",
      "Drive System": "Heavy-Duty Multi-Speed Transmission"
    },
    "features": [
      "3-conveyor star-wheel system engineered specifically for tall-stem crops like mustard, wheat, and Sudan grass",
      "Prevents tall crop stems from tangling or clogging during continuous cutting",
      "Available with comfortable operator ride-on seat attachment for large-scale contract harvesting",
      "5.0 HP air-cooled industrial diesel engine built for high-duty continuous harvesting cycles"
    ],
    "applications": [
      "Tall crop harvesting (Mustard, Sudan Grass, Jowar, Bajra)",
      "High-yield wheat & paddy harvesting",
      "Commercial contract harvesting operations"
    ],
    "benefits": [
      "Tri-conveyor design completely stops crop backfall and ensures uniform row windrowing",
      "Optional ride-on seat allows operators to harvest 8-10 acres a day without physical fatigue",
      "Direct factory supply with genuine OEM conveyor belts and blade sets"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "rly-rh-3800d-sp",
    "category": "power-weeders",
    "name": "KrishiGears RH-3800D-SP Front Rotary Mini Tiller | 247 CC",
    "model": "RH-3800D-SP",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 36000,
    "comparePrice": 44000,
    "images": [
      "/images/catalog/rly-rh-3800d-sp.webp",
      "/images/catalog/rly-rh-3800d-sp-1.webp",
      "/images/catalog/rly-rh-3800d-sp-2.webp",
      "/images/catalog/rly-rh-3800d-sp-3.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "RH-3800D-SP",
      "Product Type": "Front Rotary Mini Tiller",
      "Drive Type": "Self Propelled",
      "Engine Power": "247 CC / 3.6 kW",
      "Engine Model": "173F",
      "Engine Type": "4 Stroke Petrol Engine",
      "Working Width": "38 cm / 15 Inch",
      "Handle": "Adjustable Up / Down Handle",
      "Wheels": "Double Solid Wheels",
      "Starting System": "Easy Recoil Start",
      "Switch": "On / Off Switch",
      "Attachment": "Rotary Blades"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=nkRqMu6Vg9c"
  },
  {
    "provisional": true,
    "slug": "rly-rh-3800d",
    "category": "power-weeders",
    "name": "KrishiGears RH-3800D Front Rotary Mini Tiller | 247 CC",
    "model": "RH-3800D",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 36000,
    "comparePrice": 44000,
    "images": [
      "/images/catalog/rly-rh-3800d.webp",
      "/images/catalog/rly-rh-3800d-1.webp",
      "/images/catalog/rly-rh-3800d-2.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "RH-3800D",
      "Product Type": "Front Rotary Mini Tiller",
      "Operation": "Hand Push",
      "Engine Power": "247 CC / 3.6 kW",
      "Engine Model": "173F",
      "Engine Type": "4 Stroke Petrol Engine",
      "Working Width": "38 cm / 15 Inch",
      "Handle": "Adjustable Up / Down Handle",
      "Wheels": "Double Wheel",
      "Starting System": "Easy Recoil Start",
      "Switch": "On / Off Switch",
      "Attachment": "Rotary Blades"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=PhpDKwwD8P0"
  },
  {
    "provisional": true,
    "slug": "rly-rh-3800g-sp",
    "category": "power-weeders",
    "name": "KrishiGears RH-3800G-SP Front Rotary Mini Tiller",
    "model": "RH-3800G-SP",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 36000,
    "comparePrice": 44000,
    "images": [
      "/images/catalog/rly-rh-3800g-sp.webp",
      "/images/catalog/rly-rh-3800g-sp-1.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "RH-3800G-SP",
      "Product Type": "Front Rotary Mini Tiller",
      "Drive Type": "Self Propelled",
      "Engine Power": "212 CC / 4 kW",
      "Engine Model": "170F",
      "Engine Type": "4 Stroke Petrol Engine",
      "Working Width": "38 cm / 15 Inch",
      "Handle": "Adjustable Up / Down Handle",
      "Wheels": "Double Solid Wheels",
      "Starting System": "Easy Recoil Start",
      "Switch": "On / Off Switch",
      "Free Attachment": "Rotary Blades"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=rcK9SEWUIgg"
  },
  {
    "provisional": true,
    "slug": "rly-rh-3800g",
    "category": "power-weeders",
    "name": "KrishiGears RH-3800G Front Rotary Mini Tiller | 212 CC 4 KW",
    "model": "RH-3800G",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 36000,
    "comparePrice": 44000,
    "images": [
      "/images/catalog/rly-rh-3800g.webp",
      "/images/catalog/rly-rh-3800g-1.webp"
    ],
    "specs": {
      "Model": "RH-3800G",
      "Product Type": "Front Rotary Mini Tiller",
      "Engine": "170F, 4 Stroke",
      "Engine Capacity": "212 CC",
      "Power": "4 KW",
      "Working Width": "38 cm / 15 inch",
      "Operation": "Hand Push",
      "Handle": "Adjustable Up & Down",
      "Weeding System": "7 Blades",
      "Blade Type": "Rotary Blades",
      "Wheel": "Double Wheel",
      "Starting System": "Easy Recoil Start",
      "Switch": "ON / OFF Switch",
      "Free Attachments": "Ridger, 7 Blades & Rotary Blades",
      "Additional Feature": "Wooden Box"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=4D9oSwaOMds"
  },
  {
    "provisional": true,
    "slug": "rly-rh-2600",
    "category": "power-weeders",
    "name": "KrishiGears RH-2600 Front Rotary Mini Tiller | 212 CC 4 KW",
    "model": "RH-2600",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 28500,
    "comparePrice": 34500,
    "images": [
      "/images/catalog/rly-rh-2600.webp",
      "/images/catalog/rly-rh-2600-1.webp",
      "/images/catalog/rly-rh-2600-2.webp",
      "/images/catalog/rly-rh-2600-3.webp"
    ],
    "specs": {
      "Model": "RH-2600",
      "Product Type": "Front Rotary Mini Tiller",
      "Engine": "170F, 4 Stroke",
      "Engine Capacity": "212 CC",
      "Power": "4 KW",
      "Working Width": "26 cm / 10.25 inch",
      "Operation": "Hand Push",
      "Handle": "Adjustable Up & Down",
      "Weeding System": "7 Blades",
      "Wheel": "Double Wheel",
      "Starting System": "Easy Recoil Start",
      "Switch": "ON / OFF Switch",
      "Attachments": "Ridger & 7 Blades",
      "Additional Feature": "Wooden Box"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=Jq3QhvR6vQo"
  },
  {
    "provisional": true,
    "slug": "rly-rh-2000",
    "category": "power-weeders",
    "name": "KrishiGears RH-2000 Front Rotary Mini Tiller",
    "model": "RH-2000",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 28500,
    "comparePrice": 34500,
    "images": [
      "/images/catalog/rly-rh-2000.webp",
      "/images/catalog/rly-rh-2000-1.webp",
      "/images/catalog/rly-rh-2000-2.webp",
      "/images/catalog/rly-rh-2000-3.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "RH-2000",
      "Machine Type": "Front Rotary Mini Tiller",
      "Engine": "170F / 4 Stroke",
      "Engine Power": "212cc / 4 kW",
      "Working Width": "20 cm / 8 inch",
      "Working System": "Front Rotary",
      "Blades": "7 Blades",
      "Handle": "Adjustable Up/Down",
      "Wheel System": "Double Wheel",
      "Starting System": "Easy Recoil Start",
      "Attachments": "Ridger & 7-Blade Weeding Attachment",
      "Packing": "Wooden Box"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=GLFbhme3q-o"
  },
  {
    "provisional": true,
    "slug": "rly-rap-l-rh-6301",
    "category": "power-weeders",
    "name": "KrishiGears RAPL-RH-6301 63CC Petrol Mini Weeder | Buy Online",
    "model": "RAP-L-RH-6301",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 18500,
    "comparePrice": 22500,
    "images": [
      "/images/catalog/rly-rap-l-rh-6301.webp",
      "/images/catalog/rly-rap-l-rh-6301-1.webp",
      "/images/catalog/rly-rap-l-rh-6301-2.webp",
      "/images/catalog/rly-rap-l-rh-6301-3.webp"
    ],
    "specs": {
      "Product Name": "KrishiGears Mini Weeder",
      "Model": "RAP-L-RH-6301",
      "Engine Model": "1E48F / 2 Stroke",
      "Engine Power": "63cc / 2.2 kW",
      "Fuel": "Oil Mix Petrol 1:25",
      "Machine Type": "Mini Weeder",
      "Type": "Carry Type Trolley",
      "Application": "Weeding"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=MsESNW2Lw9o"
  },
  {
    "provisional": true,
    "slug": "rly-my-300g",
    "category": "power-weeders",
    "name": "KrishiGears MY-300G Mini Power Tiller | 63cc",
    "model": "MY-300G",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 28500,
    "comparePrice": 34500,
    "images": [
      "/images/catalog/rly-my-300g.webp",
      "/images/catalog/rly-my-300g-1.webp",
      "/images/catalog/rly-my-300g-2.webp"
    ],
    "specs": {
      "Model": "MY-300G",
      "Product Type": "Mini Power Tiller",
      "Brand": "KrishiGears",
      "Engine Model": "1E48F / 2 Stroke",
      "Engine Power": "63cc / 2.3 kW",
      "Fuel": "Oil Mix Petrol 1:25",
      "Suitable For": "Tilling & Weeding",
      "Control": "Fingertip Accelerator",
      "Switch": "On-Off Switch",
      "Mobility": "Wheels for Easy Movement"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=wT2guo2vykk"
  },
  {
    "provisional": true,
    "slug": "rly-my-573d-upgraded",
    "category": "power-weeders",
    "name": "KrishiGears MY-573D Upgraded Diesel Power Weeder | 247 CC",
    "model": "MY-573D (Upgraded)",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 54000,
    "comparePrice": 64000,
    "images": [
      "/images/catalog/rly-my-573d-upgraded.webp",
      "/images/catalog/rly-my-573d-upgraded-1.webp"
    ],
    "specs": {
      "Model": "MY-573D (Upgraded)",
      "Engine": "173F 4 Stroke Diesel",
      "Displacement": "247 cc",
      "Maximum Power": "3.6 kW",
      "Transmission": "Gear Drive",
      "Starting System": "Recoil",
      "Blades": "32 Pcs",
      "Tyre": "4.0-10 Tubeless",
      "Tilling Width": "1050 mm",
      "Tilling Depth": "100-300 mm",
      "Handle": "Adjustable"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=yHplBY2aolo"
  },
  {
    "provisional": true,
    "slug": "rly-my-550g",
    "category": "power-weeders",
    "name": "KrishiGears MY-550G Upgraded Petrol Power Weeder | 212 CC, 4 KW",
    "model": "MY-550G",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 42000,
    "comparePrice": 49000,
    "images": [
      "/images/catalog/rly-my-550g.webp",
      "/images/catalog/rly-my-550g-1.webp",
      "/images/catalog/rly-my-550g-2.webp"
    ],
    "specs": {
      "Engine": "Petrol",
      "Power": "",
      "Fuel": "Petrol",
      "Start": "Recoil"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=269ibONKkDk"
  },
  {
    "provisional": true,
    "slug": "rly-my-470g-hl",
    "category": "power-weeders",
    "name": "KrishiGears MY-470G-HL Upgraded Petrol Power Weeder | 212 CC",
    "model": "MY-470G-HL",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 38000,
    "comparePrice": 45000,
    "images": [
      "/images/catalog/rly-my-470g-hl.webp",
      "/images/catalog/rly-my-470g-hl-1.webp",
      "/images/catalog/rly-my-470g-hl-2.webp",
      "/images/catalog/rly-my-470g-hl-3.webp"
    ],
    "specs": {
      "Engine": "Petrol",
      "Power": "",
      "Fuel": "Petrol",
      "Start": "Recoil"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=ir6SxHbADeY"
  },
  {
    "provisional": true,
    "slug": "rly-my-473d-upgraded",
    "category": "power-weeders",
    "name": "KrishiGears MY-473D Upgraded Diesel Power Weeder | 247 CC",
    "model": "MY-473D Upgraded",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 48000,
    "comparePrice": 56000,
    "images": [
      "/images/catalog/rly-my-473d-upgraded.webp",
      "/images/catalog/rly-my-473d-upgraded-1.webp",
      "/images/catalog/rly-my-473d-upgraded-2.webp",
      "/images/catalog/rly-my-473d-upgraded-3.webp"
    ],
    "specs": {
      "Model": "MY-473D Upgraded",
      "Engine Model": "173F",
      "Engine Type": "4 Stroke Diesel",
      "Displacement": "247 CC",
      "Maximum Power": "3.6 KW",
      "Transmission": "Gear Drive",
      "Blades": "32 Pcs",
      "Tyre": "5.0-8 Tubeless",
      "Handle": "Adjustable Handle",
      "Tilling Width": "1050 mm",
      "Tilling Depth": "100-300 mm",
      "Weight": "104 kg"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=L1lMBoAhZZ0"
  },
  {
    "provisional": true,
    "slug": "rly-my-800gh",
    "category": "power-weeders",
    "name": "KrishiGears MY-800GH Petrol Power Weeder | 212 CC",
    "model": "MY-800GH",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 48000,
    "comparePrice": 56000,
    "images": [
      "/images/catalog/rly-my-800gh.webp",
      "https://reallyagritech.com/wp-content/uploads/2025/05/MY-800GH-scaled.jpg",
      "https://reallyagritech.com/wp-content/uploads/2025/05/微信图片_20250319132400-1.jpg",
      "https://reallyagritech.com/wp-content/uploads/2025/05/微信图片_20250319132357-1.jpg"
    ],
    "specs": {
      "Model": "MY-800GH",
      "Engine Model": "170F",
      "Fuel Type": "Petrol",
      "Engine Type": "4 Stroke",
      "Displacement": "212 CC",
      "Maximum Power": "4 KW / 3600 RPM",
      "Starting System": "Recoil",
      "Transmission": "Gear",
      "Handle Bar System": "Up / Down / Left / Right",
      "Tyre": "4.0 – 8",
      "Blades": "32 Pcs",
      "Packaging": "Wooden Box"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "rly-rapl-rh-773d-premium",
    "category": "power-weeders",
    "name": "KrishiGears RAPL-RH-773D Premium Power Weeder | 247 CC Diesel",
    "model": "RAPL-RH-773D Premium",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 54000,
    "comparePrice": 64000,
    "images": [
      "/images/catalog/rly-rapl-rh-773d-premium.webp",
      "/images/catalog/rly-rapl-rh-773d-premium-1.webp",
      "/images/catalog/rly-rapl-rh-773d-premium-2.webp",
      "/images/catalog/rly-rapl-rh-773d-premium-3.webp"
    ],
    "specs": {
      "Model": "RAPL-RH-773D Premium",
      "Engine Model": "173F Engine",
      "Displacement / Fuel": "247 CC / Diesel",
      "Max Power / RPM": "4 KW / 3600 RPM",
      "Engine Type": "4-Stroke",
      "Starting System": "Recoil",
      "Transmission": "Gear",
      "Gear": "R, 0, 1, 2",
      "Handle Bar System": "Up / Down",
      "Tyre": "Radial 400-8",
      "Blades": "32 Pcs",
      "Accessories": "Easy Gear System, Side Disc, Adjustable Ridger Attachment"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=3caFNOGZp6w"
  },
  {
    "provisional": true,
    "slug": "rly-my-750gh",
    "category": "power-weeders",
    "name": "KrishiGears MY-750GH Petrol Power Weeder | 212 CC",
    "model": "MY-750GH",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 48000,
    "comparePrice": 56000,
    "images": [
      "/images/catalog/rly-my-750gh.webp",
      "https://reallyagritech.com/wp-content/uploads/2025/05/MY-750GH-scaled.jpg",
      "https://reallyagritech.com/wp-content/uploads/2025/05/微信图片_20250313152935.jpg",
      "https://reallyagritech.com/wp-content/uploads/2025/05/微信图片_20250313152957.jpg"
    ],
    "specs": {
      "Model": "MY-750GH",
      "Engine Model": "170F – Petrol",
      "Engine Type": "4-Stroke",
      "Displacement": "212 CC",
      "Max Power / RPM": "4 KW / 3600 RPM",
      "Starting System": "Recoil",
      "Transmission": "Gear",
      "Gear": "R, 0, 1, 2",
      "Handle Bar System": "Up / Down / Left / Right",
      "Tyre": "4.0 – 8",
      "Blades": "32 Pcs",
      "Blade Configuration": "32 Blades with Disc",
      "Packaging": "Wooden Box"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "rly-rapl-rh-700g",
    "category": "power-weeders",
    "name": "KrishiGears RAPL-RH-700G Petrol Power Weeder | 212 CC",
    "model": "RAPL-RH-700G",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 42000,
    "comparePrice": 49000,
    "images": [
      "/images/catalog/rly-rapl-rh-700g.webp",
      "/images/catalog/rly-rapl-rh-700g-1.webp",
      "/images/catalog/rly-rapl-rh-700g-2.webp",
      "/images/catalog/rly-rapl-rh-700g-3.webp"
    ],
    "specs": {
      "Model": "RAPL-RH-700G",
      "Engine": "170 Engine, 4 Stroke",
      "Displacement": "212 CC",
      "Maximum Power": "4 kW",
      "Blades": "32 Pcs",
      "Gear": "R, 0, 1, 2",
      "Handlebar": "Up / Down",
      "Tyre": "400-10 Radial",
      "Starting System": "Recoil",
      "Fuel": "Petrol"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=W0nOdMcamCE"
  },
  {
    "provisional": true,
    "slug": "rly-my-600g",
    "category": "power-weeders",
    "name": "KrishiGears MY-600G Power Weeder | Petrol Power Weeder",
    "model": "MY-600G",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 42000,
    "comparePrice": 49000,
    "images": [
      "/images/catalog/rly-my-600g.webp",
      "https://reallyagritech.com/wp-content/uploads/2025/03/MY-600G-.jpg",
      "https://reallyagritech.com/wp-content/uploads/2025/03/MY-600G-1-1.jpg",
      "https://reallyagritech.com/wp-content/uploads/2025/03/MY-600G-1.jpg"
    ],
    "specs": {
      "Model": "MY-600G",
      "Engine Model": "170F Engine",
      "Fuel / Displacement": "Petrol / 212 CC",
      "Maximum Power / RPM": "4.2 kW / 3600 RPM",
      "Starting System": "Recoil",
      "Transmission": "Gear",
      "Gear": "R, 0, 1, 2",
      "Handlebar System": "Up / Down / Left / Right",
      "Tyre": "4.0 – 8 Tubeless",
      "Blades": "32 Pcs",
      "Tilling Depth": "100 – 300 mm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=1H2wY6Tf1YQ"
  },
  {
    "provisional": true,
    "slug": "rly-my-673d-kama-engine",
    "category": "power-weeders",
    "name": "KrishiGears MY-673D Power Weeder | Diesel Power Weeder",
    "model": "MY-673D KAMA Engine",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 54000,
    "comparePrice": 64000,
    "images": [
      "/images/catalog/rly-my-673d-kama-engine.webp",
      "/images/catalog/rly-my-673d-kama-engine-1.webp",
      "/images/catalog/rly-my-673d-kama-engine-2.webp",
      "/images/catalog/rly-my-673d-kama-engine-3.webp"
    ],
    "specs": {
      "Model": "MY-673D KAMA Engine",
      "Engine Model": "173F Engine",
      "Displacement / Fuel": "247 CC / Diesel",
      "Maximum Power / RPM": "4 kW / 3600 RPM",
      "Starting System": "Recoil",
      "Transmission": "Gear",
      "Gear": "R, 0, 1, 2",
      "Handle Bar System": "Up / Down",
      "Tyre": "4.0-8 Tubeless",
      "Blades": "32 Pcs"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "rly-my-685d",
    "category": "power-weeders",
    "name": "KrishiGears MY-685D Power Weeder | 406 CC Diesel",
    "model": "MY-685D",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 56000,
    "comparePrice": 66000,
    "images": [
      "/images/catalog/rly-my-685d.webp",
      "/images/catalog/rly-my-685d-1.webp",
      "/images/catalog/rly-my-685d-2.webp",
      "/images/catalog/rly-my-685d-3.webp"
    ],
    "specs": {
      "Engine": "Diesel",
      "Power": "",
      "Fuel": "Diesel",
      "Start": "Recoil"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=T9FhEhaZngo"
  },
  {
    "provisional": true,
    "slug": "rly-my-685d-de-kama-engine",
    "category": "power-weeders",
    "name": "KrishiGears MY-685D-DE Power Weeder | 406 CC Diesel",
    "model": "MY-685D-DE KAMA Engine",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 88000,
    "comparePrice": 99000,
    "images": [
      "/images/catalog/rly-my-685d-de-kama-engine.webp"
    ],
    "specs": {
      "Model": "MY-685D-DE KAMA Engine",
      "Engine Model": "186F Engine",
      "Engine Type": "Diesel",
      "Displacement": "406 CC",
      "Maximum Power": "5.5 kW / 3600 RPM",
      "Starting System": "Recoil / Electric",
      "Transmission": "Gear",
      "Gear": "R, 0, 1, 2",
      "Handle Bar System": "Up / Down / Left / Right",
      "Tyre": "5.0 – 12",
      "Blades (Dry Land)": "40 Pcs",
      "Special Feature": "Adjustable Ridger Attachment"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
    {
    "provisional": true,
    "slug": "rly-my-570g",
    "category": "power-weeders",
    "name": "KrishiGears MY-570G Power Weeder | 212 CC Petrol",
    "model": "MY-570G",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 39000,
    "comparePrice": 46000,
    "images": [
      "/images/catalog/rly-my-570g.webp",
      "/images/catalog/rly-my-570g-1.webp",
      "/images/catalog/rly-my-570g-2.webp",
      "/images/catalog/rly-my-570g-3.webp"
    ],
    "specs": {
      "Model": "MY-570G",
      "Engine Model": "170F Engine",
      "Fuel Type": "Petrol",
      "Displacement": "212 CC",
      "Maximum Power": "4 kW / 3600 RPM",
      "Starting System": "Recoil",
      "Transmission": "Gear",
      "Handlebar System": "Up / Down",
      "Tyre": "4.0-8 Rubber Tyre",
      "Blades": "32 Pcs – Dry Land",
      "Gear": "R, 0, 1, 2",
      "Tilling Depth": "100–300 mm",
      "Tilling Width": "1050 mm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "kg-my-573d",
    "category": "power-weeders",
    "name": "KrishiGears KG-MY-573D Power Weeder | 247 CC Diesel",
    "model": "KG-MY-573D",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 54000,
    "comparePrice": 64000,
    "images": [
      "/images/catalog/kg-my-573d.webp",
      "/images/catalog/kg-my-573d-1.webp",
      "/images/catalog/kg-my-573d-2.webp",
      "/images/catalog/kg-my-573d-3.webp"
    ],
    "specs": {
      "Model": "KrishiGears MY-573D",
      "Machine Type": "Diesel Power Weeder",
      "Engine Model": "173F Engine",
      "Fuel": "Diesel",
      "Displacement": "247 CC",
      "Maximum Power": "4 kW @ 3600 RPM",
      "Starting System": "Recoil",
      "Transmission": "Gear",
      "Gear": "R, 0, 1, 2",
      "Handlebar System": "Up / Down",
      "Tyre": "4.0-8",
      "Blades": "32 PCS",
      "Tilling Depth": "100–300 mm",
      "Tilling Width": "1050 mm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=yHplBY2aolo"
  },
  {
    "provisional": true,
    "slug": "rly-my-578d",
    "category": "power-weeders",
    "name": "KrishiGears MY-578D Diesel Power Weeder | 296cc, 32 Blades",
    "model": "MY-578D",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 39000,
    "comparePrice": 46000,
    "images": [
      "/images/catalog/rly-my-578d.webp",
      "/images/catalog/rly-my-578d-1.webp",
      "/images/catalog/rly-my-578d-2.webp",
      "/images/catalog/rly-my-578d-3.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "MY-578D",
      "Engine Model": "178F Engine",
      "Fuel Type": "Diesel",
      "Displacement": "296 cc",
      "Maximum Power": "4.4 kW @ 4000 RPM",
      "Starting System": "Recoil",
      "Transmission": "Gear",
      "Gear": "R, 0, 1, 2",
      "Handlebar System": "Up / Down / Left / Right",
      "Tyre": "5.0-12",
      "Blades": "32 Pcs",
      "Tilling Depth": "100–300 mm",
      "Tilling Width": "1350 mm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=Kxh0zchNuMw"
  },
  {
    "provisional": true,
    "slug": "kg-my-585d",
    "category": "power-weeders",
    "name": "KrishiGears KG-MY-585D Diesel Power Weeder | 406cc, 40 Blades",
    "model": "KG-MY-585D",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 56000,
    "comparePrice": 66000,
    "images": [
      "/images/catalog/kg-my-585d.webp",
      "/images/catalog/kg-my-585d-1.webp",
      "/images/catalog/kg-my-585d-2.webp"
    ],
    "specs": {
      "Model": "KrishiGears MY-585D",
      "Engine": "186F Diesel Engine",
      "Displacement / Fuel": "406 cc / Diesel",
      "Maximum Power": "5.5 kW @ 3600 RPM",
      "Starting System": "Recoil",
      "Transmission": "Gear",
      "Gear": "R, 0, 1, 2",
      "Handlebar System": "Up / Down / Left / Right",
      "Tyre": "5.0-12",
      "Blades": "40 Pcs",
      "Tilling Depth": "100–300 mm",
      "Tilling Width": "1350 mm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "rly-my-585d-de",
    "category": "power-weeders",
    "name": "KrishiGears MY-585D-DE Diesel Power Weeder | 406 CC, 5.5 kW",
    "model": "MY-585D-DE",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 62000,
    "comparePrice": 72000,
    "images": [
      "/images/catalog/rly-my-585d-de.webp",
      "/images/catalog/rly-my-585d-de-1.webp",
      "/images/catalog/rly-my-585d-de-2.webp",
      "/images/catalog/rly-my-585d-de-3.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "MY-585D-DE",
      "Product Type": "Diesel Power Weeder",
      "Engine Model": "186F Engine",
      "Fuel Type": "Diesel",
      "Engine Displacement": "406 CC",
      "Maximum Power": "5.5 kW",
      "Maximum RPM": "3600 RPM",
      "Starting System": "Recoil / Electric",
      "Transmission": "Gear",
      "Gear": "R, 0, 1, 2",
      "Handle Bar System": "Up / Down / Left / Right",
      "Tyre Size": "5.0-12",
      "Blades": "40 Pcs (Dry Land)",
      "Tilling Depth": "100–300 mm",
      "Tilling Width": "1350 mm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
    {
    "provisional": true,
    "slug": "rly-my-480g",
    "category": "power-weeders",
    "name": "KrishiGears MY-480G Petrol Power Weeder | 212 CC, 4 kW",
    "model": "MY-480G",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 38000,
    "comparePrice": 45000,
    "images": [
      "/images/catalog/rly-my-480g.webp",
      "/images/catalog/rly-my-480g-1.webp",
      "/images/catalog/rly-my-480g-2.webp",
      "/images/catalog/rly-my-480g-3.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "MY-480G",
      "Product Type": "Petrol Power Weeder",
      "Engine Model": "170F / 4 Stroke",
      "Engine Displacement": "212 CC",
      "Engine Power": "4 kW",
      "Starting System": "Easy Start Technology",
      "Transmission": "Gear",
      "Handle Bar System": "Up / Down Adjustable",
      "Blades": "32 Pcs Heavy Duty",
      "Tilling Width": "1050 mm",
      "Tilling Depth": "100–300 mm",
      "Tyre Size": "4.0-8"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "rly-my-478d",
    "category": "power-weeders",
    "name": "KrishiGears MY-478D Diesel Power Weeder | 296CC Gear Drive",
    "model": "MY-478D",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 48000,
    "comparePrice": 56000,
    "images": [
      "/images/catalog/rly-my-478d.webp",
      "/images/catalog/rly-my-478d-1.webp",
      "/images/catalog/rly-my-478d-2.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "MY-478D",
      "Product Type": "Diesel Power Weeder",
      "Engine Model": "178F, 4-Stroke Diesel Engine",
      "Engine Capacity": "296 CC",
      "Maximum Power": "4.4 kW",
      "Fuel Type": "Diesel",
      "Starting System": "Recoil Start",
      "Transmission": "Gear Drive",
      "Handle Bar System": "Adjustable Up / Down & Left / Right",
      "Blade Quantity": "32 Heavy-Duty Blades",
      "Tilling Width": "1050 mm",
      "Tilling Depth": "100–300 mm",
      "Tyre Size": "4.0-8"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "rly-my-473d",
    "category": "power-weeders",
    "name": "KrishiGears MY-473D Diesel Power Weeder | 247 CC Gear Drive",
    "model": "MY-473D",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 48000,
    "comparePrice": 56000,
    "images": [
      "/images/catalog/rly-my-473d.webp",
      "/images/catalog/rly-my-473d-1.webp",
      "/images/catalog/rly-my-473d-2.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "MY-473D",
      "Product Type": "Diesel Power Weeder",
      "Engine Model": "173F Diesel Engine",
      "Engine Capacity": "247 CC",
      "Fuel Type": "Diesel",
      "Maximum Power": "4 kW @ 3600 RPM",
      "Starting System": "Recoil Start",
      "Transmission": "Gear Drive",
      "Gear Selection": "Reverse, Neutral, 1 & 2 Forward Gears",
      "Handle Bar System": "Up / Down Adjustable",
      "Tyre Size": "4.0-8 Rubber Tyres",
      "Blade Quantity": "32 Heavy-Duty Blades",
      "Additional Features": "Easy Gear System, Side Disc"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=L1lMBoAhZZ0"
  },
  {
    "provisional": true,
    "slug": "rly-my-470g",
    "category": "power-weeders",
    "name": "KrishiGears MY-470G Petrol Power Weeder | Heavy Duty Farm Machine",
    "model": "MY-470G",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 38000,
    "comparePrice": 45000,
    "images": [
      "/images/catalog/rly-my-470g.webp",
      "/images/catalog/rly-my-470g-1.webp",
      "/images/catalog/rly-my-470g-2.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "MY-470G",
      "Product Type": "Petrol Power Weeder",
      "Engine Quality": "Premium",
      "Fuel Tank Capacity": "5 Litres",
      "Tyre Size": "5.0-8",
      "Fender": "Double",
      "Bumper": "Heavy Duty",
      "Blade Weight": "350 gms",
      "Tool Bar": "Metal",
      "Gross Weight": "95 kg",
      "Handle Seat Design": "Improved",
      "Handle Seat Cover": "Yes",
      "Starting System": "Improved Recoil Starter",
      "Air Filter & Muffler": "Improved",
      "Packing": "7 mm Wooden Box"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=ir6SxHbADeY"
  },
  {
    "provisional": true,
    "slug": "rly-my-450g",
    "category": "power-weeders",
    "name": "KrishiGears MY-450G Petrol Power Weeder | 212 CC Gear Drive Machine",
    "model": "MY-450G",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 38000,
    "comparePrice": 45000,
    "images": [
      "/images/catalog/rly-my-450g.webp",
      "/images/catalog/rly-my-450g-1.webp",
      "/images/catalog/rly-my-450g-2.webp",
      "/images/catalog/rly-my-450g-3.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "MY-450G",
      "Product Type": "Petrol Power Weeder",
      "Engine Model": "170F, 4-Stroke Petrol Engine",
      "Engine Capacity": "212 CC",
      "Power Output": "4 kW",
      "Starting System": "Recoil Start",
      "Transmission": "Gear Drive",
      "Handlebar System": "Adjustable (Up / Down)",
      "Tyre Size": "4.0–8",
      "Blade Quantity": "24 Heavy-Duty Blades",
      "Tilling Width": "800 mm",
      "Tilling Depth": "100–300 mm"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "rly-my-380g",
    "category": "power-weeders",
    "name": "KrishiGears MY-380G Petrol Power Weeder | 212 CC Gear Drive",
    "model": "MY-380G",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 39000,
    "comparePrice": 46000,
    "images": [
      "/images/catalog/rly-my-380g.webp",
      "/images/catalog/rly-my-380g-1.webp",
      "/images/catalog/rly-my-380g-2.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "MY-380G",
      "Product Type": "Petrol Power Weeder",
      "Engine Type": "170F 4-Stroke Petrol Engine",
      "Engine Capacity": "212 CC",
      "Power Output": "4 kW",
      "Transmission": "Gear Drive",
      "Tilling Width": "1050 mm",
      "Tilling Depth": "100–300 mm",
      "Blade Quantity": "32 Blades",
      "Tyre Type": "ATV Tyre 19 × 7 × 8",
      "Suspension": "Double Shocker",
      "Handle": "Adjustable",
      "Suitable For": "Rotary Tillage, Trenching, Weeding, Ridging"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "rly-my-370g",
    "category": "power-weeders",
    "name": "KrishiGears MY-370G Petrol Power Weeder | Agricultural Power Weeder",
    "model": "MY-370G",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 39000,
    "comparePrice": 46000,
    "images": [
      "/images/catalog/rly-my-370g.webp",
      "/images/catalog/rly-my-370g-1.webp",
      "/images/catalog/rly-my-370g-2.webp",
      "/images/catalog/rly-my-370g-3.webp"
    ],
    "specs": {
      "Model": "MY-370G",
      "Engine Model": "170F Petrol",
      "Engine Type": "4-Stroke",
      "Displacement": "212cc",
      "Maximum Speed": "3600 RPM",
      "Starting System": "Recoil",
      "Transmission": "Gear Driven",
      "Handlebar": "Up & Down Adjustable",
      "Tyre Size": "4.00-8 Solid",
      "Blades": "32 PCS with Disc",
      "Packing": "Wooden Box"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=3gjU1Ybtb10"
  },
  {
    "provisional": true,
    "slug": "rly-my-360g",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder MY-360G | 212 CC Petrol Weeder",
    "model": "MY-360G",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 39000,
    "comparePrice": 46000,
    "images": [
      "/images/catalog/rly-my-360g.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "MY-360G",
      "Product Type": "Petrol Power Weeder",
      "Engine Type": "170F, 4-Stroke Petrol Engine",
      "Engine Capacity": "212 CC",
      "Power Output": "4 kW",
      "Transmission": "Gear Drive",
      "Tilling Width": "1050 mm",
      "Tilling Depth": "100–300 mm",
      "Blade Quantity": "32 Blades",
      "Tyre Size": "4.0–8 Solid",
      "Handle": "Adjustable",
      "Applications": "Rotary Tillage, Weeding, Trenching & Ridging"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=2Yp4xsMhtkQ"
  },
  {
    "provisional": true,
    "slug": "rly-my-373d",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder MY-373D | 173F Diesel Power Weeder",
    "model": "MY-373D",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 39000,
    "comparePrice": 46000,
    "images": [
      "/images/catalog/rly-my-373d.webp",
      "/images/catalog/rly-my-373d-1.webp",
      "/images/catalog/rly-my-373d-2.webp",
      "/images/catalog/rly-my-373d-3.webp"
    ],
    "specs": {
      "Model": "MY-373D",
      "Engine Model": "173F Diesel",
      "Engine Type": "4-Stroke",
      "Displacement": "247cc",
      "Maximum Speed": "3600 RPM",
      "Starting System": "Recoil Starter",
      "Transmission": "Gear Driven",
      "Handlebar": "Adjustable Up & Down",
      "Tyre Size": "4.00-8 Solid Tyres",
      "Blades": "32 PCS Rotary Blades with Disc",
      "Packing": "Wooden Box"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=72bSCq8HP0M"
  },
  {
    "provisional": true,
    "slug": "rly-rapl-sm-g90",
    "category": "farm-machinery",
    "name": "KrishiGears Stubble Mower RAPL-SM-G90",
    "model": "RAPL-SM-G90",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 39000,
    "comparePrice": 46000,
    "images": [
      "/images/catalog/rly-rapl-sm-g90.webp"
    ],
    "specs": {
      "Engine": "Petrol",
      "Power": "",
      "Fuel": "Petrol",
      "Start": "Recoil"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Commercial farm maintenance",
      "Post-harvest residue management",
      "Rural enterprise machinery operations"
    ],
    "benefits": [
      "Heavy-duty commercial durability",
      "Direct factory wholesale pricing with GST billing",
      "Readily available OEM replacement spare parts"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "rly-rapl-sm-g50",
    "category": "farm-machinery",
    "name": "KrishiGears Stubble Mower RAPL-SM-G50",
    "model": "RAPL-SM-G50",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 39000,
    "comparePrice": 46000,
    "images": [
      "/images/catalog/rly-rapl-sm-g50.webp",
      "/images/catalog/rly-rapl-sm-g50-1.webp",
      "/images/catalog/rly-rapl-sm-g50-2.webp",
      "/images/catalog/rly-rapl-sm-g50-3.webp"
    ],
    "specs": {
      "Engine": "Petrol",
      "Power": "",
      "Fuel": "Petrol",
      "Start": "Recoil"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Commercial farm maintenance",
      "Post-harvest residue management",
      "Rural enterprise machinery operations"
    ],
    "benefits": [
      "Heavy-duty commercial durability",
      "Direct factory wholesale pricing with GST billing",
      "Readily available OEM replacement spare parts"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8433",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "rly-rapl-apw-7000d",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Cum Stubble Mower RAPL-APW-7000D",
    "model": "RAPL-APW-7000D",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 85000,
    "comparePrice": 98000,
    "images": [
      "/images/catalog/rly-rapl-apw-7000d.webp",
      "/images/catalog/rly-rapl-apw-7000d-1.webp",
      "/images/catalog/rly-rapl-apw-7000d-2.webp",
      "/images/catalog/rly-rapl-apw-7000d-3.webp"
    ],
    "specs": {
      "Engine": "Diesel",
      "Power": "",
      "Fuel": "Diesel",
      "Start": "Recoil"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=2eT-PCl364E"
  },
  {
    "provisional": true,
    "slug": "rly-rapl-apw-6000g",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Cum Stubble Mower RAPL-APW-6000G",
    "model": "RAPL-APW-6000G",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 85000,
    "comparePrice": 98000,
    "images": [
      "/images/catalog/rly-rapl-apw-6000g.webp",
      "/images/catalog/rly-rapl-apw-6000g-1.webp",
      "/images/catalog/rly-rapl-apw-6000g-2.webp",
      "/images/catalog/rly-rapl-apw-6000g-3.webp"
    ],
    "specs": {
      "Engine": "Petrol",
      "Power": "",
      "Fuel": "Petrol",
      "Start": "Recoil"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=LMiOYEk-LsM"
  },
  {
    "provisional": true,
    "slug": "rly-rapl-apw-5000g",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder Cum Stubble Mower RAPL-APW-5000G",
    "model": "RAPL-APW-5000G",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 85000,
    "comparePrice": 98000,
    "images": [
      "/images/catalog/rly-rapl-apw-5000g.webp",
      "/images/catalog/rly-rapl-apw-5000g-1.webp",
      "/images/catalog/rly-rapl-apw-5000g-2.webp",
      "/images/catalog/rly-rapl-apw-5000g-3.webp"
    ],
    "specs": {
      "Engine": "Petrol",
      "Power": "",
      "Fuel": "Petrol",
      "Start": "Recoil"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=VD0wYkgW8K0"
  },
  {
    "provisional": true,
    "slug": "rly-my-573d",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder MY-573D",
    "model": "MY-573D",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 54000,
    "comparePrice": 64000,
    "images": [
      "/images/catalog/rly-my-573d.webp",
      "/images/catalog/rly-my-573d-1.webp",
      "/images/catalog/rly-my-573d-2.webp",
      "/images/catalog/rly-my-573d-3.webp"
    ],
    "specs": {
      "ENGINE": "173F DIESEL ENGINE",
      "DISPLACEMENT": "247CC ,4 STROKE",
      "TRANSMISSION": "GEAR DRIVE",
      "POWER": "4 KW",
      "BLADES": "32 PCS DRY LAND",
      "ATTACHMENTS": "SIDE DISC",
      "TYRE": "4-0-8",
      "START TYPE": "RECOIL START"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=yHplBY2aolo"
  },
  {
    "provisional": true,
    "slug": "rly-my-470-gh",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder MY-470-GH",
    "model": "MY-470-GH",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 39000,
    "comparePrice": 46000,
    "images": [
      "/images/catalog/rly-my-470-gh.webp",
      "https://reallyagritech.com/wp-content/uploads/2026/08/16-1-scaled.jpg",
      "https://reallyagritech.com/wp-content/uploads/2026/08/15-1-scaled.jpg",
      "https://reallyagritech.com/wp-content/uploads/2026/08/17-1-scaled.jpg"
    ],
    "specs": {
      "ENGINE": "170F PETROL",
      "DISPLACEMENT": "212CC ,4 STROKE",
      "TRANSMISSION": "GEAR DRIVE",
      "POWER": "4 KW",
      "BLADES": "32 PCS DRY LAND",
      "ATTACHMENTS": "SIDE DISC",
      "TYRE": "4-0-8",
      "START TYPE": "RECOIL START WITH HEADLAMP"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5,
    "video": "https://www.youtube.com/watch?v=ir6SxHbADeY"
  },
  {
    "provisional": true,
    "slug": "rly-my-550g-es",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder – MY-550G-ES",
    "model": "MY-550G-ES",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 42000,
    "comparePrice": 49000,
    "images": [
      "/images/catalog/rly-my-550g-es.webp"
    ],
    "specs": {
      "ENGINE MODEL": "170F ENGINE",
      "DISPLACEMENT/FUEL": "212CC/PETROL",
      "MAX POWER/RPM": "4KW/3600RPM",
      "STARTING SYSTEM": "RECOIL/ELECTRIC",
      "TRANSMISSION": "GEAR",
      "HANDLE BAR SYSTEM": "UP/DOWN",
      "TYRE": "4. 0-8",
      "BLADES (DRY LAND)": "24 PCS",
      "GEAR": "R,0,1,2",
      "TILLING DEPTH (MM)": "100-300MM",
      "TILLING WIDTH (MM)": "800MM",
      "FUEL CONSUMPTION PER HOUR": "374G/KW. H"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "rly-my-585d",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder MY-585D",
    "model": "MY-585D",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 56000,
    "comparePrice": 66000,
    "images": [
      "/images/catalog/rly-my-585d.webp",
      "https://reallyagritech.com/wp-content/uploads/2025/05/MY-585-DE.jpg",
      "https://reallyagritech.com/wp-content/uploads/2025/05/d2c7e9c4b577226690969bceafa67a9-scaled.jpg",
      "https://reallyagritech.com/wp-content/uploads/2025/05/44bf36821e73185d7f73ca7581c8c52-scaled.jpg"
    ],
    "specs": {
      "ENGINE": "186F DIESEL ENGINE",
      "DISPLACEMENT": "406CC ,4 STROKE",
      "TRANSMISSION": "GEAR DRIVE",
      "POWER": "5.5 KW",
      "BLADES": "40 PCS DRY LAND",
      "ATTACHMENTS": "SIDE DISC",
      "TYRE": "5-0-12",
      "START TYPE": "RECOIL START"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "slug": "rly-my-585-de",
    "category": "power-weeders",
    "name": "KrishiGears Power Weeder MY-585-DE",
    "model": "MY-585-DE",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "Commercial Grade",
      "Industrial Quality Standards"
    ],
    "price": 39000,
    "comparePrice": 46000,
    "images": [
      "/images/catalog/rly-my-585-de.webp",
      "https://reallyagritech.com/wp-content/uploads/2025/05/MY-585-DE.jpg",
      "https://reallyagritech.com/wp-content/uploads/2025/05/d2c7e9c4b577226690969bceafa67a9-scaled.jpg",
      "https://reallyagritech.com/wp-content/uploads/2025/05/44bf36821e73185d7f73ca7581c8c52-scaled.jpg"
    ],
    "specs": {
      "ENGINE": "186F DIESEL ENGINE",
      "DISPLACEMENT": "406CC ,4 STROKE",
      "TRANSMISSION": "GEAR DRIVE",
      "POWER": "5.5 KW",
      "BLADES": "40 PCS DRY LAND",
      "ATTACHMENTS": "SIDE DISC",
      "TYRE": "5-0-12",
      "START TYPE": "SELF START (WITHOUT BATTERY )/RECOIL START"
    },
    "features": [
      "Genuine KrishiGears branded product",
      "Backed by manufacturer warranty",
      "PAN India delivery from KrishiGears",
      "Genuine spare parts availability",
      "Genuine KrishiGears commercial agricultural machinery",
      "Field-ready commercial chassis & transparent model specifications",
      "Precision-engineered transmission case for tough Indian soil",
      "PAN-India insured dispatch from KrishiGears Express Network",
      "Genuine OEM-spec replacement spare parts (PAN-India GST supply)"
    ],
    "applications": [
      "Cotton & Sugarcane inter-cultivation",
      "Vegetable row de-weeding & aeration",
      "Paddy wetland preparation (with cage wheels)",
      "Orchard basin tillage & fertilizer incorporation"
    ],
    "benefits": [
      "Cuts inter-cultivation labor cost by up to 70% in row crops",
      "High-torque de-weeding and soil aeration in tough Indian soils",
      "Heavy-duty commercial drivetrain built for Indian soil & model-verified spare parts support"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-cr120-crop-reaper",
    "category": "crop-reapers",
    "name": "KrishiGears KG-CR120 7.5 HP 4-Foot Paddy & Wheat Crop Reaper",
    "model": "KG-CR120",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-reaper-2fp_65533e86-5278-4d77-b94b-38a7649febc1.jpg?v=1795340006"
    ],
    "specs": {
      "Engine": "7.5 HP 212cc 4-Stroke OHV Petrol",
      "Cutting Width": "120 cm (4 Feet) Front Sickle Bar",
      "Speed": "1.0-1.5 Acres/Hr | Cut Height: 30-50 mm",
      "Spec 4": "Low Shatter Loss (<1%) | Independent Clutches"
    },
    "features": [
      "Verified KRISHIGEARS KG-CR120 specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 7.5 HP 212cc 4-Stroke OHV Petrol",
      "Cutting Width: 120 cm (4 Feet) Front Sickle Bar",
      "Speed: 1.0-1.5 Acres/Hr | Cut Height: 30-50 mm",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/167594bdc23b4c38acf97bd85f683ccf/167594bdc23b4c38acf97bd85f683ccf.SD-480p-1.2Mbps-105527285.mp4",
    "hsn": "8432",
    "gst": 5,
    "farmingtoolsHandle": "kg-stg-reaper-2fp"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-6n100-rice-flour-mill",
    "category": "farm-machinery",
    "name": "KrishiGears KG-6N100 4.5 HP Combined Rice & Flour Mill",
    "model": "KG-6N100",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-sun-6n100-sasfm3-66756afd_791b7726-b1c3-45e7-9f9c-0f2dcc8b9d51.jpg?v=1795339993"
    ],
    "specs": {
      "Motor": "4.5 HP Copper Industrial Motor (3-Phase)",
      "Throughput": "180-500 kg/hr Paddy Rice & Flour",
      "Dual Function": "Rice Dehusking + Spice/Grain Grinding",
      "Spec 4": "1-Year Service Support + Pan-India Spare Parts"
    },
    "features": [
      "Verified KRISHIGEARS KG-6N100 specification build with GST Tax Invoice (HSN 8437)",
      "Motor: 4.5 HP Copper Industrial Motor (3-Phase)",
      "Throughput: 180-500 kg/hr Paddy Rice & Flour",
      "Dual Function: Rice Dehusking + Spice/Grain Grinding",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/bd0eb93961134804acc4b3156d91b475/bd0eb93961134804acc4b3156d91b475.SD-480p-1.0Mbps-105527356.mp4",
    "hsn": "8437",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-sun-6n100-sasfm3-66756afd"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-sa03-pulverizer",
    "category": "farm-machinery",
    "name": "KrishiGears KG-SA03 5 HP Heavy-Duty Commercial Pulverizer & Grinder",
    "model": "KG-SA03",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-sun-sa-03-5bedc6d5_b57235bc-9766-4e57-9e76-aa222f602bb0.jpg?v=1795340005"
    ],
    "specs": {
      "Motor": "5 HP Heavy-Duty Commercial Grinder",
      "Applications": "Turmeric, Chilli, Coriander, Besan",
      "Spec 3": "Fine-Mesh Pulverizing Chamber | Commercial Build",
      "Spec 4": "GST Tax Invoice + Pan-India Delivery"
    },
    "features": [
      "Verified KRISHIGEARS KG-SA03 specification build with GST Tax Invoice (HSN 8437)",
      "Motor: 5 HP Heavy-Duty Commercial Grinder",
      "Applications: Turmeric, Chilli, Coriander, Besan",
      "Fine-Mesh Pulverizing Chamber | Commercial Build",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/30838ac261884fb7ba6cb7bf606db862/30838ac261884fb7ba6cb7bf606db862.SD-480p-1.0Mbps-105527392.mp4",
    "hsn": "8437",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-sun-sa-03-5bedc6d5"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-bs100-trolley-sprayer",
    "category": "farm-machinery",
    "name": "KrishiGears KG-BS100 100-Litre Trolley Agricultural Power Sprayer",
    "model": "KG-BS100",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-really-rapl-bs-100-2546f2dc_eadd7161-29f4-45e3-8ce2-6f8e19af4a06.jpg?v=1795339937",
      "https://reallyagritech.com/wp-content/uploads/2025/05/RAPL-BS-100-1-scaled.jpg",
      "https://reallyagritech.com/wp-content/uploads/2025/05/IMG_2541.png",
      "https://reallyagritech.com/wp-content/uploads/2025/05/IMG_2543.png"
    ],
    "specs": {
      "Tank Capacity": "100 Litre Heavy-Duty Chemical Tank",
      "Mobility": "Heavy Trolley Frame with Field Wheels",
      "Spray Reach": "High-Pressure Brass HTP Pump + Hose",
      "Spec 4": "Ideal for Orchards, Row Crops & Plantations"
    },
    "features": [
      "Verified KRISHIGEARS KG-BS100 specification build with GST Tax Invoice (HSN 8424)",
      "Tank Capacity: 100 Litre Heavy-Duty Chemical Tank",
      "Mobility: Heavy Trolley Frame with Field Wheels",
      "Spray Reach: High-Pressure Brass HTP Pump + Hose",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/239649dd8e54401b9ef5e5c7784dd2e6/239649dd8e54401b9ef5e5c7784dd2e6.SD-480p-1.0Mbps-105527425.mp4",
    "hsn": "8424",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-really-rapl-bs-100-2546f2dc"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-fg180-thermal-fogger",
    "category": "farm-machinery",
    "name": "KrishiGears KG-FG180 Thermal Aerosol Disinfection Fogging Machine",
    "model": "KG-FG180",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-really-r180-35d88dc2_5aef5aca-6480-4d22-bce3-dd2e7248faa6.jpg?v=1795339932"
    ],
    "specs": {
      "Chemical Tank": "6.0 Litres Twin-Tube Discharge",
      "Fogging Output": "20-40 Litres/Hour Coverage",
      "Fuel": "Regular Petrol | Electronic Ignition",
      "Spec 4": "For Poultry Biosecurity, Dairy & Municipal Use"
    },
    "features": [
      "Verified KRISHIGEARS KG-FG180 specification build with GST Tax Invoice (HSN 8432)",
      "Chemical Tank: 6.0 Litres Twin-Tube Discharge",
      "Fogging Output: 20-40 Litres/Hour Coverage",
      "Fuel: Regular Petrol | Electronic Ignition",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/14a40385b6e04adf86f659b35301c2f8/14a40385b6e04adf86f659b35301c2f8.SD-480p-1.0Mbps-105527470.mp4",
    "hsn": "8432",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-really-r180-35d88dc2"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-ea63-earth-auger",
    "category": "earth-augers",
    "name": "KrishiGears KG-EA63 3.0 HP (63cc) Heavy-Duty Earth Auger with 8\" Bit",
    "model": "KG-EA63",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-ea63-e61aa99e_39b9b1c0-0928-4f6c-a7d5-a1e25eff9b20.jpg?v=1795339982",
      "/images/catalog/oem-x1/x1-ea63-earth-auger.webp"
    ],
    "specs": {
      "Engine": "63cc 2-Stroke Air-Cooled Petrol (3.0 HP)",
      "Shaft": "20mm Universal Pin-Lock Output Shaft",
      "Compatible Bits": "4\", 6\", 8\", 10\" & 12\" Spiral Bits",
      "Safety": "Centrifugal Clutch Disengages at Idle"
    },
    "features": [
      "Verified KRISHIGEARS KG-EA63 specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 63cc 2-Stroke Air-Cooled Petrol (3.0 HP)",
      "Shaft: 20mm Universal Pin-Lock Output Shaft",
      "Compatible Bits: 4\", 6\", 8\", 10\" & 12\" Spiral Bits",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/ec74beb778504b7fb45dbf72cc2852a2/ec74beb778504b7fb45dbf72cc2852a2.SD-480p-1.0Mbps-105527510.mp4",
    "hsn": "8432",
    "gst": 5,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-ea63-e61aa99e"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-cs72-chainsaw",
    "category": "farm-machinery",
    "name": "KrishiGears KG-CS72 72cc 24\" Commercial Grade Chainsaw",
    "model": "KG-CS72",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-7200-208d7675_675f1f5c-989d-47b4-9e82-903c8dbe25af.jpg?v=1795339973"
    ],
    "specs": {
      "Engine": "72cc 2-Stroke Air-Cooled Petrol (4.5 HP)",
      "Guide Bar": "24-Inch Hardened Sprocket-Nose Bar",
      "Oiling": "Automatic Adjustable Worm-Gear Bar Oiler",
      "Safety": "Dual-Action Quick-Stop Chain Brake"
    },
    "features": [
      "Verified KRISHIGEARS KG-CS72 specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 72cc 2-Stroke Air-Cooled Petrol (4.5 HP)",
      "Guide Bar: 24-Inch Hardened Sprocket-Nose Bar",
      "Oiling: Automatic Adjustable Worm-Gear Bar Oiler",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/cda2dd7b297840bfa79eeb375773de84/cda2dd7b297840bfa79eeb375773de84.SD-480p-0.9Mbps-103908048.mp4",
    "hsn": "8432",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-7200-208d7675"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-wp30-water-pump",
    "category": "farm-machinery",
    "name": "KrishiGears KG-WP30 7.5 HP 3-Inch Agricultural Water Pump",
    "model": "KG-WP30",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-wp30-a016bdbf_f2d9685e-8411-43b3-b1cc-835f41a71221.jpg?v=1795339967",
      "/images/catalog/oem-x1/x1-wp30-water-pump.webp"
    ],
    "specs": {
      "Engine": "212cc 4-Stroke Petrol (7.5 HP) | Aluminum Volute",
      "Port Size": "3-Inch Suction & Outlet with Couplers",
      "Head / Lift": "7m Suction Lift | 22-28m Delivery Head",
      "Discharge": "30,000-60,000 LPH High-Flow Output"
    },
    "features": [
      "Verified KRISHIGEARS KG-WP30 specification build with GST Tax Invoice (HSN 8413)",
      "Engine: 212cc 4-Stroke Petrol (7.5 HP) | Aluminum Volute",
      "Port Size: 3-Inch Suction & Outlet with Couplers",
      "Head / Lift: 7m Suction Lift | 22-28m Delivery Head",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/0ed746a3959944cebe2691048834d68f/0ed746a3959944cebe2691048834d68f.SD-480p-1.2Mbps-105527555.mp4",
    "hsn": "8413",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-wp30-a016bdbf"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-gx50-brush-cutter",
    "category": "brush-cutters",
    "name": "KrishiGears KG-GX50 2.0 HP 47.9cc 4-Stroke Brush Cutter",
    "model": "KG-GX50",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-gx50lt-1e1c9186_b53203a9-048f-467e-ae08-cf293383172a.jpg?v=1795339956"
    ],
    "specs": {
      "Engine": "47.9cc 4-Stroke Pure Petrol (No Oil Mixing)",
      "Shaft": "28mm Heavy-Duty 9-Spline Straight Shaft",
      "Includes": "80T Paddy Blade, 3T Blade, Nylon Head",
      "Carry": "Ergonomic Padded Backpack Frame + Guard"
    },
    "features": [
      "Verified KRISHIGEARS KG-GX50 specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 47.9cc 4-Stroke Pure Petrol (No Oil Mixing)",
      "Shaft: 28mm Heavy-Duty 9-Spline Straight Shaft",
      "Includes: 80T Paddy Blade, 3T Blade, Nylon Head",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/cb2dda7019cf42a1b55f3da841241958/cb2dda7019cf42a1b55f3da841241958.SD-480p-1.0Mbps-105527590.mp4",
    "hsn": "8432",
    "gst": 5,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-gx50lt-1e1c9186"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-ps35n-knapsack-sprayer",
    "category": "farm-machinery",
    "name": "KrishiGears KG-PS35N 4-Stroke Knapsack Power Sprayer with Brass Pump",
    "model": "KG-PS35N",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-ps35n-254ca05b_894f0444-7593-4c50-b233-e34b6ce0a747.jpg?v=1795339943",
      "/images/catalog/oem-x1/x1-ps35n-portable-sprayer.webp"
    ],
    "specs": {
      "Engine": "35.8cc 4-Stroke Petrol (1.5 HP) | 10W-30 Sump",
      "Tank": "25 Litres High-Density Chemical Tank",
      "Pump": "Heavy Brass Pump (20-30 kg/cm² Pressure)",
      "Includes": "Dual Lance + 3-Nozzle Mist Gun"
    },
    "features": [
      "Verified KRISHIGEARS KG-PS35N specification build with GST Tax Invoice (HSN 8424)",
      "Engine: 35.8cc 4-Stroke Petrol (1.5 HP) | 10W-30 Sump",
      "Tank: 25 Litres High-Density Chemical Tank",
      "Pump: Heavy Brass Pump (20-30 kg/cm² Pressure)",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/3cddc9ec85ec414597e86d81f9859a98/3cddc9ec85ec414597e86d81f9859a98.SD-480p-1.0Mbps-105527633.mp4",
    "hsn": "8424",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-ps35n-254ca05b"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-cc06-chaff-cutter",
    "category": "farm-machinery",
    "name": "KrishiGears KG-CC06 2 HP Electric Agricultural Chaff Cutter",
    "model": "KG-CC06",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-mitsuyama-my-cc-0-6-a62fc5b6_8b81b1ec-e422-4988-8b62-39c82601b923.jpg?v=1795339931",
      "https://reallyagritech.com/wp-content/uploads/2026/05/04-scaled.jpg",
      "https://reallyagritech.com/wp-content/uploads/2026/05/01-1-scaled.jpg",
      "https://reallyagritech.com/wp-content/uploads/2026/05/03-1-scaled.jpg"
    ],
    "specs": {
      "Motor": "2 HP Copper-Winding Single-Phase Electric",
      "Output": "600 to 1,000 kg/hr Green & Dry Fodder",
      "Blades": "4 High-Carbon Tempered Alloy Steel Blades",
      "Safety": "Hinged Steel Wheel Cover + Gearbox Control"
    },
    "features": [
      "Verified KRISHIGEARS KG-CC06 specification build with GST Tax Invoice (HSN 8437)",
      "Motor: 2 HP Copper-Winding Single-Phase Electric",
      "Output: 600 to 1,000 kg/hr Green & Dry Fodder",
      "Blades: 4 High-Carbon Tempered Alloy Steel Blades",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/3c3db7c4c4d74f8f982d0afefbaef5bd/3c3db7c4c4d74f8f982d0afefbaef5bd.SD-480p-1.0Mbps-105527654.mp4",
    "hsn": "8437",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-mitsuyama-my-cc-0-6-a62fc5b6"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-888k-power-weeder",
    "category": "power-weeders",
    "name": "KrishiGears KG-888K 7.5 HP Multi-Crop Petrol Power Weeder",
    "model": "KG-888K",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-dw-888k-power-weeder_48a26e62-c77b-4340-8115-d177a65e310e.jpg?v=1795339914"
    ],
    "specs": {
      "Engine": "212cc 4-Stroke Air-Cooled OHV Petrol",
      "Power": "7.5 HP @ 3600 RPM | Direct Gear Drive",
      "Cultivation": "24-42 in Width | 4-8 in Depth",
      "Spec 4": "Recoil Start | TCI Ignition | GST Tax Invoice"
    },
    "features": [
      "Verified KRISHIGEARS KG-888K specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 212cc 4-Stroke Air-Cooled OHV Petrol",
      "Power: 7.5 HP @ 3600 RPM | Direct Gear Drive",
      "Cultivation: 24-42 in Width | 4-8 in Depth",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/ca75835c192d41b898af5a87a89eab66/ca75835c192d41b898af5a87a89eab66.SD-480p-1.0Mbps-105527783.mp4",
    "hsn": "8432",
    "gst": 5,
    "farmingtoolsHandle": "kg-stg-dw-888k-power-weeder"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-dw52-sidepack-cutter",
    "category": "brush-cutters",
    "name": "KrishiGears KG-DW52 2.2 HP 52cc Sidepack Brush Cutter",
    "model": "KG-DW52",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-dw-sp-brush-cutter_e8b67bc4-c550-468d-979d-f1ae6e54a24d.jpg?v=1795339954"
    ],
    "specs": {
      "Engine": "52cc 2-Stroke Petrol (2.2 HP) | 25:1 Mix",
      "Carry": "Balanced Sidepack + Double Shoulder Harness",
      "Shaft": "28mm Heavy-Duty 9-Spline Straight Shaft",
      "Includes": "80T Blade, 3T Blade, Nylon Head, Guard"
    },
    "features": [
      "Verified KRISHIGEARS KG-DW52 specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 52cc 2-Stroke Petrol (2.2 HP) | 25:1 Mix",
      "Carry: Balanced Sidepack + Double Shoulder Harness",
      "Shaft: 28mm Heavy-Duty 9-Spline Straight Shaft",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/1f2954784ce84bfc9dc9bcd0393e42cc/1f2954784ce84bfc9dc9bcd0393e42cc.SD-480p-1.0Mbps-105528651.mp4",
    "hsn": "8432",
    "gst": 5,
    "farmingtoolsHandle": "kg-stg-dw-sp-brush-cutter"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-4g120-crop-reaper",
    "category": "crop-reapers",
    "name": "KrishiGears KG-4G120 7.5 HP Heavy-Duty Front-Mount Crop Reaper",
    "model": "KG-4G120",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-riga-4g120-power-reaper_5a86f629-cb3e-47aa-93cb-58e069fb3bf1.jpg?v=1795340010"
    ],
    "specs": {
      "Engine": "7.5 HP 212cc 4-Stroke OHV Petrol",
      "Cutting Width": "120 cm (4 Feet) Front Sickle Bar",
      "Speed": "1.0-1.5 Acres/Hr | Cut Height: 30-50 mm",
      "Spec 4": "Independent Cutter/Wheel Clutch | Lug Tyres"
    },
    "features": [
      "Verified KRISHIGEARS KG-4G120 specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 7.5 HP 212cc 4-Stroke OHV Petrol",
      "Cutting Width: 120 cm (4 Feet) Front Sickle Bar",
      "Speed: 1.0-1.5 Acres/Hr | Cut Height: 30-50 mm",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/c37cc5a96e8e4f4fb53cec24d51d7aad/c37cc5a96e8e4f4fb53cec24d51d7aad.SD-480p-1.2Mbps-105527818.mp4",
    "hsn": "8432",
    "gst": 5,
    "farmingtoolsHandle": "kg-stg-riga-4g120-power-reaper"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-bc68-brush-cutter",
    "category": "brush-cutters",
    "name": "KrishiGears KG-BC68 2.8 HP 68cc High-Torque Brush Cutter",
    "model": "KG-BC68",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-mecstroke-sm-68hp-18fab2c0_636935f9-854e-4b90-a9b0-4a4b2c09eaf8.jpg?v=1795339959"
    ],
    "specs": {
      "Engine": "68cc 2-Stroke Petrol (2.8 HP) | 25:1 Mix",
      "Carry": "Ergonomic Padded Backpack Frame",
      "Shaft": "28mm Heavy-Duty 9-Spline Straight Shaft",
      "Includes": "80T Carbide Blade, 3T Blade, Nylon Head"
    },
    "features": [
      "Verified KRISHIGEARS KG-BC68 specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 68cc 2-Stroke Petrol (2.8 HP) | 25:1 Mix",
      "Carry: Ergonomic Padded Backpack Frame",
      "Shaft: 28mm Heavy-Duty 9-Spline Straight Shaft",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/ac6c32990d674b8789bd4990c4edf230/ac6c32990d674b8789bd4990c4edf230.SD-480p-1.0Mbps-105527909.mp4",
    "hsn": "8432",
    "gst": 5,
    "farmingtoolsHandle": "kg-stg-mecstroke-sm-68hp-18fab2c0"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-bit150-auger-bit",
    "category": "earth-augers",
    "name": "KrishiGears 150mm (6\") Heavy-Duty Double Spiral Earth Auger Drill Bit",
    "model": "150MM BIT",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-mecstroke-sm-bit150-5fa1b608_843503aa-ee58-4ca7-8da0-91619ce0f84e.jpg?v=1795339983"
    ],
    "specs": {
      "Diameter": "150 mm (6 Inches) | Length: ~800 mm",
      "Flighting": "Dual Spiral High-Carbon Steel Blade",
      "Tip": "Replaceable Carbide Pilot Point",
      "Mount": "Universal 20mm Bore with Cross Locking Pin"
    },
    "features": [
      "Verified KRISHIGEARS 150MM BIT specification build with GST Tax Invoice (HSN 8432)",
      "Diameter: 150 mm (6 Inches) | Length: ~800 mm",
      "Flighting: Dual Spiral High-Carbon Steel Blade",
      "Tip: Replaceable Carbide Pilot Point",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/97f3c1aaf9a245e687bb01e47995ab9d/97f3c1aaf9a245e687bb01e47995ab9d.SD-480p-1.0Mbps-105527951.mp4",
    "hsn": "8432",
    "gst": 5,
    "farmingtoolsHandle": "kg-stg-mecstroke-sm-bit150-5fa1b608"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-hose-100m-5layer",
    "category": "farm-machinery",
    "name": "KrishiGears 8.5mm 5-Layer High-Pressure Agricultural Spray Hose (100m)",
    "model": "100M HOSE",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-mecstroke-sm125nr-c956bd6f.jpg?v=1795273050"
    ],
    "specs": {
      "Length": "100 Meters | Inner Diameter: 8.5 mm",
      "Build": "5-Layer PVC + Double Polyester Braiding",
      "Pressure": "45 Bar Working | 120+ Bar Burst Rated",
      "Fittings": "Factory-Crimped Heavy Brass Couplers"
    },
    "features": [
      "Verified KRISHIGEARS 100M HOSE specification build with GST Tax Invoice (HSN 8424)",
      "Length: 100 Meters | Inner Diameter: 8.5 mm",
      "Build: 5-Layer PVC + Double Polyester Braiding",
      "Pressure: 45 Bar Working | 120+ Bar Burst Rated",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/59f9995715b64155b67b38e71d52dd42/59f9995715b64155b67b38e71d52dd42.SD-480p-1.0Mbps-105527982.mp4",
    "hsn": "8424",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-mecstroke-sm125nr-c956bd6f"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-hose-50m-5layer",
    "category": "farm-machinery",
    "name": "KrishiGears 8.5mm 5-Layer High-Pressure Agricultural Spray Hose (50m)",
    "model": "50M HOSE",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-mecstroke-sm126nr-0d068899.jpg?v=1795273041"
    ],
    "specs": {
      "Length": "50 Meters | Inner Diameter: 8.5 mm",
      "Build": "5-Layer PVC + Double Polyester Braiding",
      "Pressure": "45 Bar Working | 120+ Bar Burst Rated",
      "Fittings": "Factory-Crimped Heavy Brass Couplers"
    },
    "features": [
      "Verified KRISHIGEARS 50M HOSE specification build with GST Tax Invoice (HSN 8424)",
      "Length: 50 Meters | Inner Diameter: 8.5 mm",
      "Build: 5-Layer PVC + Double Polyester Braiding",
      "Pressure: 45 Bar Working | 120+ Bar Burst Rated",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/266e659744f9446c9ff3e5a9a1e920b5/266e659744f9446c9ff3e5a9a1e920b5.SD-480p-1.0Mbps-105528043.mp4",
    "hsn": "8424",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-mecstroke-sm126nr-0d068899"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-trimmer-line-50m",
    "category": "brush-cutters",
    "name": "KrishiGears Commercial Square Nylon Trimmer Line (3.0mm x 50m)",
    "model": "TRIMMER LINE",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-mecstroke-ms-tl-square-4f26efe0_c14e189e-9928-4e79-aa04-4a38db9ee1c8.jpg?v=1795340017"
    ],
    "specs": {
      "Gauge": "3.0 mm Square Sharp-Edge Co-Polymer",
      "Length": "50 Meters Continuous Commercial Coil",
      "Compatibility": "All Universal Tap-N-Go & 4-Line Heads",
      "Spec 4": "Built for Tough Bund Grass & Orchard Borders"
    },
    "features": [
      "Verified KRISHIGEARS TRIMMER LINE specification build with GST Tax Invoice (HSN 8432)",
      "Gauge: 3.0 mm Square Sharp-Edge Co-Polymer",
      "Length: 50 Meters Continuous Commercial Coil",
      "Compatibility: All Universal Tap-N-Go & 4-Line Heads",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/1b282adde70c47a4bd544919934060cd/1b282adde70c47a4bd544919934060cd.SD-480p-1.0Mbps-105528065.mp4",
    "hsn": "8432",
    "gst": 5,
    "farmingtoolsHandle": "kg-stg-mecstroke-ms-tl-square-4f26efe0"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-wp52-water-pump",
    "category": "farm-machinery",
    "name": "KrishiGears KG-WP52 2.2 HP 2-Stroke 2-Inch Water Pump",
    "model": "KG-WP52",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-mecstroke-mswp52-27bff501_67cfd7fd-3d52-4bfb-b69b-321a690867cd.jpg?v=1795339967"
    ],
    "specs": {
      "Engine": "52cc 2-Stroke Air-Cooled Petrol (2.2 HP)",
      "Port": "2-Inch Threaded Flange + Couplers & Clamp",
      "Lift / Head": "7m Suction | 22-28m Delivery Head",
      "Output": "8,000-22,000 LPH | Aluminum Volute"
    },
    "features": [
      "Verified KRISHIGEARS KG-WP52 specification build with GST Tax Invoice (HSN 8413)",
      "Engine: 52cc 2-Stroke Air-Cooled Petrol (2.2 HP)",
      "Port: 2-Inch Threaded Flange + Couplers & Clamp",
      "Lift / Head: 7m Suction | 22-28m Delivery Head",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/44ec215dd1834d6a89fb8dec268696bd/44ec215dd1834d6a89fb8dec268696bd.SD-480p-1.0Mbps-105528117.mp4",
    "hsn": "8413",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-mecstroke-mswp52-27bff501"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-wp35-water-pump",
    "category": "farm-machinery",
    "name": "KrishiGears KG-WP35 1.5 HP 4-Stroke 1.5-Inch Water Pump",
    "model": "KG-WP35",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-mecstroke-mswp35-8170ff2d_0beeae9f-cf88-4368-845a-dfd257cc9085.jpg?v=1795339961"
    ],
    "specs": {
      "Engine": "35.8cc 4-Stroke Air-Cooled Petrol (1.5 HP)",
      "Port": "1.5-Inch Threaded Flange + Couplers & Clamp",
      "Lift / Head": "7m Suction | 22-28m Delivery Head",
      "Output": "8,000-22,000 LPH | Aluminum Volute"
    },
    "features": [
      "Verified KRISHIGEARS KG-WP35 specification build with GST Tax Invoice (HSN 8413)",
      "Engine: 35.8cc 4-Stroke Air-Cooled Petrol (1.5 HP)",
      "Port: 1.5-Inch Threaded Flange + Couplers & Clamp",
      "Lift / Head: 7m Suction | 22-28m Delivery Head",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/136c01f2b9754df58574606831080689/136c01f2b9754df58574606831080689.SD-480p-1.0Mbps-105528187.mp4",
    "hsn": "8413",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-mecstroke-mswp35-8170ff2d"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-eb260-leaf-blower",
    "category": "farm-machinery",
    "name": "KrishiGears KG-EB260 25.4cc Handheld Leaf Blower",
    "model": "KG-EB260",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-mecstroke-eb-260-ebdbc680_da5477fe-3edd-493f-9660-ae946f97ed15.jpg?v=1795340017",
      "https://strokemachines.in/wp-content/uploads/2023/12/BLOWER-1-1.png",
      "https://strokemachines.in/wp-content/uploads/2023/12/BLOWER-1-2.png",
      "https://strokemachines.in/wp-content/uploads/2023/12/BLOWER-2.png"
    ],
    "specs": {
      "Engine": "25.4cc 2-Stroke Petrol (1.0 HP) | 25:1 Mix",
      "Airflow": "Up to 650 m3/hr High-Speed Jet Nozzle",
      "Design": "Balanced One-Hand Compact Blower",
      "Weight": "4.6 kg Ultra-Light Handheld Build"
    },
    "features": [
      "Verified KRISHIGEARS KG-EB260 specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 25.4cc 2-Stroke Petrol (1.0 HP) | 25:1 Mix",
      "Airflow: Up to 650 m3/hr High-Speed Jet Nozzle",
      "Design: Balanced One-Hand Compact Blower",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/cb7f591d2b314f5b9ba31e294544c891/cb7f591d2b314f5b9ba31e294544c891.SD-480p-1.2Mbps-105528222.mp4",
    "hsn": "8432",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-mecstroke-eb-260-ebdbc680"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-eb9900-backpack-blower",
    "category": "farm-machinery",
    "name": "KrishiGears KG-EB9900 75.6cc 4.2 HP Backpack Leaf Blower",
    "model": "KG-EB9900",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-mecstroke-eb-9900-b2365bca_675b56ef-d2a1-4d65-acab-18c94b19878c.jpg?v=1795340015",
      "https://strokemachines.in/wp-content/uploads/2023/12/RedMax-EBZ8500_9-1.jpg",
      "https://strokemachines.in/wp-content/uploads/2023/12/8500.png",
      "https://strokemachines.in/wp-content/uploads/2023/12/RedMax-EBZ8500_9-1-1.jpg"
    ],
    "specs": {
      "Engine": "75.6cc 2-Stroke Petrol (4.2 HP) | 25:1 Mix",
      "Airflow": "Up to 1800 m3/hr High-Velocity Nozzle",
      "Harness": "Cushioned Commercial Backpack Frame",
      "Weight": "10.8 kg | Orchard & Road Clearing"
    },
    "features": [
      "Verified KRISHIGEARS KG-EB9900 specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 75.6cc 2-Stroke Petrol (4.2 HP) | 25:1 Mix",
      "Airflow: Up to 1800 m3/hr High-Velocity Nozzle",
      "Harness: Cushioned Commercial Backpack Frame",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/96d1a70ef0f1440f9e6f90cf1f48e8a0/96d1a70ef0f1440f9e6f90cf1f48e8a0.SD-480p-1.2Mbps-105528265.mp4",
    "hsn": "8432",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-mecstroke-eb-9900-b2365bca"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-lm196-lawn-mower",
    "category": "lawn-mowers",
    "name": "KrishiGears KG-LM196 196cc 20\" Rotary Lawn Mower",
    "model": "KG-LM196",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-mecstroke-sm196lm-4581c71d_473c31a2-190e-4ce6-b1d5-7f5e74c0b839.jpg?v=1795339989"
    ],
    "specs": {
      "Engine": "196cc 4-Stroke OHV Petrol (5.5 HP)",
      "Deck": "20-21 in Steel | Height: 25-75 mm Lever",
      "Modes": "4-in-1 (60L Bag, Side, Mulch, Rear Eject)",
      "Safety": "Dead-Man Operator Presence Bail"
    },
    "features": [
      "Verified KRISHIGEARS KG-LM196 specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 196cc 4-Stroke OHV Petrol (5.5 HP)",
      "Deck: 20-21 in Steel | Height: 25-75 mm Lever",
      "Modes: 4-in-1 (60L Bag, Side, Mulch, Rear Eject)",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/1f29c95e64984930b09ecc5e9d5892c4/1f29c95e64984930b09ecc5e9d5892c4.SD-480p-0.9Mbps-103908746.mp4",
    "hsn": "8432",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-mecstroke-sm196lm-4581c71d"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-7000p-power-weeder",
    "category": "power-weeders",
    "name": "KrishiGears KG-7000P 7.5 HP Petrol Multi-Speed Power Weeder",
    "model": "KG-7000P",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-mecstroke-ms-7000-b98de1e6_157bff0a-a293-4fb7-be89-9bb5730fe338.jpg?v=1795339914"
    ],
    "specs": {
      "Engine": "212cc 4-Stroke OHV Petrol (7.5 HP @ 3600 RPM)",
      "Transmission": "Direct Gear Drive (2F + 1R + N)",
      "Cultivation": "24-42 in Width | 4-8 in Depth",
      "Spec 4": "Zero Belts | Recoil Start | GST Tax Invoice"
    },
    "features": [
      "Verified KRISHIGEARS KG-7000P specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 212cc 4-Stroke OHV Petrol (7.5 HP @ 3600 RPM)",
      "Transmission: Direct Gear Drive (2F + 1R + N)",
      "Cultivation: 24-42 in Width | 4-8 in Depth",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/f52002da9332400abf0f0bbca06773f9/f52002da9332400abf0f0bbca06773f9.SD-480p-1.0Mbps-105528689.mp4",
    "hsn": "8432",
    "gst": 5,
    "farmingtoolsHandle": "kg-stg-mecstroke-ms-7000-b98de1e6"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-sp196-self-mower",
    "category": "lawn-mowers",
    "name": "KrishiGears KG-SP196 196cc 20\" Self-Propelled Lawn Mower",
    "model": "KG-SP196",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-mecstroke-sm196sp-bc833399_7e2470ed-3939-4c76-9faa-3cbde94f31ef.jpg?v=1795339988"
    ],
    "specs": {
      "Engine": "196cc 4-Stroke OHV Petrol (5.5 HP)",
      "Drive": "Self-Propelled Rear-Wheel Drive",
      "Deck": "20-21 in Steel | 60L Rear Grass Bag",
      "Modes": "4-in-1 Mulch, Bag, Side & Rear Eject"
    },
    "features": [
      "Verified KRISHIGEARS KG-SP196 specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 196cc 4-Stroke OHV Petrol (5.5 HP)",
      "Drive: Self-Propelled Rear-Wheel Drive",
      "Deck: 20-21 in Steel | 60L Rear Grass Bag",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/82753b38d3524a61a8d058bf09e3e5a2/82753b38d3524a61a8d058bf09e3e5a2.SD-480p-0.9Mbps-103908792.mp4",
    "hsn": "8432",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-mecstroke-sm196sp-bc833399"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-ht23-hedge-trimmer",
    "category": "lawn-mowers",
    "name": "KrishiGears KG-HT23 23cc Double-Sided Hedge Trimmer",
    "model": "KG-HT23",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-mecstroke-sm-ht23-d53be687_4f765fad-4a74-4f9e-afc0-1e3f93bc97c4.jpg?v=1795340012"
    ],
    "specs": {
      "Engine": "22.5-23cc 2-Stroke Petrol (1.0 HP)",
      "Blade": "600 mm (24\") Double-Sided Steel Cutter",
      "Handle": "180-Degree Multi-Angle Swivel Grip",
      "Fuel": "25:1 Petrol + 2T Oil Premix"
    },
    "features": [
      "Verified KRISHIGEARS KG-HT23 specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 22.5-23cc 2-Stroke Petrol (1.0 HP)",
      "Blade: 600 mm (24\") Double-Sided Steel Cutter",
      "Handle: 180-Degree Multi-Angle Swivel Grip",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/86746345452c46768bc10dc88c8a7ece/86746345452c46768bc10dc88c8a7ece.SD-480p-1.0Mbps-105528323.mp4",
    "hsn": "8432",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-mecstroke-sm-ht23-d53be687"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-9000r-recoil-diesel",
    "category": "power-weeders",
    "name": "KrishiGears KG-9000R 9 HP Diesel Power Weeder (Recoil Start)",
    "model": "KG-9000R",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-mecstroke-ms-9000-c8496988_838c35af-3711-46e5-831e-4d555595d07f.jpg?v=1795339909"
    ],
    "specs": {
      "Engine": "406cc 4-Stroke Direct-Injection Diesel",
      "Power": "9 HP | Heavy-Duty Recoil + Decompressor",
      "Gearbox": "Cast-Iron All-Gear (2F + 1R + PTO)",
      "Tilling": "600-1050 mm Width | 32 Blade Set"
    },
    "features": [
      "Verified KRISHIGEARS KG-9000R specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 406cc 4-Stroke Direct-Injection Diesel",
      "Power: 9 HP | Heavy-Duty Recoil + Decompressor",
      "Gearbox: Cast-Iron All-Gear (2F + 1R + PTO)",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/97cbbf57ed8742cba3f1f0c5f35493e1/97cbbf57ed8742cba3f1f0c5f35493e1.SD-480p-1.0Mbps-105528515.mp4",
    "hsn": "8432",
    "gst": 5,
    "farmingtoolsHandle": "kg-stg-mecstroke-ms-9000-c8496988"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-sa02-spice-grinder",
    "category": "farm-machinery",
    "name": "KrishiGears KG-SA02 3 HP Stainless Steel Spice & Grain Grinder",
    "model": "KG-SA02",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-sun-sa-02a-61a40b99_33386325-8087-4764-b8f9-e41dfcbe0e01.jpg?v=1795340004"
    ],
    "specs": {
      "Motor": "3.0 HP Copper Motor (220V Single-Phase)",
      "Throughput": "30-80 kg/hr Fine Flour & Spices",
      "Chamber": "Food-Grade SS-304 + Heavy Sieve Set",
      "Spec 4": "Commercial GST Invoice | Pan-India Spares"
    },
    "features": [
      "Verified KRISHIGEARS KG-SA02 specification build with GST Tax Invoice (HSN 8437)",
      "Motor: 3.0 HP Copper Motor (220V Single-Phase)",
      "Throughput: 30-80 kg/hr Fine Flour & Spices",
      "Chamber: Food-Grade SS-304 + Heavy Sieve Set",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/afa3d77123bb4ebda6c2407595dc1d60/afa3d77123bb4ebda6c2407595dc1d60.SD-480p-1.0Mbps-105528543.mp4",
    "hsn": "8437",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-sun-sa-02a-61a40b99"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-msfm-flour-mill",
    "category": "farm-machinery",
    "name": "KrishiGears KG-MSFM 3 HP Commercial Flour Mill & Grain Grinder",
    "model": "KG-MSFM",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-sun-sa-msfm-ba375ffb_8f4d1724-7546-47ae-af05-b049dec87380.jpg?v=1795340001"
    ],
    "specs": {
      "Motor": "3.0 HP Copper Motor (220V Single-Phase)",
      "Throughput": "30-80 kg/hr Fine Flour & Spices",
      "Chamber": "Food-Grade SS-304 + Heavy Sieve Mesh",
      "Spec 4": "Commercial GST Invoice | Pan-India Spares"
    },
    "features": [
      "Verified KRISHIGEARS KG-MSFM specification build with GST Tax Invoice (HSN 8437)",
      "Motor: 3.0 HP Copper Motor (220V Single-Phase)",
      "Throughput: 30-80 kg/hr Fine Flour & Spices",
      "Chamber: Food-Grade SS-304 + Heavy Sieve Mesh",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/65d280f046a34f9ca106ca4fd28b6321/65d280f046a34f9ca106ca4fd28b6321.SD-480p-1.0Mbps-105528756.mp4",
    "hsn": "8437",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-sun-sa-msfm-ba375ffb"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-ctnm15-rice-mill",
    "category": "farm-machinery",
    "name": "KrishiGears KG-CTNM15 15-Ton/Day Complete Industrial Rice Mill",
    "model": "KG-CTNM15",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-sun-ctnm-15d-57b10afe_e2adbf29-8933-46ec-99ca-047b96611de0.jpg?v=1795340000"
    ],
    "specs": {
      "Motor": "25 HP Copper Industrial Motor (3-Phase)",
      "Capacity": "1000-1200 kg/hr Paddy Processing",
      "Build": "Hardened Emery/Steel Screen + Dual Blower",
      "Spec 4": "Commercial GST Invoice | Pan-India Spares"
    },
    "features": [
      "Verified KRISHIGEARS KG-CTNM15 specification build with GST Tax Invoice (HSN 8437)",
      "Motor: 25 HP Copper Industrial Motor (3-Phase)",
      "Capacity: 1000-1200 kg/hr Paddy Processing",
      "Build: Hardened Emery/Steel Screen + Dual Blower",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/09cdb51477524a09aa1aea2e418f32bd/09cdb51477524a09aa1aea2e418f32bd.SD-480p-1.0Mbps-105528877.mp4",
    "hsn": "8437",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-sun-ctnm-15d-57b10afe"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-6ln5000-rice-plant",
    "category": "farm-machinery",
    "name": "KrishiGears KG-6LN5000 500kg/hr Automatic Rice Processing Plant",
    "model": "KG-6LN5000",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-sun-sa-6ln5000-42b61188_a4c9ece8-ef75-403a-abe3-b63137acd020.jpg?v=1795339999"
    ],
    "specs": {
      "Motor": "7.5 HP Copper Industrial Motor (3-Phase)",
      "Capacity": "180-500 kg/hr Paddy Rice Milling",
      "Build": "Emery/Iron Hulling Screen + Dual Blower",
      "Spec 4": "Commercial GST Invoice | Pan-India Spares"
    },
    "features": [
      "Verified KRISHIGEARS KG-6LN5000 specification build with GST Tax Invoice (HSN 8432)",
      "Motor: 7.5 HP Copper Industrial Motor (3-Phase)",
      "Capacity: 180-500 kg/hr Paddy Rice Milling",
      "Build: Emery/Iron Hulling Screen + Dual Blower",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/0e932c6b32e04a4f897e209cbc2a51ba/0e932c6b32e04a4f897e209cbc2a51ba.SD-480p-1.0Mbps-105528923.mp4",
    "hsn": "8432",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-sun-sa-6ln5000-42b61188"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-jnf20-ss-polisher",
    "category": "farm-machinery",
    "name": "KrishiGears KG-JNF20-SS Stainless Steel Commercial Rice Polisher",
    "model": "KG-JNF20-SS",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-sun-jnf-20-40-ss-d0011fcc_cbffd420-7156-4b81-aaa2-97c7f34614b2.jpg?v=1795339995"
    ],
    "specs": {
      "Motor": "5.0 HP Copper Motor (220V Single-Phase)",
      "Capacity": "180-500 kg/hr Paddy Rice Milling",
      "Build": "Hardened Emery/Steel Screen + Dual Blower",
      "Spec 4": "Commercial GST Invoice | Pan-India Spares"
    },
    "features": [
      "Verified KRISHIGEARS KG-JNF20-SS specification build with GST Tax Invoice (HSN 8432)",
      "Motor: 5.0 HP Copper Motor (220V Single-Phase)",
      "Capacity: 180-500 kg/hr Paddy Rice Milling",
      "Build: Hardened Emery/Steel Screen + Dual Blower",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/57c1eeb3828442ee81f1e6a9f6f6980f/57c1eeb3828442ee81f1e6a9f6f6980f.SD-480p-1.0Mbps-105528980.mp4",
    "hsn": "8432",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-sun-jnf-20-40-ss-d0011fcc"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-jnf20-rice-dehusker",
    "category": "farm-machinery",
    "name": "KrishiGears KG-JNF20 5 HP Commercial Rice Dehusker & Polisher",
    "model": "KG-JNF20",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-sun-jnf-20-40-be80b76c_937f679e-0a51-40a8-886e-b06547c23075.jpg?v=1795339994"
    ],
    "specs": {
      "Motor": "5.0 HP Copper Motor (220V Single-Phase)",
      "Capacity": "180-500 kg/hr Paddy Rice Milling",
      "Build": "Hardened Emery/Steel Screen + Dual Blower",
      "Spec 4": "Commercial GST Invoice | Pan-India Spares"
    },
    "features": [
      "Verified KRISHIGEARS KG-JNF20 specification build with GST Tax Invoice (HSN 8432)",
      "Motor: 5.0 HP Copper Motor (220V Single-Phase)",
      "Capacity: 180-500 kg/hr Paddy Rice Milling",
      "Build: Hardened Emery/Steel Screen + Dual Blower",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/8ca24951a1ce4b8eb9bb6126ab745698/8ca24951a1ce4b8eb9bb6126ab745698.SD-480p-1.0Mbps-105529060.mp4",
    "hsn": "8432",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-sun-jnf-20-40-be80b76c"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-6000d-diesel-weeder",
    "category": "power-weeders",
    "name": "KrishiGears KG-6000D 6 HP Direct-Injection Diesel Power Weeder",
    "model": "KG-6000D",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-sun-sa-6000d-fd52640a.jpg?v=1795272586"
    ],
    "specs": {
      "Engine": "296cc 4-Stroke Diesel (6 HP)",
      "Gearbox": "All-Gear Cast-Iron (2F + 1R + PTO)",
      "Tilling": "550-900 mm Width | 24 Blade Set",
      "Start": "Heavy-Duty Recoil + Decompressor"
    },
    "features": [
      "Verified KRISHIGEARS KG-6000D specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 296cc 4-Stroke Diesel (6 HP)",
      "Gearbox: All-Gear Cast-Iron (2F + 1R + PTO)",
      "Tilling: 550-900 mm Width | 24 Blade Set",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/cf155c7c34b74e8ebbfdce91fd8ee8dc/cf155c7c34b74e8ebbfdce91fd8ee8dc.SD-480p-1.0Mbps-105529132.mp4",
    "hsn": "8432",
    "gst": 5,
    "farmingtoolsHandle": "kg-stg-sun-sa-6000d-fd52640a"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-9000d-diesel-weeder",
    "category": "power-weeders",
    "name": "KrishiGears KG-9000D 9 HP Heavy-Duty Diesel Power Weeder (Electric Start)",
    "model": "KG-9000D",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-sun-sa-9000-3f143c41_093dd7eb-edf9-4965-976a-1b2d99c213dd.jpg?v=1795339908"
    ],
    "specs": {
      "Engine": "406cc 4-Stroke Diesel (9 HP)",
      "Start": "12V Electric Key Start + Recoil",
      "Gearbox": "All-Gear Cast-Iron (2F + 1R + PTO)",
      "Tilling": "600-1050 mm Width | 32 Blade Set"
    },
    "features": [
      "Verified KRISHIGEARS KG-9000D specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 406cc 4-Stroke Diesel (9 HP)",
      "Start: 12V Electric Key Start + Recoil",
      "Gearbox: All-Gear Cast-Iron (2F + 1R + PTO)",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/8dd97e9305ef49ab8be84f2d084914d5/8dd97e9305ef49ab8be84f2d084914d5.SD-480p-1.0Mbps-105529176.mp4",
    "hsn": "8432",
    "gst": 5,
    "farmingtoolsHandle": "kg-stg-sun-sa-9000-3f143c41"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-rm40-rice-mill",
    "category": "farm-machinery",
    "name": "KrishiGears KG-RM40 3 HP Combined Rice Mill with Electric Motor",
    "model": "KG-RM40",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-rm40-58ebbcf3_943536ae-ed65-4ef9-b161-d2ad35ebb9ce.jpg?v=1795339990",
      "/images/catalog/oem-x1/x1-rm40-rice-mill.webp"
    ],
    "specs": {
      "Motor": "3.0 HP Copper Motor (220V Single-Phase)",
      "Capacity": "180-500 kg/hr Paddy Rice Milling",
      "Build": "Hardened Emery/Steel Screen + Dual Blower",
      "Spec 4": "Commercial GST Invoice | Pan-India Spares"
    },
    "features": [
      "Verified KRISHIGEARS KG-RM40 specification build with GST Tax Invoice (HSN 8437)",
      "Motor: 3.0 HP Copper Motor (220V Single-Phase)",
      "Capacity: 180-500 kg/hr Paddy Rice Milling",
      "Build: Hardened Emery/Steel Screen + Dual Blower",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/4296ac26f63c4387a1e0e2ef46326be1/4296ac26f63c4387a1e0e2ef46326be1.SD-480p-1.0Mbps-105529242.mp4",
    "hsn": "8437",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-rm40-58ebbcf3"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-ks34-power-sprayer",
    "category": "farm-machinery",
    "name": "KrishiGears KG-KS34 2-Stroke Portable Power Sprayer",
    "model": "KG-KS34",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-ks34-0858cba2_c8c3740c-a5c1-48c2-a8b6-cfa0b936ccea.jpg?v=1795339944"
    ],
    "specs": {
      "Engine": "26cc 2-Stroke Petrol (1.2 HP) | 25:1 Mix",
      "Tank": "25 Litres High-Density Knapsack Tank",
      "Pump": "Brass Pressure Pump (20-30 kg/cm2)",
      "Includes": "Dual Lance + 3-Nozzle Gun"
    },
    "features": [
      "Verified KRISHIGEARS KG-KS34 specification build with GST Tax Invoice (HSN 8424)",
      "Engine: 26cc 2-Stroke Petrol (1.2 HP) | 25:1 Mix",
      "Tank: 25 Litres High-Density Knapsack Tank",
      "Pump: Brass Pressure Pump (20-30 kg/cm2)",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/bb3ce187a52547c1a9d7800e377fda66/bb3ce187a52547c1a9d7800e377fda66.SD-480p-1.0Mbps-105529358.mp4",
    "hsn": "8424",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-ks34-0858cba2"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-ks35-power-sprayer",
    "category": "farm-machinery",
    "name": "KrishiGears KG-KS35 4-Stroke Portable Power Sprayer",
    "model": "KG-KS35",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-ks35-e8c1ad5b_5bd3e1c9-762a-464f-81cf-32270a236148.jpg?v=1795339943"
    ],
    "specs": {
      "Engine": "35.8cc 4-Stroke Petrol (1.5 HP)",
      "Tank": "25 Litres High-Density Knapsack Tank",
      "Pump": "Brass Pressure Pump (20-30 kg/cm2)",
      "Fuel": "Pure Petrol + Separate 10W-30 Oil Sump"
    },
    "features": [
      "Verified KRISHIGEARS KG-KS35 specification build with GST Tax Invoice (HSN 8424)",
      "Engine: 35.8cc 4-Stroke Petrol (1.5 HP)",
      "Tank: 25 Litres High-Density Knapsack Tank",
      "Pump: Brass Pressure Pump (20-30 kg/cm2)",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/4b7f27e64ed746218414eaff06cb04fb/4b7f27e64ed746218414eaff06cb04fb.SD-480p-1.0Mbps-105529425.mp4",
    "hsn": "8424",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-ks35-e8c1ad5b"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-pw280-pressure-washer",
    "category": "farm-machinery",
    "name": "KrishiGears KG-PW280 2800W Heavy-Duty Industrial Pressure Washer",
    "model": "KG-PW280",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-pw-280-79df9fa6_de042c1a-e417-4c46-a9b1-c7b053653c22.jpg?v=1795339925"
    ],
    "specs": {
      "Motor": "2800W (3.8 HP) Pure Copper Induction",
      "Pressure": "180-220 Bar Max with Pressure Gauge",
      "Flow": "9-13 L/Min | Auto Total-Stop Trigger",
      "Suction": "Tap Connection + Bucket Self-Priming"
    },
    "features": [
      "Verified KRISHIGEARS KG-PW280 specification build with GST Tax Invoice (HSN 8424)",
      "Motor: 2800W (3.8 HP) Pure Copper Induction",
      "Pressure: 180-220 Bar Max with Pressure Gauge",
      "Flow: 9-13 L/Min | Auto Total-Stop Trigger",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/7e747456496d4df8a6c816edaab16636/7e747456496d4df8a6c816edaab16636.SD-480p-1.0Mbps-105529460.mp4",
    "hsn": "8424",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-pw-280-79df9fa6"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-pw180-pressure-washer",
    "category": "farm-machinery",
    "name": "KrishiGears KG-PW180 2200W Commercial Pressure Washer",
    "model": "KG-PW180",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-pw-180-ee69014e_7d6c0876-ff8c-49be-bb5b-ba90044b66fe.jpg?v=1795339926"
    ],
    "specs": {
      "Motor": "2200W (3.0 HP) Pure Copper Induction",
      "Pressure": "150-170 Bar Max with Pressure Gauge",
      "Flow": "9-13 L/Min | Auto Total-Stop Trigger",
      "Suction": "Tap Connection + Bucket Self-Priming"
    },
    "features": [
      "Verified KRISHIGEARS KG-PW180 specification build with GST Tax Invoice (HSN 8424)",
      "Motor: 2200W (3.0 HP) Pure Copper Induction",
      "Pressure: 150-170 Bar Max with Pressure Gauge",
      "Flow: 9-13 L/Min | Auto Total-Stop Trigger",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/6c53ab81a49e4538bf27dfbed9f541ef/6c53ab81a49e4538bf27dfbed9f541ef.SD-480p-1.0Mbps-105529516.mp4",
    "hsn": "8424",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-pw-180-ee69014e"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-pw160-pressure-washer",
    "category": "farm-machinery",
    "name": "KrishiGears KG-PW160 1600W Compact Pressure Washer",
    "model": "KG-PW160",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-pw-160-db50e61b_a2724162-266a-43e6-8dc2-f3b9b0ca2978.jpg?v=1795339931",
      "/images/catalog/oem-x1/x1-pw-160-pressure-washer.webp"
    ],
    "specs": {
      "Motor": "1600W (2.1 HP) Pure Copper Induction",
      "Pressure": "120-140 Bar Max with Pressure Gauge",
      "Flow": "9-13 L/Min | Auto Total-Stop Trigger",
      "Suction": "Tap Connection + Bucket Self-Priming"
    },
    "features": [
      "Verified KRISHIGEARS KG-PW160 specification build with GST Tax Invoice (HSN 8424)",
      "Motor: 1600W (2.1 HP) Pure Copper Induction",
      "Pressure: 120-140 Bar Max with Pressure Gauge",
      "Flow: 9-13 L/Min | Auto Total-Stop Trigger",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/c62aba0e8825402b977694bc79984dfc/c62aba0e8825402b977694bc79984dfc.SD-480p-1.0Mbps-105529564.mp4",
    "hsn": "8424",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-pw-160-db50e61b"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-cs65-chainsaw",
    "category": "farm-machinery",
    "name": "KrishiGears KG-CS65 65cc 22\" High-Torque Timber Chainsaw",
    "model": "KG-CS65",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-6500-63fe480d_a79c8547-5ae0-4b31-91c0-0010e5b7eb3e.jpg?v=1795339978"
    ],
    "specs": {
      "Engine": "65cc 2-Stroke Petrol (3.8 HP)",
      "Bar & Chain": "22-Inch Hardened Sprocket-Nose",
      "Oiler": "Automatic Adjustable Worm-Gear Oiler",
      "Safety": "Quick-Stop Front Hand Guard Brake"
    },
    "features": [
      "Verified KRISHIGEARS KG-CS65 specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 65cc 2-Stroke Petrol (3.8 HP)",
      "Bar & Chain: 22-Inch Hardened Sprocket-Nose",
      "Oiler: Automatic Adjustable Worm-Gear Oiler",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/c5b4f26e795b41ae8c878c9fd3cca978/c5b4f26e795b41ae8c878c9fd3cca978.SD-480p-0.9Mbps-103925010.mp4",
    "hsn": "8432",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-6500-63fe480d"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-cs6258-chainsaw",
    "category": "farm-machinery",
    "name": "KrishiGears KG-CS6258 58cc 22\" Professional Wood Chainsaw",
    "model": "KG-CS6258",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-6258-84d215c0_987124b9-4bdc-48fa-99e0-7ddda7f5db90.jpg?v=1795339977"
    ],
    "specs": {
      "Engine": "58cc 2-Stroke Petrol (3.4 HP)",
      "Bar & Chain": "22-Inch Hardened Sprocket-Nose",
      "Oiler": "Automatic Adjustable Worm-Gear Oiler",
      "Safety": "Quick-Stop Front Hand Guard Brake"
    },
    "features": [
      "Verified KRISHIGEARS KG-CS6258 specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 58cc 2-Stroke Petrol (3.4 HP)",
      "Bar & Chain: 22-Inch Hardened Sprocket-Nose",
      "Oiler: Automatic Adjustable Worm-Gear Oiler",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/d682d27ce4964f7f8af7ad954e255f29/d682d27ce4964f7f8af7ad954e255f29.SD-480p-0.9Mbps-103925053.mp4",
    "hsn": "8432",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-6258-84d215c0"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-cs62-chainsaw",
    "category": "farm-machinery",
    "name": "KrishiGears KG-CS62 58cc 22\" Heavy-Duty Petrol Chainsaw",
    "model": "KG-CS62",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-6200-3e3923a8_898a95c2-2cef-4ca8-b81f-329e67b68c65.jpg?v=1795339972"
    ],
    "specs": {
      "Engine": "58cc 2-Stroke Petrol (3.4 HP)",
      "Bar & Chain": "22-Inch Hardened Sprocket-Nose",
      "Oiler": "Automatic Adjustable Worm-Gear Oiler",
      "Safety": "Quick-Stop Front Hand Guard Brake"
    },
    "features": [
      "Verified KRISHIGEARS KG-CS62 specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 58cc 2-Stroke Petrol (3.4 HP)",
      "Bar & Chain: 22-Inch Hardened Sprocket-Nose",
      "Oiler: Automatic Adjustable Worm-Gear Oiler",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/a133463936824617a2951e346f06e5d7/a133463936824617a2951e346f06e5d7.SD-480p-0.9Mbps-103925111.mp4",
    "hsn": "8432",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-6200-3e3923a8"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-cs59-chainsaw",
    "category": "farm-machinery",
    "name": "KrishiGears KG-CS59 54.5cc 20\" Commercial Petrol Chainsaw",
    "model": "KG-CS59",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-5900-587b6f13_fb4d153b-b9b5-4e10-8012-001fe94fba38.jpg?v=1795339971"
    ],
    "specs": {
      "Engine": "54.5cc 2-Stroke Petrol (3.1 HP)",
      "Bar & Chain": "20-Inch Hardened Sprocket-Nose",
      "Oiler": "Automatic Adjustable Worm-Gear Oiler",
      "Safety": "Quick-Stop Front Hand Guard Brake"
    },
    "features": [
      "Verified KRISHIGEARS KG-CS59 specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 54.5cc 2-Stroke Petrol (3.1 HP)",
      "Bar & Chain: 20-Inch Hardened Sprocket-Nose",
      "Oiler: Automatic Adjustable Worm-Gear Oiler",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/af769dd935d84fe0984e8ae9dd3d81f4/af769dd935d84fe0984e8ae9dd3d81f4.SD-480p-0.9Mbps-103925160.mp4",
    "hsn": "8432",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-5900-587b6f13"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-lm212-lawn-mower",
    "category": "lawn-mowers",
    "name": "KrishiGears KG-LM212 212cc 21\" Self-Propelled Lawn Mower",
    "model": "KG-LM212",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-lmp-212-9794abfa_2ea5a052-e9bc-4edc-9790-49bc912766c5.jpg?v=1795339984"
    ],
    "specs": {
      "Engine": "212cc 4-Stroke OHV Petrol (6.0 HP)",
      "Drive": "Self-Propelled Rear-Wheel Drive",
      "Deck": "20-21 in Steel | 60L Rear Grass Bag",
      "Modes": "4-in-1 Bag, Side, Mulch, Rear Eject"
    },
    "features": [
      "Verified KRISHIGEARS KG-LM212 specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 212cc 4-Stroke OHV Petrol (6.0 HP)",
      "Drive: Self-Propelled Rear-Wheel Drive",
      "Deck: 20-21 in Steel | 60L Rear Grass Bag",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/c52bf8c7eba2448abeb4b9d8eb7a26f9/c52bf8c7eba2448abeb4b9d8eb7a26f9.SD-480p-0.9Mbps-103925190.mp4",
    "hsn": "8432",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-lmp-212-9794abfa"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-wp15-water-pump",
    "category": "farm-machinery",
    "name": "KrishiGears KG-WP15 2.5 HP 1.5-Inch Irrigation Water Pump",
    "model": "KG-WP15",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-wp15-5c528ade_3ee96164-f062-4431-b7d6-e4156c31350c.jpg?v=1795339965",
      "/images/catalog/oem-x1/x1-wp15-water-pump.webp"
    ],
    "specs": {
      "Engine": "98cc 4-Stroke Petrol (2.5 HP)",
      "Port": "1.5-Inch Threaded Flange + Couplers",
      "Lift / Head": "7m Suction | 22-28m Delivery Head",
      "Output": "8,000-22,000 LPH | Aluminum Volute"
    },
    "features": [
      "Verified KRISHIGEARS KG-WP15 specification build with GST Tax Invoice (HSN 8413)",
      "Engine: 98cc 4-Stroke Petrol (2.5 HP)",
      "Port: 1.5-Inch Threaded Flange + Couplers",
      "Lift / Head: 7m Suction | 22-28m Delivery Head",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/2440a553fdb34e1388b98bb8ae2b40b9/2440a553fdb34e1388b98bb8ae2b40b9.SD-480p-1.2Mbps-105529660.mp4",
    "hsn": "8413",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-wp15-5c528ade"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-wp10-water-pump",
    "category": "farm-machinery",
    "name": "KrishiGears KG-WP10 1.5 HP 1-Inch Portable Water Pump",
    "model": "KG-WP10",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-wp10-1eddd48f_febdf4ba-fd92-471a-bb30-7f30a349d1fb.jpg?v=1795339961",
      "/images/catalog/oem-x1/x1-wp10-water-pump.webp"
    ],
    "specs": {
      "Engine": "35cc 2-Stroke Petrol (1.5 HP)",
      "Port": "1-Inch Threaded Flange + Couplers",
      "Lift / Head": "7m Suction | 22-28m Delivery Head",
      "Output": "8,000-22,000 LPH | Aluminum Volute"
    },
    "features": [
      "Verified KRISHIGEARS KG-WP10 specification build with GST Tax Invoice (HSN 8413)",
      "Engine: 35cc 2-Stroke Petrol (1.5 HP)",
      "Port: 1-Inch Threaded Flange + Couplers",
      "Lift / Head: 7m Suction | 22-28m Delivery Head",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/9163ea89d596490ca0bd5cabb81483dd/9163ea89d596490ca0bd5cabb81483dd.SD-480p-1.0Mbps-105529699.mp4",
    "hsn": "8413",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-wp10-1eddd48f"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-st520-power-weeder",
    "category": "power-weeders",
    "name": "KrishiGears KG-ST520 2.2 HP 52cc 2-Stroke Portable Power Weeder",
    "model": "KG-ST520",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-st520-884e45db_2ca6beb4-0eff-429e-8229-97b45daab866.jpg?v=1795339919",
      "/images/catalog/oem-x1/x1-st520-tiller.webp"
    ],
    "specs": {
      "Engine": "52cc 2-Stroke Petrol (2.2 HP)",
      "Working": "300-450 mm Width | 75-125 mm Depth",
      "Drive": "Centrifugal Clutch + Worm Gear",
      "Weight": "17-21 kg Balanced Frame + Wheel"
    },
    "features": [
      "Verified KRISHIGEARS KG-ST520 specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 52cc 2-Stroke Petrol (2.2 HP)",
      "Working: 300-450 mm Width | 75-125 mm Depth",
      "Drive: Centrifugal Clutch + Worm Gear",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/1b47d15d0aaa4f16ad1638d836049e85/1b47d15d0aaa4f16ad1638d836049e85.SD-480p-1.2Mbps-105529719.mp4",
    "hsn": "8432",
    "gst": 5,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-st520-884e45db"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-pse22-htp-pump",
    "category": "farm-machinery",
    "name": "KrishiGears KG-PSE22 22mm HTP Sprayer Pump Assembly",
    "model": "KG-PSE22",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-pse22-554d73d4.jpg?v=1795272796",
      "/images/catalog/oem-x1/x1-pse-22-electric-sprayer.webp"
    ],
    "specs": {
      "Type": "Heavy Triple-Plunger 22mm HTP Pump",
      "Flow & Pressure": "18-25 LPM | 20-45 kg/cm2",
      "Power Required": "2 - 3 HP Motor or Engine",
      "Build": "Brass Manifold + Ceramic/SS Plungers"
    },
    "features": [
      "Verified KRISHIGEARS KG-PSE22 specification build with GST Tax Invoice (HSN 8424)",
      "Type: Heavy Triple-Plunger 22mm HTP Pump",
      "Flow & Pressure: 18-25 LPM | 20-45 kg/cm2",
      "Power Required: 2 - 3 HP Motor or Engine",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/3744f276aa4e48d69739cdde4145416e/3744f276aa4e48d69739cdde4145416e.SD-480p-1.0Mbps-105529752.mp4",
    "hsn": "8424",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-pse22-554d73d4"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-pse30-htp-pump",
    "category": "farm-machinery",
    "name": "KrishiGears KG-PSE30 30mm HTP Sprayer Pump Assembly",
    "model": "KG-PSE30",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-pse-30-f7d8a1a7.jpg?v=1795272804",
      "/images/catalog/oem-x1/x1-pse-30-electric-sprayer.webp"
    ],
    "specs": {
      "Type": "Heavy Triple-Plunger 30mm HTP Pump",
      "Flow & Pressure": "30-40 LPM | 20-45 kg/cm2",
      "Power Required": "3 - 5 HP Motor or Engine",
      "Build": "Brass Manifold + Ceramic/SS Plungers"
    },
    "features": [
      "Verified KRISHIGEARS KG-PSE30 specification build with GST Tax Invoice (HSN 8424)",
      "Type: Heavy Triple-Plunger 30mm HTP Pump",
      "Flow & Pressure: 30-40 LPM | 20-45 kg/cm2",
      "Power Required: 3 - 5 HP Motor or Engine",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/aab5ca2734824dae82a57d7c70fcbb2c/aab5ca2734824dae82a57d7c70fcbb2c.SD-480p-1.0Mbps-105529801.mp4",
    "hsn": "8424",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-pse-30-f7d8a1a7"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-psk22-htp-pump",
    "category": "farm-machinery",
    "name": "KrishiGears KG-PSK22 22mm HTP Triple Piston Sprayer Pump",
    "model": "KG-PSK22",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-psk22-a758ee7d.jpg?v=1795272781",
      "/images/catalog/oem-x1/x1-psk22-htp-power-sprayer.webp"
    ],
    "specs": {
      "Type": "Heavy Triple-Plunger 22mm HTP Pump",
      "Flow & Pressure": "18-25 LPM | 20-45 kg/cm2",
      "Power Required": "2 - 3 HP Motor or Engine",
      "Build": "Brass Manifold + Ceramic/SS Plungers"
    },
    "features": [
      "Verified KRISHIGEARS KG-PSK22 specification build with GST Tax Invoice (HSN 8424)",
      "Type: Heavy Triple-Plunger 22mm HTP Pump",
      "Flow & Pressure: 18-25 LPM | 20-45 kg/cm2",
      "Power Required: 2 - 3 HP Motor or Engine",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/3e6c1d07b97e44f99e47b9915205b856/3e6c1d07b97e44f99e47b9915205b856.SD-480p-1.0Mbps-105529842.mp4",
    "hsn": "8424",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-psk22-a758ee7d"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-psk30-htp-pump",
    "category": "farm-machinery",
    "name": "KrishiGears KG-PSK30 30mm HTP Heavy-Duty Sprayer Pump",
    "model": "KG-PSK30",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-psk30-9952bef4.jpg?v=1795272788",
      "/images/catalog/oem-x1/x1-psk30-htp-power-sprayer.webp"
    ],
    "specs": {
      "Type": "Heavy Triple-Plunger 30mm HTP Pump",
      "Flow & Pressure": "30-40 LPM | 20-45 kg/cm2",
      "Power Required": "3 - 5 HP Motor or Engine",
      "Build": "Brass Manifold + Ceramic/SS Plungers"
    },
    "features": [
      "Verified KRISHIGEARS KG-PSK30 specification build with GST Tax Invoice (HSN 8424)",
      "Type: Heavy Triple-Plunger 30mm HTP Pump",
      "Flow & Pressure: 30-40 LPM | 20-45 kg/cm2",
      "Power Required: 3 - 5 HP Motor or Engine",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/ed15e2b909fb45d38a1355de04bbde13/ed15e2b909fb45d38a1355de04bbde13.SD-480p-1.0Mbps-105529928.mp4",
    "hsn": "8424",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-psk30-9952bef4"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-ps35d-knapsack-sprayer",
    "category": "farm-machinery",
    "name": "KrishiGears KG-PS35D 4-Stroke 25L Knapsack Power Sprayer",
    "model": "KG-PS35D",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-ps35d-3a318bfa_f8ea1561-0a5e-4197-9cfd-d1a8017e8fd5.jpg?v=1795339937",
      "/images/catalog/oem-x1/x1-ps35d-portable-sprayer.webp"
    ],
    "specs": {
      "Engine": "35.8cc 4-Stroke Petrol (1.5 HP)",
      "Tank": "25 Litres High-Density Knapsack Tank",
      "Pump": "Brass Pressure Pump (20-30 kg/cm2)",
      "Fuel": "Pure Petrol + Separate 10W-30 Oil Sump"
    },
    "features": [
      "Verified KRISHIGEARS KG-PS35D specification build with GST Tax Invoice (HSN 8424)",
      "Engine: 35.8cc 4-Stroke Petrol (1.5 HP)",
      "Tank: 25 Litres High-Density Knapsack Tank",
      "Pump: Brass Pressure Pump (20-30 kg/cm2)",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/e00264b5840d4513b72f86473d5a986c/e00264b5840d4513b72f86473d5a986c.SD-480p-1.0Mbps-105529962.mp4",
    "hsn": "8424",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-ps35d-3a318bfa"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-ps34-knapsack-sprayer",
    "category": "farm-machinery",
    "name": "KrishiGears KG-PS34 2-Stroke 25L Knapsack Power Sprayer",
    "model": "KG-PS34",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-ps34f-28954558_1f8c8b18-6db3-422c-b58b-f57b11c4ab46.jpg?v=1795339937"
    ],
    "specs": {
      "Engine": "26cc 2-Stroke Petrol (1.2 HP) | 25:1 Mix",
      "Tank": "25 Litres High-Density Knapsack Tank",
      "Pump": "Brass Pressure Pump (20-30 kg/cm2)",
      "Includes": "Dual Lance + 3-Nozzle Gun"
    },
    "features": [
      "Verified KRISHIGEARS KG-PS34 specification build with GST Tax Invoice (HSN 8424)",
      "Engine: 26cc 2-Stroke Petrol (1.2 HP) | 25:1 Mix",
      "Tank: 25 Litres High-Density Knapsack Tank",
      "Pump: Brass Pressure Pump (20-30 kg/cm2)",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/5f0924b0bf8f4df9b544d4426e2fb54c/5f0924b0bf8f4df9b544d4426e2fb54c.SD-480p-1.0Mbps-105530003.mp4",
    "hsn": "8424",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-ps34f-28954558"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-jx35-sidepack-cutter",
    "category": "brush-cutters",
    "name": "KrishiGears KG-JX35 1.5 HP 35.8cc 4-Stroke Sidepack Brush Cutter",
    "model": "KG-JX35",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-jx35-0640a7fd_afb7ab25-6129-46a3-8646-d7033f45b606.jpg?v=1795339950"
    ],
    "specs": {
      "Engine": "35.8cc 4-Stroke Petrol (1.5 HP)",
      "Style": "Balanced Sidepack + Double Harness",
      "Shaft": "28mm Heavy-Duty 9-Spline Drive Shaft",
      "Heads": "80T Carbide, 3T Blade & Nylon Head"
    },
    "features": [
      "Verified KRISHIGEARS KG-JX35 specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 35.8cc 4-Stroke Petrol (1.5 HP)",
      "Style: Balanced Sidepack + Double Harness",
      "Shaft: 28mm Heavy-Duty 9-Spline Drive Shaft",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/0cf501164063471099c2cdd3cdd40511/0cf501164063471099c2cdd3cdd40511.SD-480p-1.0Mbps-105530065.mp4",
    "hsn": "8432",
    "gst": 5,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-jx35-0640a7fd"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-bc520-brush-cutter",
    "category": "brush-cutters",
    "name": "KrishiGears KG-BC520 2.2 HP 52cc 2-Stroke Brush Cutter",
    "model": "KG-BC520",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-bch-520-81113749_ffcaa6d7-2c4c-4c95-b6f7-51762f73e5fc.jpg?v=1795339955"
    ],
    "specs": {
      "Engine": "52cc 2-Stroke Petrol (2.2 HP) | 25:1 Mix",
      "Style": "Ergonomic Padded Backpack Frame",
      "Shaft": "28mm Heavy-Duty 9-Spline Drive Shaft",
      "Heads": "80T Carbide, 3T Blade & Nylon Head"
    },
    "features": [
      "Verified KRISHIGEARS KG-BC520 specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 52cc 2-Stroke Petrol (2.2 HP) | 25:1 Mix",
      "Style: Ergonomic Padded Backpack Frame",
      "Shaft: 28mm Heavy-Duty 9-Spline Drive Shaft",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/4abd99051550452b8e7491a6819c011c/4abd99051550452b8e7491a6819c011c.SD-480p-1.2Mbps-105530086.mp4",
    "hsn": "8432",
    "gst": 5,
    "farmingtoolsHandle": "kg-stg-x1-power-bch-520-81113749"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-bc430-brush-cutter",
    "category": "brush-cutters",
    "name": "KrishiGears KG-BC430 1.7 HP 43cc 2-Stroke Brush Cutter",
    "model": "KG-BC430",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-bch-430-96924feb_9f3e5b82-09db-40bc-b025-eef9b5580c2b.jpg?v=1795339949"
    ],
    "specs": {
      "Engine": "43cc 2-Stroke Petrol (1.7 HP) | 25:1 Mix",
      "Style": "Balanced Sidepack + Double Harness",
      "Shaft": "28mm Heavy-Duty 9-Spline Drive Shaft",
      "Heads": "80T Carbide, 3T Blade & Nylon Head"
    },
    "features": [
      "Verified KRISHIGEARS KG-BC430 specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 43cc 2-Stroke Petrol (1.7 HP) | 25:1 Mix",
      "Style: Balanced Sidepack + Double Harness",
      "Shaft: 28mm Heavy-Duty 9-Spline Drive Shaft",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/35dbb7024b9a401a9adb848b333ba52a/35dbb7024b9a401a9adb848b333ba52a.SD-480p-1.0Mbps-105530133.mp4",
    "hsn": "8432",
    "gst": 5,
    "farmingtoolsHandle": "kg-stg-x1-power-bch-430-96924feb"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-gx35-brush-cutter",
    "category": "brush-cutters",
    "name": "KrishiGears KG-GX35 1.5 HP 35.8cc 4-Stroke Brush Cutter",
    "model": "KG-GX35",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-x1-power-x1-gx35lt-d69636d2_17e5c7f6-70a1-4bd1-8688-9d7b0d462815.jpg?v=1795339948"
    ],
    "specs": {
      "Engine": "35.8cc 4-Stroke Petrol (1.5 HP)",
      "Style": "Balanced Sidepack + Double Harness",
      "Shaft": "28mm Heavy-Duty 9-Spline Drive Shaft",
      "Heads": "80T Carbide, 3T Blade & Nylon Head"
    },
    "features": [
      "Verified KRISHIGEARS KG-GX35 specification build with GST Tax Invoice (HSN 8432)",
      "Engine: 35.8cc 4-Stroke Petrol (1.5 HP)",
      "Style: Balanced Sidepack + Double Harness",
      "Shaft: 28mm Heavy-Duty 9-Spline Drive Shaft",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/9c250d16e2db441381da86b7f841672f/9c250d16e2db441381da86b7f841672f.SD-480p-1.0Mbps-105530190.mp4",
    "hsn": "8432",
    "gst": 5,
    "farmingtoolsHandle": "kg-stg-x1-power-x1-gx35lt-d69636d2"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-pw1550-pressure-washer",
    "category": "farm-machinery",
    "name": "KrishiGears KG-PW1550 1550W Portable Pressure Washer",
    "model": "KG-PW1550",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-mitsuyama-myh-hpw-1550-50b44889_5875b1ea-8de0-4099-9293-b410f2bbcb21.jpg?v=1795339926",
      "https://reallyagritech.com/wp-content/uploads/2026/06/MY-HPW-1550-scaled.jpg",
      "https://reallyagritech.com/wp-content/uploads/2026/06/MY-HPW-1550-1-scaled.jpg"
    ],
    "specs": {
      "Motor": "1550W (2.0 HP) Pure Copper Induction",
      "Pressure": "120-140 Bar Max with Pressure Gauge",
      "Flow": "9-13 L/Min | Auto Total-Stop Trigger",
      "Suction": "Tap Connection + Bucket Self-Priming"
    },
    "features": [
      "Verified KRISHIGEARS KG-PW1550 specification build with GST Tax Invoice (HSN 8424)",
      "Motor: 1550W (2.0 HP) Pure Copper Induction",
      "Pressure: 120-140 Bar Max with Pressure Gauge",
      "Flow: 9-13 L/Min | Auto Total-Stop Trigger",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/aac1dee9f30245ada614e4c09bf64de1/aac1dee9f30245ada614e4c09bf64de1.SD-480p-1.0Mbps-105530232.mp4",
    "hsn": "8424",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-mitsuyama-myh-hpw-1550-50b44889"
  },
  {
    "provisional": true,
    "brand": "KrishiGears",
    "slug": "kg-pw1600-pressure-washer",
    "category": "farm-machinery",
    "name": "KrishiGears KG-PW1600 1600W High-Pressure Washer (Induction Motor)",
    "model": "KG-PW1600",
    "badges": [
      "Commercial Duty",
      "GST Billed"
    ],
    "images": [
      "https://cdn.shopify.com/s/files/1/0776/7028/5470/files/kg-stg-mitsuyama-my-hpw-1600-e8a7a3fc_cff2e651-3edd-48e9-b994-1f1659cf1a19.jpg?v=1795339920"
    ],
    "specs": {
      "Motor": "1600W (2.1 HP) Pure Copper Induction",
      "Pressure": "120-140 Bar Max with Pressure Gauge",
      "Flow": "9-13 L/Min | Auto Total-Stop Trigger",
      "Suction": "Tap Connection + Bucket Self-Priming"
    },
    "features": [
      "Verified KRISHIGEARS KG-PW1600 specification build with GST Tax Invoice (HSN 8424)",
      "Motor: 1600W (2.1 HP) Pure Copper Induction",
      "Pressure: 120-140 Bar Max with Pressure Gauge",
      "Flow: 9-13 L/Min | Auto Total-Stop Trigger",
      "1-Year Standard Service Warranty (free repair labour; parts & two-way freight chargeable) + WhatsApp Video Technician (+91 60060 78815)"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "video": "https://cdn.shopify.com/videos/c/vp/d00f58c2e5f541058076c6e880a0c45d/d00f58c2e5f541058076c6e880a0c45d.SD-480p-1.0Mbps-105530281.mp4",
    "hsn": "8424",
    "gst": 18,
    "farmingtoolsHandle": "kg-stg-mitsuyama-my-hpw-1600-e8a7a3fc"
  },
  {
    "slug": "double-wolf-950a-back-rotary",
    "category": "power-weeders",
    "name": "Double Wolf 950A 9 HP Petrol Back Rotary Power Weeder (177F Gear-Driven)",
    "model": "950A / 177F",
    "brand": "Double Wolf",
    "badges": ["Back Rotary", "Gear-Driven", "Real Unit Photos"],
    "price": 0,
    "images": [
      "/images/catalog/clicked-v2/double-wolf-950a-177f-hero.webp",
      "/images/catalog/clicked-v2/double-wolf-950a-177f-rear-tine.webp",
      "/images/catalog/clicked-v2/double-wolf-950a-177f-front34.webp",
      "/images/catalog/clicked-v2/double-wolf-950a-177f-front.webp",
      "/images/catalog/clicked-v2/double-wolf-950a-177f-nameplate.webp"
    ],
    "specs": {
      "Model": "950A (verified nameplate)",
      "Engine": "177F 4-Stroke Petrol",
      "Rotary Type": "Back Rotary (Rear-Tine)",
      "Tilling Scope": "800–1300 mm",
      "Tilling Depth": "150–300 mm",
      "Driving Model": "Gear-driven",
      "Max Power": "9.0 (4.8) kW / 3600 RPM",
      "N.W. / G.W.": "138.5 / 152 kg"
    },
    "features": [
      "Rear-tine (back rotary) shielded blade assembly for safer inter-row tilling",
      "Gear-driven heavy-duty transmission (no belt slip in hard soil)",
      "Wide 800–1300 mm tilling width with 150–300 mm depth",
      "Real unit inspected photos; color and accessories may vary across batches"
    ],
    "applications": ["Sugarcane inter-row weeding", "Cotton & orchard cultivation", "Hard dryland preparation"],
    "benefits": ["Balanced rear-tine traction", "Low operator fatigue", "PAN-India spare parts support"],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8432",
    "gst": 5
  },
  {
    "slug": "kg-fd05-dehydrator",
    "category": "commercial-contractor-fleet",
    "name": "KrishiGears KG-FD05 5-Tray Stainless Steel Electric Food Dehydrator",
    "model": "KG-FD05",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Dehydrator"
    ],
    "price": 15000,
    "comparePrice": 15000,
    "images": [
      "/images/catalog/hero-verified/kg-fd05-08.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "KG-FD05",
      "Trays": "5 SS Trays",
      "Material": "Food-grade Stainless Steel",
      "Power": "220V 50Hz Single Phase",
      "HSN": "8419"
    },
    "features": [
      "Uniform forced hot-air circulation for fruits, vegetables, spices & herbs",
      "Digital temperature and timer control",
      "Food-grade stainless steel cabinet and racks",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Fruit, vegetable & spice dehydration",
      "Moringa, herb & mushroom drying",
      "FPO, SHG & PMFME food processing"
    ],
    "benefits": [
      "Extends produce shelf life and unlocks higher value-added pricing",
      "Hygienic enclosed drying vs open-sun contamination"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8419",
    "gst": 18
  },
  {
    "slug": "kg-fd08-dehydrator",
    "category": "commercial-contractor-fleet",
    "name": "KrishiGears KG-FD08 8-Tray Stainless Steel Electric Food Dehydrator",
    "model": "KG-FD08",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Dehydrator"
    ],
    "price": 20000,
    "comparePrice": 20000,
    "images": [
      "/images/catalog/hero-verified/kg-fd05-08.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "KG-FD08",
      "Trays": "8 SS Trays",
      "Material": "Food-grade Stainless Steel",
      "Power": "220V 50Hz Single Phase",
      "HSN": "8419"
    },
    "features": [
      "Uniform forced hot-air circulation for fruits, vegetables, spices & herbs",
      "Digital temperature and timer control",
      "Food-grade stainless steel cabinet and racks",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Fruit, vegetable & spice dehydration",
      "Moringa, herb & mushroom drying",
      "FPO, SHG & PMFME food processing"
    ],
    "benefits": [
      "Extends produce shelf life and unlocks higher value-added pricing",
      "Hygienic enclosed drying vs open-sun contamination"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8419",
    "gst": 18
  },
  {
    "slug": "kg-fd10-dehydrator",
    "category": "commercial-contractor-fleet",
    "name": "KrishiGears KG-FD10 10-Tray Digital Stainless Steel Food Dehydrator",
    "model": "KG-FD10",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Dehydrator"
    ],
    "price": 22500,
    "comparePrice": 22500,
    "images": [
      "/images/catalog/hero-verified/kg-fd10.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "KG-FD10",
      "Trays": "10 SS Trays (30x28 cm, 800W)",
      "Material": "Food-grade Stainless Steel",
      "Power": "220V 50Hz Single Phase",
      "HSN": "8419"
    },
    "features": [
      "Uniform forced hot-air circulation for fruits, vegetables, spices & herbs",
      "Digital temperature and timer control",
      "Food-grade stainless steel cabinet and racks",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Fruit, vegetable & spice dehydration",
      "Moringa, herb & mushroom drying",
      "FPO, SHG & PMFME food processing"
    ],
    "benefits": [
      "Extends produce shelf life and unlocks higher value-added pricing",
      "Hygienic enclosed drying vs open-sun contamination"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8419",
    "gst": 18
  },
  {
    "slug": "kg-fd16-std-dehydrator",
    "category": "commercial-contractor-fleet",
    "name": "KrishiGears KG-FD16 16-Tray Stainless Steel Electric Food Dehydrator",
    "model": "KG-FD16",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Dehydrator"
    ],
    "price": 30000,
    "comparePrice": 30000,
    "images": [
      "/images/catalog/hero-verified/kg-fd16-std.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "KG-FD16",
      "Trays": "16 SS Trays",
      "Material": "Food-grade Stainless Steel",
      "Power": "220V 50Hz Single Phase",
      "HSN": "8419"
    },
    "features": [
      "Uniform forced hot-air circulation for fruits, vegetables, spices & herbs",
      "Digital temperature and timer control",
      "Food-grade stainless steel cabinet and racks",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Fruit, vegetable & spice dehydration",
      "Moringa, herb & mushroom drying",
      "FPO, SHG & PMFME food processing"
    ],
    "benefits": [
      "Extends produce shelf life and unlocks higher value-added pricing",
      "Hygienic enclosed drying vs open-sun contamination"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8419",
    "gst": 18
  },
  {
    "slug": "kg-fd80-dehydrator",
    "category": "commercial-contractor-fleet",
    "name": "KrishiGears KG-FD80 80-Tray Industrial Stainless Steel Food Dehydrator",
    "model": "KG-FD80",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Dehydrator"
    ],
    "price": 230000,
    "comparePrice": 230000,
    "images": [
      "/images/catalog/hero-verified/kg-fd80-116.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "KG-FD80",
      "Trays": "80 SS Trays (Multi-Door Industrial)",
      "Material": "Food-grade Stainless Steel",
      "Power": "220V 50Hz Single Phase",
      "HSN": "8419"
    },
    "features": [
      "Uniform forced hot-air circulation for fruits, vegetables, spices & herbs",
      "Digital temperature and timer control",
      "Food-grade stainless steel cabinet and racks",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Fruit, vegetable & spice dehydration",
      "Moringa, herb & mushroom drying",
      "FPO, SHG & PMFME food processing"
    ],
    "benefits": [
      "Extends produce shelf life and unlocks higher value-added pricing",
      "Hygienic enclosed drying vs open-sun contamination"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8419",
    "gst": 18
  },
  {
    "slug": "kg-fd116-dehydrator",
    "category": "commercial-contractor-fleet",
    "name": "KrishiGears KG-FD116 116-Tray Industrial Stainless Steel Food Dehydrator",
    "model": "KG-FD116",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Dehydrator"
    ],
    "price": 260000,
    "comparePrice": 260000,
    "images": [
      "/images/catalog/hero-verified/kg-fd80-116.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Model": "KG-FD116",
      "Trays": "116 SS Trays (Multi-Door Industrial)",
      "Material": "Food-grade Stainless Steel",
      "Power": "220V 50Hz Single Phase",
      "HSN": "8419"
    },
    "features": [
      "Uniform forced hot-air circulation for fruits, vegetables, spices & herbs",
      "Digital temperature and timer control",
      "Food-grade stainless steel cabinet and racks",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Fruit, vegetable & spice dehydration",
      "Moringa, herb & mushroom drying",
      "FPO, SHG & PMFME food processing"
    ],
    "benefits": [
      "Extends produce shelf life and unlocks higher value-added pricing",
      "Hygienic enclosed drying vs open-sun contamination"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8419",
    "gst": 18
  },
  {
    "slug": "kg-mhe-manual-hydraulic-stacker",
    "category": "material-handling-equipment",
    "name": "KrishiGears Manual Hydraulic Pallet Stacker (1T / 2T / 3T)",
    "model": "KG-MHE-STK-1T",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Warehouse & Industrial"
    ],
    "price": 37530,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/mhe_stacker.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Material Handling Equipment",
      "Variants": "3 configurations",
      "Price Range": "₹37,530 – ₹83,550",
      "GST": "18% (HSN 8427 / 8716)",
      "1 Ton": "₹37,530 (KG-MHE-STK-1T)",
      "2 Ton": "₹45,400 (KG-MHE-STK-2T)",
      "3 Ton": "₹83,550 (KG-MHE-STK-3T)"
    },
    "features": [
      "Commercial-grade steel construction for warehouse, mandi & agri-processing floors",
      "Multiple capacities / fork dimensions available on quotation",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Warehouse & cold-storage pallet movement",
      "Agro-processing plant & FPO godowns",
      "Factory & drum handling operations"
    ],
    "benefits": [
      "Reduces manual lifting fatigue and speeds dispatch loading",
      "Verified 25% gross margin retail floor with bulk dealer pricing on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8427",
    "gst": 18
  },
  {
    "slug": "kg-mhe-platform-trolley-heavy-duty",
    "category": "material-handling-equipment",
    "name": "KrishiGears Heavy-Duty Platform Trolley (150–600 Kg)",
    "model": "KG-MHE-PT-150P",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Warehouse & Industrial"
    ],
    "price": 3780,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/mhe_platform_trolley.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Material Handling Equipment",
      "Variants": "4 configurations",
      "Price Range": "₹3,780 – ₹7,560",
      "GST": "18% (HSN 8427 / 8716)",
      "150 Kg Plastic (50x70 cm)": "₹3,780 (KG-MHE-PT-150P)",
      "300 Kg Plastic (60x90 cm)": "₹4,650 (KG-MHE-PT-300P)",
      "500 Kg Plastic (63x106 cm)": "₹6,770 (KG-MHE-PT-500P)",
      "600 Kg Iron (60x100 cm)": "₹7,560 (KG-MHE-PT-600I)"
    },
    "features": [
      "Commercial-grade steel construction for warehouse, mandi & agri-processing floors",
      "Multiple capacities / fork dimensions available on quotation",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Warehouse & cold-storage pallet movement",
      "Agro-processing plant & FPO godowns",
      "Factory & drum handling operations"
    ],
    "benefits": [
      "Reduces manual lifting fatigue and speeds dispatch loading",
      "Verified 25% gross margin retail floor with bulk dealer pricing on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8427",
    "gst": 18
  },
  {
    "slug": "kg-mhe-3-ton-hand-pallet-truck",
    "category": "material-handling-equipment",
    "name": "KrishiGears 3 Ton Heavy-Duty Hand Pallet Truck",
    "model": "KG-MHE-212",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Warehouse & Industrial"
    ],
    "price": 15420,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/mhe_pallet_3t.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Material Handling Equipment",
      "Variants": "4 configurations",
      "Price Range": "₹15,420 – ₹17,000",
      "GST": "18% (HSN 8427 / 8716)",
      "800mm Fork (MHE-212)": "₹16,520 (KG-MHE-212)",
      "900mm Fork (MHE-213)": "₹16,520 (KG-MHE-213)",
      "685x1220 PU Wheel": "₹17,000 (KG-MHE-PT-3T-PU)",
      "685x1220 Plastic Wheel": "₹15,420 (KG-MHE-PT-3T-PL)"
    },
    "features": [
      "Commercial-grade steel construction for warehouse, mandi & agri-processing floors",
      "Multiple capacities / fork dimensions available on quotation",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Warehouse & cold-storage pallet movement",
      "Agro-processing plant & FPO godowns",
      "Factory & drum handling operations"
    ],
    "benefits": [
      "Reduces manual lifting fatigue and speeds dispatch loading",
      "Verified 25% gross margin retail floor with bulk dealer pricing on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8427",
    "gst": 18
  },
  {
    "slug": "kg-mhe-5-ton-hand-pallet-truck",
    "category": "material-handling-equipment",
    "name": "KrishiGears 5 Ton Heavy-Duty Hand Pallet Truck",
    "model": "KG-MHE-205",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Warehouse & Industrial"
    ],
    "price": 44840,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/mhe_pallet_5t.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Material Handling Equipment",
      "Variants": "2 configurations",
      "Price Range": "₹44,840 – ₹46,420",
      "GST": "18% (HSN 8427 / 8716)",
      "550mm Fork (MHE-205)": "₹44,840 (KG-MHE-205)",
      "685mm Fork": "₹46,420 (KG-MHE-205W)"
    },
    "features": [
      "Commercial-grade steel construction for warehouse, mandi & agri-processing floors",
      "Multiple capacities / fork dimensions available on quotation",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Warehouse & cold-storage pallet movement",
      "Agro-processing plant & FPO godowns",
      "Factory & drum handling operations"
    ],
    "benefits": [
      "Reduces manual lifting fatigue and speeds dispatch loading",
      "Verified 25% gross margin retail floor with bulk dealer pricing on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8427",
    "gst": 18
  },
  {
    "slug": "kg-mhe-3-ton-low-height-pallet-truck",
    "category": "material-handling-equipment",
    "name": "KrishiGears 3 Ton Low-Height Pallet Truck (45mm)",
    "model": "KG-MHE-207",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Warehouse & Industrial"
    ],
    "price": 36980,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/mhe_pallet_low.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Material Handling Equipment",
      "Variants": "1 configurations",
      "Price Range": "₹36,980",
      "GST": "18% (HSN 8427 / 8716)",
      "45mm Low Height (MHE-207)": "₹36,980 (KG-MHE-207)"
    },
    "features": [
      "Commercial-grade steel construction for warehouse, mandi & agri-processing floors",
      "Multiple capacities / fork dimensions available on quotation",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Warehouse & cold-storage pallet movement",
      "Agro-processing plant & FPO godowns",
      "Factory & drum handling operations"
    ],
    "benefits": [
      "Reduces manual lifting fatigue and speeds dispatch loading",
      "Verified 25% gross margin retail floor with bulk dealer pricing on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8427",
    "gst": 18
  },
  {
    "slug": "kg-mhe-weight-scale-pallet-truck",
    "category": "material-handling-equipment",
    "name": "KrishiGears Weight Scale Hydraulic Pallet Truck (2T / 3T)",
    "model": "KG-MHE-210",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Warehouse & Industrial"
    ],
    "price": 43270,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/mhe_pallet_scale.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Material Handling Equipment",
      "Variants": "3 configurations",
      "Price Range": "₹43,270 – ₹45,630",
      "GST": "18% (HSN 8427 / 8716)",
      "2 Ton 550mm (MHE-210)": "₹43,270 (KG-MHE-210)",
      "3 Ton 550mm (MHE-208)": "₹44,060 (KG-MHE-208)",
      "3 Ton 685mm (MHE-209)": "₹45,630 (KG-MHE-209)"
    },
    "features": [
      "Commercial-grade steel construction for warehouse, mandi & agri-processing floors",
      "Multiple capacities / fork dimensions available on quotation",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Warehouse & cold-storage pallet movement",
      "Agro-processing plant & FPO godowns",
      "Factory & drum handling operations"
    ],
    "benefits": [
      "Reduces manual lifting fatigue and speeds dispatch loading",
      "Verified 25% gross margin retail floor with bulk dealer pricing on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8427",
    "gst": 18
  },
  {
    "slug": "kg-mhe-hydraulic-scissor-pallet-truck",
    "category": "material-handling-equipment",
    "name": "KrishiGears Hydraulic Scissor Lift Pallet Truck (1.5 Ton)",
    "model": "KG-MHE-211",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Warehouse & Industrial"
    ],
    "price": 53340,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/mhe_pallet_scissor.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Material Handling Equipment",
      "Variants": "4 configurations",
      "Price Range": "₹53,340 – ₹136,100",
      "GST": "18% (HSN 8427 / 8716)",
      "1.5T Standard (MHE-211)": "₹53,500 (KG-MHE-211)",
      "1.5T Manual 550x1150": "₹53,340 (KG-MHE-SC-15-550)",
      "1.5T Manual 685x1150": "₹53,340 (KG-MHE-SC-15-685)",
      "1.5T Heavy 685x1150": "₹136,100 (KG-MHE-HSC-15-685)"
    },
    "features": [
      "Commercial-grade steel construction for warehouse, mandi & agri-processing floors",
      "Multiple capacities / fork dimensions available on quotation",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Warehouse & cold-storage pallet movement",
      "Agro-processing plant & FPO godowns",
      "Factory & drum handling operations"
    ],
    "benefits": [
      "Reduces manual lifting fatigue and speeds dispatch loading",
      "Verified 25% gross margin retail floor with bulk dealer pricing on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8427",
    "gst": 18
  },
  {
    "slug": "kg-mhe-stainless-steel-pallet-truck-3t",
    "category": "material-handling-equipment",
    "name": "KrishiGears 3 Ton Stainless Steel Hand Pallet Truck",
    "model": "KG-MHE-SS-3T-550",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Warehouse & Industrial"
    ],
    "price": 79460,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/mhe_pallet_ss.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Material Handling Equipment",
      "Variants": "4 configurations",
      "Price Range": "₹79,460 – ₹111,240",
      "GST": "18% (HSN 8427 / 8716)",
      "Full SS 550x1150": "₹111,240 (KG-MHE-SS-3T-550)",
      "Full SS 685x1220": "₹111,240 (KG-MHE-SS-3T-685)",
      "Normal SS 550x1150": "₹79,460 (KG-MHE-NSS-3T-550)",
      "Normal SS 685x1220": "₹79,460 (KG-MHE-NSS-3T-685)"
    },
    "features": [
      "Commercial-grade steel construction for warehouse, mandi & agri-processing floors",
      "Multiple capacities / fork dimensions available on quotation",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Warehouse & cold-storage pallet movement",
      "Agro-processing plant & FPO godowns",
      "Factory & drum handling operations"
    ],
    "benefits": [
      "Reduces manual lifting fatigue and speeds dispatch loading",
      "Verified 25% gross margin retail floor with bulk dealer pricing on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8427",
    "gst": 18
  },
  {
    "slug": "kg-mhe-automatic-pallet-truck-offroad",
    "category": "material-handling-equipment",
    "name": "KrishiGears Automatic Pallet Truck with Off-Road Wheels",
    "model": "KG-MHE-218",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Warehouse & Industrial"
    ],
    "price": 119580,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/mhe_auto_pallet_offroad.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Material Handling Equipment",
      "Variants": "2 configurations",
      "Price Range": "₹119,580",
      "GST": "18% (HSN 8427 / 8716)",
      "550mm Fork (MHE-218)": "₹119,580 (KG-MHE-218)",
      "685mm Fork (MHE-219)": "₹119,580 (KG-MHE-219)"
    },
    "features": [
      "Commercial-grade steel construction for warehouse, mandi & agri-processing floors",
      "Multiple capacities / fork dimensions available on quotation",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Warehouse & cold-storage pallet movement",
      "Agro-processing plant & FPO godowns",
      "Factory & drum handling operations"
    ],
    "benefits": [
      "Reduces manual lifting fatigue and speeds dispatch loading",
      "Verified 25% gross margin retail floor with bulk dealer pricing on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8427",
    "gst": 18
  },
  {
    "slug": "kg-mhe-3-ton-reel-pallet-truck",
    "category": "material-handling-equipment",
    "name": "KrishiGears 3 Ton Reel & Drum Pallet Truck",
    "model": "KG-MHE-220",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Warehouse & Industrial"
    ],
    "price": 49560,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/mhe_reel_pallet_3t.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Material Handling Equipment",
      "Variants": "3 configurations",
      "Price Range": "₹49,560 – ₹62,150",
      "GST": "18% (HSN 8427 / 8716)",
      "500x1500mm (MHE-220)": "₹49,560 (KG-MHE-220)",
      "700x1500mm (MHE-221)": "₹57,430 (KG-MHE-221)",
      "812x1800mm": "₹62,150 (KG-MHE-222)"
    },
    "features": [
      "Commercial-grade steel construction for warehouse, mandi & agri-processing floors",
      "Multiple capacities / fork dimensions available on quotation",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Warehouse & cold-storage pallet movement",
      "Agro-processing plant & FPO godowns",
      "Factory & drum handling operations"
    ],
    "benefits": [
      "Reduces manual lifting fatigue and speeds dispatch loading",
      "Verified 25% gross margin retail floor with bulk dealer pricing on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8427",
    "gst": 18
  },
  {
    "slug": "kg-mhe-electric-drum-stacker-350kg",
    "category": "material-handling-equipment",
    "name": "KrishiGears Electric Drum Stacker 350 Kg (Heavy Duty)",
    "model": "KG-MHE-601",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Warehouse & Industrial"
    ],
    "price": 177790,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/mhe_drum_stacker.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Material Handling Equipment",
      "Variants": "1 configurations",
      "Price Range": "₹177,790",
      "GST": "18% (HSN 8427 / 8716)",
      "350 Kg (MHE-601)": "₹177,790 (KG-MHE-601)"
    },
    "features": [
      "Commercial-grade steel construction for warehouse, mandi & agri-processing floors",
      "Multiple capacities / fork dimensions available on quotation",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Warehouse & cold-storage pallet movement",
      "Agro-processing plant & FPO godowns",
      "Factory & drum handling operations"
    ],
    "benefits": [
      "Reduces manual lifting fatigue and speeds dispatch loading",
      "Verified 25% gross margin retail floor with bulk dealer pricing on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8427",
    "gst": 18
  },
  {
    "slug": "kg-mhe-hydraulic-drum-trolley-300kg",
    "category": "material-handling-equipment",
    "name": "KrishiGears Hydraulic Drum Trolley 300 Kg",
    "model": "KG-MHE-603",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Warehouse & Industrial"
    ],
    "price": 18880,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/mhe_drum_trolley.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Material Handling Equipment",
      "Variants": "1 configurations",
      "Price Range": "₹18,880",
      "GST": "18% (HSN 8427 / 8716)",
      "300 Kg (MHE-603)": "₹18,880 (KG-MHE-603)"
    },
    "features": [
      "Commercial-grade steel construction for warehouse, mandi & agri-processing floors",
      "Multiple capacities / fork dimensions available on quotation",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Warehouse & cold-storage pallet movement",
      "Agro-processing plant & FPO godowns",
      "Factory & drum handling operations"
    ],
    "benefits": [
      "Reduces manual lifting fatigue and speeds dispatch loading",
      "Verified 25% gross margin retail floor with bulk dealer pricing on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8427",
    "gst": 18
  },
  {
    "slug": "kg-mhe-low-position-drum-carrier-500kg",
    "category": "material-handling-equipment",
    "name": "KrishiGears Low-Position Drum Carrier 500 Kg",
    "model": "KG-MHE-604",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Warehouse & Industrial"
    ],
    "price": 12280,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/mhe_drum_low.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Material Handling Equipment",
      "Variants": "1 configurations",
      "Price Range": "₹12,280",
      "GST": "18% (HSN 8427 / 8716)",
      "500 Kg (MHE-604)": "₹12,280 (KG-MHE-604)"
    },
    "features": [
      "Commercial-grade steel construction for warehouse, mandi & agri-processing floors",
      "Multiple capacities / fork dimensions available on quotation",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Warehouse & cold-storage pallet movement",
      "Agro-processing plant & FPO godowns",
      "Factory & drum handling operations"
    ],
    "benefits": [
      "Reduces manual lifting fatigue and speeds dispatch loading",
      "Verified 25% gross margin retail floor with bulk dealer pricing on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8427",
    "gst": 18
  },
  {
    "slug": "kg-mhe-v-shape-oil-drum-truck-350kg",
    "category": "material-handling-equipment",
    "name": "KrishiGears Light Oil Drum Truck V-Shape 350 Kg",
    "model": "KG-MHE-605",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Warehouse & Industrial"
    ],
    "price": 35400,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/mhe_drum_vshape.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Material Handling Equipment",
      "Variants": "1 configurations",
      "Price Range": "₹35,400",
      "GST": "18% (HSN 8427 / 8716)",
      "350 Kg (MHE-605)": "₹35,400 (KG-MHE-605)"
    },
    "features": [
      "Commercial-grade steel construction for warehouse, mandi & agri-processing floors",
      "Multiple capacities / fork dimensions available on quotation",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Warehouse & cold-storage pallet movement",
      "Agro-processing plant & FPO godowns",
      "Factory & drum handling operations"
    ],
    "benefits": [
      "Reduces manual lifting fatigue and speeds dispatch loading",
      "Verified 25% gross margin retail floor with bulk dealer pricing on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8427",
    "gst": 18
  },
  {
    "slug": "kg-mhe-oil-drum-tipper-450kg",
    "category": "material-handling-equipment",
    "name": "KrishiGears Multifunctional Oil Drum Tipper 450 Kg",
    "model": "KG-MHE-606",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Warehouse & Industrial"
    ],
    "price": 70020,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/mhe_drum_tipper.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Material Handling Equipment",
      "Variants": "1 configurations",
      "Price Range": "₹70,020",
      "GST": "18% (HSN 8427 / 8716)",
      "450 Kg (MHE-606)": "₹70,020 (KG-MHE-606)"
    },
    "features": [
      "Commercial-grade steel construction for warehouse, mandi & agri-processing floors",
      "Multiple capacities / fork dimensions available on quotation",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Warehouse & cold-storage pallet movement",
      "Agro-processing plant & FPO godowns",
      "Factory & drum handling operations"
    ],
    "benefits": [
      "Reduces manual lifting fatigue and speeds dispatch loading",
      "Verified 25% gross margin retail floor with bulk dealer pricing on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8427",
    "gst": 18
  },
  {
    "slug": "kg-mhe-double-scissor-lift-table-5ft",
    "category": "material-handling-equipment",
    "name": "KrishiGears Double Scissor Lift Table Trolley (5 Ft)",
    "model": "KG-MHE-305",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Warehouse & Industrial"
    ],
    "price": 33830,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/mhe_double_scissor.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Material Handling Equipment",
      "Variants": "3 configurations",
      "Price Range": "₹33,830 – ₹65,300",
      "GST": "18% (HSN 8427 / 8716)",
      "500 Kg (MHE-305)": "₹33,830 (KG-MHE-305)",
      "800 Kg (MHE-306)": "₹55,860 (KG-MHE-306)",
      "1000 Kg (MHE-307)": "₹65,300 (KG-MHE-307)"
    },
    "features": [
      "Commercial-grade steel construction for warehouse, mandi & agri-processing floors",
      "Multiple capacities / fork dimensions available on quotation",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Warehouse & cold-storage pallet movement",
      "Agro-processing plant & FPO godowns",
      "Factory & drum handling operations"
    ],
    "benefits": [
      "Reduces manual lifting fatigue and speeds dispatch loading",
      "Verified 25% gross margin retail floor with bulk dealer pricing on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8427",
    "gst": 18
  },
  {
    "slug": "kg-mhe-scissor-table-roller-500kg",
    "category": "material-handling-equipment",
    "name": "KrishiGears Scissor Lift Table with Roller Top (500 Kg)",
    "model": "KG-MHE-308S",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Warehouse & Industrial"
    ],
    "price": 67660,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/mhe_scissor_roller.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Material Handling Equipment",
      "Variants": "2 configurations",
      "Price Range": "₹67,660 – ₹71,590",
      "GST": "18% (HSN 8427 / 8716)",
      "Single Scissor (MHE-308S)": "₹67,660 (KG-MHE-308S)",
      "Double Scissor (MHE-308D)": "₹71,590 (KG-MHE-308D)"
    },
    "features": [
      "Commercial-grade steel construction for warehouse, mandi & agri-processing floors",
      "Multiple capacities / fork dimensions available on quotation",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Warehouse & cold-storage pallet movement",
      "Agro-processing plant & FPO godowns",
      "Factory & drum handling operations"
    ],
    "benefits": [
      "Reduces manual lifting fatigue and speeds dispatch loading",
      "Verified 25% gross margin retail floor with bulk dealer pricing on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8427",
    "gst": 18
  },
  {
    "slug": "kg-mhe-scissor-table-ball-bearing-500kg",
    "category": "material-handling-equipment",
    "name": "KrishiGears Scissor Lift Table with Ball Bearing Top (500 Kg)",
    "model": "KG-MHE-309S",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Warehouse & Industrial"
    ],
    "price": 67660,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/mhe_scissor_ball.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Material Handling Equipment",
      "Variants": "2 configurations",
      "Price Range": "₹67,660 – ₹71,590",
      "GST": "18% (HSN 8427 / 8716)",
      "Single Scissor (MHE-309S)": "₹67,660 (KG-MHE-309S)",
      "Double Scissor (MHE-309D)": "₹71,590 (KG-MHE-309D)"
    },
    "features": [
      "Commercial-grade steel construction for warehouse, mandi & agri-processing floors",
      "Multiple capacities / fork dimensions available on quotation",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Warehouse & cold-storage pallet movement",
      "Agro-processing plant & FPO godowns",
      "Factory & drum handling operations"
    ],
    "benefits": [
      "Reduces manual lifting fatigue and speeds dispatch loading",
      "Verified 25% gross margin retail floor with bulk dealer pricing on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8427",
    "gst": 18
  },
  {
    "slug": "kg-mhe-battery-scissor-trolley",
    "category": "material-handling-equipment",
    "name": "KrishiGears Battery Operated Scissor Lift Trolley",
    "model": "KG-MHE-310",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Warehouse & Industrial"
    ],
    "price": 136100,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/mhe_battery_scissor.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Material Handling Equipment",
      "Variants": "4 configurations",
      "Price Range": "₹136,100 – ₹188,800",
      "GST": "18% (HSN 8427 / 8716)",
      "500 Kg 2000mm (MHE-310)": "₹136,100 (KG-MHE-310)",
      "500 Kg 3000mm (MHE-311)": "₹155,290 (KG-MHE-311)",
      "500 Kg 3000mm w/ Railing": "₹188,800 (KG-MHE-310R)",
      "1000 Kg 1700mm (MHE-312)": "₹171,500 (KG-MHE-312)"
    },
    "features": [
      "Commercial-grade steel construction for warehouse, mandi & agri-processing floors",
      "Multiple capacities / fork dimensions available on quotation",
      "18% GST invoice and Pan-India dispatch from KrishiGears"
    ],
    "applications": [
      "Warehouse & cold-storage pallet movement",
      "Agro-processing plant & FPO godowns",
      "Factory & drum handling operations"
    ],
    "benefits": [
      "Reduces manual lifting fatigue and speeds dispatch loading",
      "Verified 25% gross margin retail floor with bulk dealer pricing on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8427",
    "gst": 18
  },
  {
    "slug": "kg-fp-fully-automatic-domestic-flour-mill-1hp-2hp",
    "category": "food-processing-machinery",
    "name": "KrishiGears Fully Automatic Domestic Flour Mill (1HP / 2HP)",
    "model": "KG-FP-01",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 14790,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-00.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "11 variants",
      "Price Range": "₹14,790 – ₹25,810",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "1HP Discover 8\"x4\"": "₹14,790 (KG-FP-01-01)",
      "1HP Semi Modular 8\"x4\"": "₹15,580 (KG-FP-01-02)",
      "1HP Galaxy 8\"x4\"": "₹16,210 (KG-FP-01-03)",
      "1HP Fortune 8\"x4\"": "₹17,620 (KG-FP-01-04)",
      "1HP Wood King 8\"x4\"": "₹17,780 (KG-FP-01-05)",
      "1HP Kitchen King 8\"x4\"": "₹17,940 (KG-FP-01-06)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-ss-pulveriser-machine-2hp-3hp",
    "category": "food-processing-machinery",
    "name": "KrishiGears SS Pulveriser Machine (2HP / 3HP)",
    "model": "KG-FP-02",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 15890,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-01.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "6 variants",
      "Price Range": "₹15,890 – ₹28,950",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "2HP Pulveriser Fully Auto 10\"x4\"": "₹16,370 (KG-FP-02-01)",
      "3HP Pulveriser Fully Auto 10\"x5\"": "₹21,720 (KG-FP-02-02)",
      "2HP Pulveriser Semi Auto 10\"x4\"": "₹15,890 (KG-FP-02-03)",
      "3HP Pulveriser Semi Auto 10\"x5\"": "₹21,400 (KG-FP-02-04)",
      "Packbody 10\"x5\"": "₹24,860 (KG-FP-02-05)",
      "3HP Pulveriser Semi Auto Deluxe Sh": "₹28,950 (KG-FP-02-06)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-commercial-jumbo-pulveriser-2hp-7-5hp",
    "category": "food-processing-machinery",
    "name": "KrishiGears Commercial Jumbo Pulveriser (2HP–7.5HP)",
    "model": "KG-FP-03",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 24080,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-02.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "9 variants",
      "Price Range": "₹24,080 – ₹95,820",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "2HP Pulveriser 10\"x4\"": "₹24,080 (KG-FP-03-01)",
      "3HP Pulveriser 10\"x5\"": "₹27,220 (KG-FP-03-02)",
      "3HP Pulveriser 10\"x6\"": "₹28,800 (KG-FP-03-03)",
      "3HP Pulveriser Deluxe 12\"x6\"": "₹35,560 (KG-FP-03-04)",
      "5HP Pulveriser - Single Phase 12\"x": "₹52,870 (KG-FP-03-05)",
      "5HP Pulveriser - Three Phase 12\"x6": "₹52,870 (KG-FP-03-06)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-ms-body-pulveriser-machine-2hp-3hp",
    "category": "food-processing-machinery",
    "name": "KrishiGears MS Body Pulveriser Machine (2HP / 3HP)",
    "model": "KG-FP-04",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 18100,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-03.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "4 variants",
      "Price Range": "₹18,100 – ₹38,080",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "2HP MS Pulveriser 10\"x4\"": "₹18,100 (KG-FP-04-01)",
      "3HP MS Pulveriser 10\"x5\"": "₹23,130 (KG-FP-04-02)",
      "3HP MS Pulveriser 10\"x6\"": "₹31,470 (KG-FP-04-03)",
      "3HP MS Pulveriser Deluxe 10\"x8\"": "₹38,080 (KG-FP-04-04)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-pulveriser-machine-without-motor-ci-aluminium",
    "category": "food-processing-machinery",
    "name": "KrishiGears Pulveriser Machine Without Motor (CI / Aluminium)",
    "model": "KG-FP-05",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 14160,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-04.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "7 variants",
      "Price Range": "₹14,160 – ₹46,420",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "Pulveriser Without Motor 10\"x4\" CI": "₹15,740 (KG-FP-05-01)",
      "Pulveriser Without Motor 12\"x5\" CI": "₹20,770 (KG-FP-05-02)",
      "Chamber 14\"x7\" & 6\"x3\" CI": "₹46,420 (KG-FP-05-03)",
      "Pulveriser Without Motor 10\"x5\" Al": "₹14,160 (KG-FP-05-04)",
      "Pulveriser Without Motor 10\"x6\" Al": "₹15,740 (KG-FP-05-05)",
      "Pulveriser Without Motor SS Hopper": "₹14,950 (KG-FP-05-06)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-3hp-blower-pulveriser-10x5",
    "category": "food-processing-machinery",
    "name": "KrishiGears 3HP Blower Pulveriser (10x5)",
    "model": "KG-FP-06",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 51290,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-05.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹51,290",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "3HP Blower Pulveriser 10\"x5\"": "₹51,290 (KG-FP-06-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-table-top-flour-mill-square-1hp-2hp",
    "category": "food-processing-machinery",
    "name": "KrishiGears Table Top Flour Mill – Square (1HP–2HP)",
    "model": "KG-FP-07",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 11490,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-06.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "3 variants",
      "Price Range": "₹11,490 – ₹16,680",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "Table Top Flourmill 1HP 6 Inch": "₹11,490 (KG-FP-07-01)",
      "Table Top Flourmill 1.25HP 6 Inch": "₹12,590 (KG-FP-07-02)",
      "Table Top Flourmill 2HP 6 Inch": "₹16,680 (KG-FP-07-03)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-flour-mixing-dough-kneader-gear-box-type",
    "category": "food-processing-machinery",
    "name": "KrishiGears Flour Mixing / Dough Kneader – Gear Box Type",
    "model": "KG-FP-08",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 9130,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-07.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "4 variants",
      "Price Range": "₹9,130 – ₹31,000",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "2Kg Dough Kneader 0.25HP": "₹9,130 (KG-FP-08-01)",
      "5Kg Dough Kneader 0.5HP": "₹17,310 (KG-FP-08-02)",
      "10Kg Dough Kneader 1HP": "₹29,740 (KG-FP-08-03)",
      "15Kg Dough Kneader 1HP": "₹31,000 (KG-FP-08-04)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-flour-mixing-dough-kneader-v-belt-type",
    "category": "food-processing-machinery",
    "name": "KrishiGears Flour Mixing / Dough Kneader – V-Belt Type",
    "model": "KG-FP-09",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 31470,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-08.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "5 variants",
      "Price Range": "₹31,470 – ₹89,680",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "10Kg Dough Kneader 1HP": "₹31,470 (KG-FP-09-01)",
      "15Kg Dough Kneader 1HP": "₹33,040 (KG-FP-09-02)",
      "20Kg Dough Kneader 1.5HP": "₹41,380 (KG-FP-09-03)",
      "25Kg Dough Kneader 1.5HP": "₹45,470 (KG-FP-09-04)",
      "50Kg Dough Kneader - Three Phase 3": "₹89,680 (KG-FP-09-05)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-dough-ball-cutting-machine-compressor-type-0-5hp",
    "category": "food-processing-machinery",
    "name": "KrishiGears Dough Ball Cutting Machine – Compressor Type (0.5HP)",
    "model": "KG-FP-10",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 50350,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-09.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹50,350",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "0.5HP 1500 to 2000 Pcs. / Hour 20g": "₹50,350 (KG-FP-10-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-dough-ball-cutting-machine-lever-type-1hp",
    "category": "food-processing-machinery",
    "name": "KrishiGears Dough Ball Cutting Machine – Lever Type (1HP)",
    "model": "KG-FP-11",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 58220,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-10.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹58,220",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "Size : 2-3 Kg 4gm to 80gm": "₹58,220 (KG-FP-11-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-chapati-pressing-machine-without-bhatti-900-1000-pcs-hr",
    "category": "food-processing-machinery",
    "name": "KrishiGears Chapati Pressing Machine Without Bhatti (900–1000 Pcs/Hr)",
    "model": "KG-FP-12",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 66080,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-11.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹66,080",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "Bhatti 900 to 1000 Pcs.": "₹66,080 (KG-FP-12-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-semi-automatic-chapati-machine-900-1000-pcs-hr",
    "category": "food-processing-machinery",
    "name": "KrishiGears Semi-Automatic Chapati Machine (900–1000 Pcs/Hr)",
    "model": "KG-FP-13",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 4720,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-12.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "2 variants",
      "Price Range": "₹4,720 – ₹94,400",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "Semi Automatic Chapati Machine 900": "₹94,400 (KG-FP-13-01)",
      "Stand -": "₹4,720 (KG-FP-13-02)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-automatic-conveyor-chapati-machine-500-2000-pcs-hr",
    "category": "food-processing-machinery",
    "name": "KrishiGears Automatic Conveyor Chapati Machine (500–2000 Pcs/Hr)",
    "model": "KG-FP-14",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 243870,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-13.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "3 variants",
      "Price Range": "₹243,870 – ₹503,470",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "Automatic Chapati Machine - 500 Pc": "₹243,870 (KG-FP-14-01)",
      "Automatic Chapati Machine - 1000 P": "₹267,470 (KG-FP-14-02)",
      "Automatic Chapati Machine - 2000 P": "₹503,470 (KG-FP-14-03)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-commercial-gravy-making-machine-2hp-7-5hp",
    "category": "food-processing-machinery",
    "name": "KrishiGears Commercial Gravy Making Machine (2HP–7.5HP)",
    "model": "KG-FP-15",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 12900,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-14.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "4 variants",
      "Price Range": "₹12,900 – ₹69,230",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "2HP Gravy Machine 6\"x3\"": "₹12,900 (KG-FP-15-01)",
      "3HP Gravy Machine 9\"x4\"": "₹16,210 (KG-FP-15-02)",
      "5HP Gravy Machine 12\"x4\"": "₹31,470 (KG-FP-15-03)",
      "7.5HP Gravy Machine - Three Phase ": "₹69,230 (KG-FP-15-04)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-heavy-duty-mixer-grinder-square-body",
    "category": "food-processing-machinery",
    "name": "KrishiGears Heavy-Duty Mixer Grinder – Square Body",
    "model": "KG-FP-16",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 11650,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-15.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "4 variants",
      "Price Range": "₹11,650 – ₹14,160",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "1.5HP Mixer Grinder 5 Ltr.": "₹11,650 (KG-FP-16-01)",
      "2HP Mixer Grinder 5 Ltr.": "₹12,590 (KG-FP-16-02)",
      "2HP Mixer Grinder 10 Ltr.": "₹13,220 (KG-FP-16-03)",
      "2HP Mixer Grinder - with pipe 10 L": "₹14,160 (KG-FP-16-04)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-heavy-duty-mixer-grinder-tilting-type",
    "category": "food-processing-machinery",
    "name": "KrishiGears Heavy-Duty Mixer Grinder – Tilting Type",
    "model": "KG-FP-17",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 13060,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-16.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "4 variants",
      "Price Range": "₹13,060 – ₹21,720",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "1.5HP Mixer Grinder 5 Ltr.": "₹13,060 (KG-FP-17-01)",
      "2HP Mixer Grinder 5 Ltr.": "₹14,480 (KG-FP-17-02)",
      "2HP Mixer Grinder 10 Ltr.": "₹15,420 (KG-FP-17-03)",
      "3HP Mixer Grinder - with metal dha": "₹21,720 (KG-FP-17-04)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-heavy-duty-mixer-grinder-round-body",
    "category": "food-processing-machinery",
    "name": "KrishiGears Heavy-Duty Mixer Grinder – Round Body",
    "model": "KG-FP-18",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 15420,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-17.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "4 variants",
      "Price Range": "₹15,420 – ₹22,820",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "1.5HP Mixer Grinder 5 Ltr.": "₹15,420 (KG-FP-18-01)",
      "2HP Mixer Grinder 5 Ltr.": "₹16,210 (KG-FP-18-02)",
      "2HP Mixer Grinder 10 Ltr.": "₹17,000 (KG-FP-18-03)",
      "3HP Mixer Grinder 14 Ltr.": "₹22,820 (KG-FP-18-04)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-heavy-duty-mixer-grinder-v-belt-drive",
    "category": "food-processing-machinery",
    "name": "KrishiGears Heavy-Duty Mixer Grinder – V-Belt Drive",
    "model": "KG-FP-19",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 33520,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-18.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "3 variants",
      "Price Range": "₹33,520 – ₹56,640",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "1HP Mixer Grinder 10 Ltr.": "₹33,520 (KG-FP-19-01)",
      "1.5HP Mixer Grinder 15 Ltr.": "₹41,850 (KG-FP-19-02)",
      "2HP Mixer Grinder 20 Ltr.": "₹56,640 (KG-FP-19-03)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-1hp-commercial-vegetable-cutter-8-blades",
    "category": "food-processing-machinery",
    "name": "KrishiGears 1HP Commercial Vegetable Cutter (8 Blades)",
    "model": "KG-FP-20",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 21240,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-19.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹21,240",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "1HP Vegetable Cutter 8 Nos.": "₹21,240 (KG-FP-20-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-2hp-commercial-vegetable-cutter-7-blades",
    "category": "food-processing-machinery",
    "name": "KrishiGears 2HP Commercial Vegetable Cutter (7 Blades)",
    "model": "KG-FP-21",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 53500,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-20.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹53,500",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "2HP Vegetable Cutter 7 Nos.": "₹53,500 (KG-FP-21-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-1hp-deluxe-vegetable-cutter-7-blades",
    "category": "food-processing-machinery",
    "name": "KrishiGears 1HP Deluxe Vegetable Cutter (7 Blades)",
    "model": "KG-FP-22",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 30680,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-21.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹30,680",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "1HP Vegetable Cutter - Deluxe 7 No": "₹30,680 (KG-FP-22-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-1hp-vegetable-chopper-machine-40-50-kg-hr",
    "category": "food-processing-machinery",
    "name": "KrishiGears 1HP Vegetable Chopper Machine (40–50 Kg/Hr)",
    "model": "KG-FP-23",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 14950,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-22.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹14,950",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "1HP Vegetable Chopper Machine 40-5": "₹14,950 (KG-FP-23-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-1hp-kadukas-machine-slice-shred",
    "category": "food-processing-machinery",
    "name": "KrishiGears 1HP Kadukas Machine (Slice & Shred)",
    "model": "KG-FP-24",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 15740,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-23.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹15,740",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "1HP Kadukas Machine 2 (Slice & Shr": "₹15,740 (KG-FP-24-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-hand-operated-chilli-cutter-ss-ms",
    "category": "food-processing-machinery",
    "name": "KrishiGears Hand Operated Chilli Cutter (SS/MS)",
    "model": "KG-FP-25",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 6610,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-24.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹6,610",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "Hand Operated Chilli Cutter S.S. &": "₹6,610 (KG-FP-25-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-electric-chilli-onion-cutting-machine-1hp-2hp",
    "category": "food-processing-machinery",
    "name": "KrishiGears Electric Chilli & Onion Cutting Machine (1HP / 2HP)",
    "model": "KG-FP-26",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 11170,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-25.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "2 variants",
      "Price Range": "₹11,170 – ₹20,770",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "1HP Chilli Cutter 6.5\"x3.5\"": "₹11,170 (KG-FP-26-01)",
      "2HP Chilli Cutter 8\"x4\"": "₹20,770 (KG-FP-26-02)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-kadukas-bhuka-laddu-crusher-1hp-with-motor-stand",
    "category": "food-processing-machinery",
    "name": "KrishiGears Kadukas Bhuka / Laddu Crusher (1HP with Motor & Stand)",
    "model": "KG-FP-27",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 20770,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-26.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹20,770",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "Bhuka Machine With Motor & Stand 1": "₹20,770 (KG-FP-27-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-kadukas-bhuka-laddu-crusher-without-motor",
    "category": "food-processing-machinery",
    "name": "KrishiGears Kadukas Bhuka / Laddu Crusher (Without Motor)",
    "model": "KG-FP-28",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 6610,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-27.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹6,610",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "Bhuka Machine Without Motor & Stan": "₹6,610 (KG-FP-28-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-1hp-cabbage-cutting-machine-14-in-drum",
    "category": "food-processing-machinery",
    "name": "KrishiGears 1HP Cabbage Cutting Machine (14 in Drum)",
    "model": "KG-FP-29",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 24390,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-28.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹24,390",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "1HP Cabbage Cutting Machine DIA 14": "₹24,390 (KG-FP-29-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-0-5hp-onion-slicer-machine-100-150-kg-hr",
    "category": "food-processing-machinery",
    "name": "KrishiGears 0.5HP Onion Slicer Machine (100–150 Kg/Hr)",
    "model": "KG-FP-30",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 15740,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-29.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹15,740",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "0.5HP Onion Slicer Machine 100-150": "₹15,740 (KG-FP-30-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-32-no-chutney-keema-machine",
    "category": "food-processing-machinery",
    "name": "KrishiGears 32 No. Chutney / Keema Machine",
    "model": "KG-FP-31",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 7240,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-30.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "2 variants",
      "Price Range": "₹7,240 – ₹19,200",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "1HP Keema Machine Box/Stand": "₹19,200 (KG-FP-31-01)",
      "Keema Machine - Without Motor -": "₹7,240 (KG-FP-31-02)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-besan-mixing-machine-10-15-20-kg",
    "category": "food-processing-machinery",
    "name": "KrishiGears Besan Mixing Machine (10 / 15 / 20 Kg)",
    "model": "KG-FP-32",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 33830,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-31.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "3 variants",
      "Price Range": "₹33,830 – ₹41,700",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "10Kg Besan Mixing Machine 1HP": "₹33,830 (KG-FP-32-01)",
      "15Kg Besan Mixing Machine 1HP": "₹37,760 (KG-FP-32-02)",
      "20Kg Besan Mixing Machine 1.5HP": "₹41,700 (KG-FP-32-03)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-namkeen-farshan-making-machine",
    "category": "food-processing-machinery",
    "name": "KrishiGears Namkeen / Farshan Making Machine",
    "model": "KG-FP-33",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 23600,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-32.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "3 variants",
      "Price Range": "₹23,600 – ₹53,500",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "7\" Namkeen Machine 0.5HP": "₹23,600 (KG-FP-33-01)",
      "9\" Namkeen Machine 1HP": "₹25,960 (KG-FP-33-02)",
      "10\" Namkeen Machine 1.5HP": "₹53,500 (KG-FP-33-03)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-0-25hp-fafda-making-machine",
    "category": "food-processing-machinery",
    "name": "KrishiGears 0.25HP Fafda Making Machine",
    "model": "KG-FP-34",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 24080,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-33.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹24,080",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "0.25HP Fafda Making Machine 152x70": "₹24,080 (KG-FP-34-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-1-5hp-nylon-sev-machine-20-jali",
    "category": "food-processing-machinery",
    "name": "KrishiGears 1.5HP Nylon Sev Machine (20 Jali)",
    "model": "KG-FP-35",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 92830,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-34.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹92,830",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "1.5HP Nylon Sev Machine 20 Nos.": "₹92,830 (KG-FP-35-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-commercial-potato-peeler-machine-10-25-kg",
    "category": "food-processing-machinery",
    "name": "KrishiGears Commercial Potato Peeler Machine (10–25 Kg)",
    "model": "KG-FP-36",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 21240,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-35.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "4 variants",
      "Price Range": "₹21,240 – ₹40,440",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "10Kg Potato Peeler - 1HP 14x13 Inc": "₹21,240 (KG-FP-36-01)",
      "15Kg Potato Peeler - 1HP 15.5x15 I": "₹27,380 (KG-FP-36-02)",
      "20Kg Potato Peeler 1.5HP 15.5x18 I": "₹32,260 (KG-FP-36-03)",
      "25Kg Potato Peeler 1.5HP 17x20 Inc": "₹40,440 (KG-FP-36-04)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-0-5hp-potato-slicer-machine",
    "category": "food-processing-machinery",
    "name": "KrishiGears 0.5HP Potato Slicer Machine",
    "model": "KG-FP-37",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 28320,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-36.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹28,320",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "0.5HP Potato Slicer Machine 3": "₹28,320 (KG-FP-37-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-1hp-banana-slicer-machine",
    "category": "food-processing-machinery",
    "name": "KrishiGears 1HP Banana Slicer Machine",
    "model": "KG-FP-38",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 28320,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-37.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹28,320",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "1HP Banana Slicer Machine 3": "₹28,320 (KG-FP-38-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-10kg-regular-oil-dryer-deoiler-1hp",
    "category": "food-processing-machinery",
    "name": "KrishiGears 10Kg Regular Oil Dryer / Deoiler (1HP)",
    "model": "KG-FP-39",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 29900,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-38.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹29,900",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "10Kg Reguler Dryer Machine - 1HP 1": "₹29,900 (KG-FP-39-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-tilting-oil-dryer-deoiler-15-30-kg",
    "category": "food-processing-machinery",
    "name": "KrishiGears Tilting Oil Dryer / Deoiler (15 / 30 Kg)",
    "model": "KG-FP-40",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 34620,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-39.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "2 variants",
      "Price Range": "₹34,620 – ₹49,560",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "15Kg Tilting Dryer Machine - 1HP 1": "₹34,620 (KG-FP-40-01)",
      "30Kg Tilting Dryer Machine - 1.5HP": "₹49,560 (KG-FP-40-02)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-manual-french-fry-cutter-casting-body",
    "category": "food-processing-machinery",
    "name": "KrishiGears Manual French Fry Cutter (Casting Body)",
    "model": "KG-FP-41",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 3620,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-40.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹3,620",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "Casting Body - French Fry Cutter 7": "₹3,620 (KG-FP-41-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-manual-french-fry-cutter-plastic-die",
    "category": "food-processing-machinery",
    "name": "KrishiGears Manual French Fry Cutter (Plastic Die)",
    "model": "KG-FP-42",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 2520,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-41.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹2,520",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "Plastic Die - French Fry Cutter 7m": "₹2,520 (KG-FP-42-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-electric-auto-french-fries-cutter",
    "category": "food-processing-machinery",
    "name": "KrishiGears Electric Auto French Fries Cutter",
    "model": "KG-FP-43",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 24390,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-42.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹24,390",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "Box) 7mm / 10mm": "₹24,390 (KG-FP-43-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-manual-potato-chips-cutter-adjustable",
    "category": "food-processing-machinery",
    "name": "KrishiGears Manual Potato Chips Cutter (Adjustable)",
    "model": "KG-FP-44",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 2520,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-43.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "2 variants",
      "Price Range": "₹2,520 – ₹3,940",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "2 Blade - Manual Potato Chips Cutt": "₹2,520 (KG-FP-44-01)",
      "3 Blade - Manual Potato Chips Cutt": "₹3,940 (KG-FP-44-02)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-namkeen-masala-mixer-machine-1-5-5-ft",
    "category": "food-processing-machinery",
    "name": "KrishiGears Namkeen / Masala Mixer Machine (1.5–5 Ft)",
    "model": "KG-FP-45",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 30530,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-44.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "4 variants",
      "Price Range": "₹30,530 – ₹94,400",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "1.5 Feet Masala/Namkeen Mixer Mach": "₹30,530 (KG-FP-45-01)",
      "2 Feet Masala/Namkeen Mixer Machin": "₹36,980 (KG-FP-45-02)",
      "3 Feet Masala/Namkeen Mixer Machin": "₹72,380 (KG-FP-45-03)",
      "5 Feet Masala/Namkeen Mixer Machin": "₹94,400 (KG-FP-45-04)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-0-5hp-pan-coating-flavoring-machine-20-in",
    "category": "food-processing-machinery",
    "name": "KrishiGears 0.5HP Pan Coating / Flavoring Machine (20 in)",
    "model": "KG-FP-46",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 42480,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-45.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹42,480",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "0.5HP Pan Coating - Tilting (20 In": "₹42,480 (KG-FP-46-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-1hp-pan-coating-flavoring-machine-24-27-in",
    "category": "food-processing-machinery",
    "name": "KrishiGears 1HP Pan Coating / Flavoring Machine (24 / 27 in)",
    "model": "KG-FP-47",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 49560,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-46.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "2 variants",
      "Price Range": "₹49,560 – ₹62,940",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "1HP Pan Coating - Tilting (24 Inch": "₹49,560 (KG-FP-47-01)",
      "1HP Pan Coating - Square (27 Inch)": "₹62,940 (KG-FP-47-02)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-electric-kadai-table-top-12-15-ltr",
    "category": "food-processing-machinery",
    "name": "KrishiGears Electric Kadai – Table Top (12 / 15 Ltr)",
    "model": "KG-FP-48",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 11490,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-47.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "2 variants",
      "Price Range": "₹11,490 – ₹14,160",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "12 Ltr. Electric Kadai - Table Top": "₹11,490 (KG-FP-48-01)",
      "15 Ltr. Electric Kadai - Table Top": "₹14,160 (KG-FP-48-02)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-electric-kadai-stand-type-12-30-ltr",
    "category": "food-processing-machinery",
    "name": "KrishiGears Electric Kadai – Stand Type (12–30 Ltr)",
    "model": "KG-FP-49",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 23920,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-48.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "4 variants",
      "Price Range": "₹23,920 – ₹36,190",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "12 Ltr. Electric Kadai - Stand Typ": "₹23,920 (KG-FP-49-01)",
      "15 Ltr. Electric Kadai - Stand Typ": "₹27,220 (KG-FP-49-02)",
      "20 Ltr. Electric Kadai - Stand Typ": "₹28,800 (KG-FP-49-03)",
      "30 Ltr. Electric Kadai - Stand Typ": "₹36,190 (KG-FP-49-04)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-electric-kadai-batch-fryer-30-100-ltr",
    "category": "food-processing-machinery",
    "name": "KrishiGears Electric Kadai Batch Fryer (30–100 Ltr)",
    "model": "KG-FP-50",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 51920,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-49.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "4 variants",
      "Price Range": "₹51,920 – ₹102,270",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "30 Ltr. Electric Kadai - Batch Fry": "₹51,920 (KG-FP-50-01)",
      "50 Ltr. Electric Kadai - Batch Fry": "₹70,800 (KG-FP-50-02)",
      "75 Ltr. Electric Kadai - Batch Fry": "₹84,960 (KG-FP-50-03)",
      "100 Ltr. Electric Kadai - Batch Fr": "₹102,270 (KG-FP-50-04)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-ss-chula-stock-pot-burner",
    "category": "food-processing-machinery",
    "name": "KrishiGears SS Chula / Stock Pot Burner",
    "model": "KG-FP-51",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 16520,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-50.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "3 variants",
      "Price Range": "₹16,520 – ₹37,290",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "SS Chula - Single Burner": "₹16,520 (KG-FP-51-01)",
      "SS Chula - Double Burner": "₹25,650 (KG-FP-51-02)",
      "SS Chula - Three Burner": "₹37,290 (KG-FP-51-03)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-round-bowl-bain-marie-4-12-bowl",
    "category": "food-processing-machinery",
    "name": "KrishiGears Round Bowl Bain Marie (4–12 Bowl)",
    "model": "KG-FP-52",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 20770,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-51.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "5 variants",
      "Price Range": "₹20,770 – ₹37,130",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "4 Bowl Bain Marie": "₹20,770 (KG-FP-52-01)",
      "6 Bowl Bain Marie": "₹26,440 (KG-FP-52-02)",
      "8 Bowl Bain Marie": "₹32,260 (KG-FP-52-03)",
      "10 Bowl Bain Marie": "₹36,980 (KG-FP-52-04)",
      "12 Bowl Bain Marie": "₹37,130 (KG-FP-52-05)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-0-25hp-samosa-patti-machine",
    "category": "food-processing-machinery",
    "name": "KrishiGears 0.25HP Samosa Patti Machine",
    "model": "KG-FP-53",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 26750,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-52.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹26,750",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "0.25HP Samosa Patti Machine (Rolle": "₹26,750 (KG-FP-53-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-1-5hp-2-worm-dough-sheet-machine-8-in",
    "category": "food-processing-machinery",
    "name": "KrishiGears 1.5HP 2-Worm Dough Sheet Machine (8 in)",
    "model": "KG-FP-54",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 49560,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-53.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹49,560",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "2 Worm Sheet Machine - 1.5HP 8 Inc": "₹49,560 (KG-FP-54-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-2-in-1-dough-kneader-sheeter-1-5hp",
    "category": "food-processing-machinery",
    "name": "KrishiGears 2-in-1 Dough Kneader & Sheeter (1.5HP)",
    "model": "KG-FP-55",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 64510,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-54.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹64,510",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "(Bowl Size : 2-3Kg) 8 Inch x 12 mm": "₹64,510 (KG-FP-55-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-manual-manchurian-gota-making-machine",
    "category": "food-processing-machinery",
    "name": "KrishiGears Manual Manchurian (Gota) Making Machine",
    "model": "KG-FP-56",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 11800,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-55.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹11,800",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "Manchurian (Gota) Making Machine 5": "₹11,800 (KG-FP-56-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-0-5hp-automatic-manchurian-machine",
    "category": "food-processing-machinery",
    "name": "KrishiGears 0.5HP Automatic Manchurian Machine",
    "model": "KG-FP-57",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 58220,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-56.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹58,220",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "0.5HP Automatic Manchurian Machine": "₹58,220 (KG-FP-57-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-400w-cold-press-oil-expeller-0-25hp",
    "category": "food-processing-machinery",
    "name": "KrishiGears 400W Cold Press Oil Expeller (0.25HP)",
    "model": "KG-FP-58",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 17940,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-57.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹17,940",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "400 Watt Oil Expeller 0.25HP": "₹17,940 (KG-FP-58-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-commercial-oil-expeller-600w-1600w",
    "category": "food-processing-machinery",
    "name": "KrishiGears Commercial Oil Expeller (600W / 1600W)",
    "model": "KG-FP-59",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 24080,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-58.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "2 variants",
      "Price Range": "₹24,080 – ₹56,640",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "600 Watt Oil Expeller 0.5HP": "₹24,080 (KG-FP-59-01)",
      "1600 Watt Oil Expeller 1HP": "₹56,640 (KG-FP-59-02)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-commercial-sandwich-griller",
    "category": "food-processing-machinery",
    "name": "KrishiGears Commercial Sandwich Griller",
    "model": "KG-FP-60",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 8970,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-59.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "2 variants",
      "Price Range": "₹8,970 – ₹14,160",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "Sandwich Griller - Single 11\"x11\"": "₹8,970 (KG-FP-60-01)",
      "Sandwich Griller - Jumbo 16\"x16\"": "₹14,160 (KG-FP-60-02)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-commercial-sandwich-toaster",
    "category": "food-processing-machinery",
    "name": "KrishiGears Commercial Sandwich Toaster",
    "model": "KG-FP-61",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 10230,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-60.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹10,230",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "Sandwich Toaster 11\"x12\"": "₹10,230 (KG-FP-61-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-electric-pizza-oven-4-8-pizza",
    "category": "food-processing-machinery",
    "name": "KrishiGears Electric Pizza Oven (4–8 Pizza)",
    "model": "KG-FP-62",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 9920,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-61.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "4 variants",
      "Price Range": "₹9,920 – ₹22,340",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "10x16 Pizza Oven 4 Pizza": "₹9,920 (KG-FP-62-01)",
      "12x18 Pizza Oven 6 Pizza": "₹15,740 (KG-FP-62-02)",
      "18x18 Pizza Oven 8 Pizza": "₹20,770 (KG-FP-62-03)",
      "13x25 Pizza Oven - Jumbo 4 Pizza": "₹22,340 (KG-FP-62-04)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-instant-masala-grinder-400g-3000g",
    "category": "food-processing-machinery",
    "name": "KrishiGears Instant Masala Grinder (400g–3000g)",
    "model": "KG-FP-63",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 11330,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-62.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "5 variants",
      "Price Range": "₹11,330 – ₹24,390",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "400 Gram - Instant Masala Grinder ": "₹11,330 (KG-FP-63-01)",
      "500 Gram - Instant Masala Grinder ": "₹12,430 (KG-FP-63-02)",
      "1000 Gram - Instant Masala Grinder": "₹15,740 (KG-FP-63-03)",
      "2000 Gram - Instant Masala Grinder": "₹17,310 (KG-FP-63-04)",
      "3000 Gram - Instant Masala Grinder": "₹24,390 (KG-FP-63-05)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-commercial-masala-grinder-garlic-peeler",
    "category": "food-processing-machinery",
    "name": "KrishiGears Commercial Masala Grinder & Garlic Peeler",
    "model": "KG-FP-64",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 12280,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-63.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "2 variants",
      "Price Range": "₹12,280 – ₹53,500",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "3HP Masala Grinder 12\"x5\"": "₹53,500 (KG-FP-64-01)",
      "0.25HP Garlic Peeler": "₹12,280 (KG-FP-64-02)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-ss-idly-steamer-6-12-tray",
    "category": "food-processing-machinery",
    "name": "KrishiGears SS Idly Steamer (6–12 Tray)",
    "model": "KG-FP-65",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 30530,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-64.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "4 variants",
      "Price Range": "₹30,530 – ₹38,710",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "6 Tray Idly Steamer 14\"x18\"": "₹30,530 (KG-FP-65-01)",
      "8 Tray Idly Steamer 14\"x18\"": "₹33,830 (KG-FP-65-02)",
      "10 Tray Idly Steamer 14\"x18\"": "₹37,130 (KG-FP-65-03)",
      "12 Tray Idly Steamer 14\"x18\"": "₹38,710 (KG-FP-65-04)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-ss-khaman-dhokla-steamer-6-12-tray",
    "category": "food-processing-machinery",
    "name": "KrishiGears SS Khaman Dhokla Steamer (6–12 Tray)",
    "model": "KG-FP-66",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 32260,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-65.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "4 variants",
      "Price Range": "₹32,260 – ₹41,700",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "6 Tray Khaman Steamer 14\"x18\"x2.5\"": "₹32,260 (KG-FP-66-01)",
      "8 Tray Khaman Steamer 14\"x18\"x2.5\"": "₹37,130 (KG-FP-66-02)",
      "10 Tray Khaman Steamer 14\"x18\"x2.5": "₹39,340 (KG-FP-66-03)",
      "12 Tray Khaman Steamer 14\"x18\"x2.5": "₹41,700 (KG-FP-66-04)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-khichiya-making-machine-5-50-kg",
    "category": "food-processing-machinery",
    "name": "KrishiGears Khichiya Making Machine (5–50 Kg)",
    "model": "KG-FP-67",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 39340,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-66.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "6 variants",
      "Price Range": "₹39,340 – ₹113,280",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "5Kg Khichiya Machine - 0.5HP": "₹39,340 (KG-FP-67-01)",
      "10Kg Khichiya Machine - 1HP": "₹45,470 (KG-FP-67-02)",
      "15Kg Khichiya Machine - 1HP": "₹47,200 (KG-FP-67-03)",
      "20Kg Khichiya Machine - 1.5HP": "₹52,710 (KG-FP-67-04)",
      "30Kg Khichiya Machine - 2HP": "₹60,260 (KG-FP-67-05)",
      "50Kg Khichiya Machine - 3HP (Three": "₹113,280 (KG-FP-67-06)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-0-5hp-papad-rolling-machine",
    "category": "food-processing-machinery",
    "name": "KrishiGears 0.5HP Papad Rolling Machine",
    "model": "KG-FP-68",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 25180,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-67.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹25,180",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "0.5HP Papad Rolling Machine 50-60 ": "₹25,180 (KG-FP-68-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-commercial-multi-juicer-machine",
    "category": "food-processing-machinery",
    "name": "KrishiGears Commercial Multi Juicer Machine",
    "model": "KG-FP-69",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 11170,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-68.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "3 variants",
      "Price Range": "₹11,170 – ₹17,780",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "0.25HP Multi Juicer - Small 2 Glas": "₹11,170 (KG-FP-69-01)",
      "0.5HP Multi Juicer - Medium 4 Glas": "₹14,790 (KG-FP-69-02)",
      "1HP Multi Juicer - Big 8 Glass/Bat": "₹17,780 (KG-FP-69-03)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-0-5hp-orange-juicer-machine",
    "category": "food-processing-machinery",
    "name": "KrishiGears 0.5HP Orange Juicer Machine",
    "model": "KG-FP-70",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 19670,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-69.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹19,670",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "0.5HP Orange Juicer Machine Alumin": "₹19,670 (KG-FP-70-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-electric-sugarcane-juicer-1-5hp-ss-304",
    "category": "food-processing-machinery",
    "name": "KrishiGears Electric Sugarcane Juicer (1.5HP, SS 304)",
    "model": "KG-FP-71",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 34620,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-70.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "2 variants",
      "Price Range": "₹34,620 – ₹37,760",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "1.5HP Sugarcane Juicer - Shakti Th": "₹34,620 (KG-FP-71-01)",
      "1.5HP Sugarcane Juicer - Maha Shak": "₹37,760 (KG-FP-71-02)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-petrol-sugarcane-juicer-machine-ss-304",
    "category": "food-processing-machinery",
    "name": "KrishiGears Petrol Sugarcane Juicer Machine (SS 304)",
    "model": "KG-FP-72",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 26750,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-71.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹26,750",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "Fuel Consumption 1 Ltr. per hour D": "₹26,750 (KG-FP-72-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-commercial-mango-pulp-machine-50-1000-kg",
    "category": "food-processing-machinery",
    "name": "KrishiGears Commercial Mango Pulp Machine (50–1000 Kg)",
    "model": "KG-FP-73",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 42010,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-72.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "4 variants",
      "Price Range": "₹42,010 – ₹198,240",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "50Kg Mango Pulp - Small 1HP": "₹42,010 (KG-FP-73-01)",
      "200Kg Mango Pulp - Medium 1.5HP": "₹60,580 (KG-FP-73-02)",
      "400Kg Mango Pulp - Jumbo 1.5HP": "₹77,100 (KG-FP-73-03)",
      "1000Kg Mango Pulp - Jumbo 1.5HP": "₹198,240 (KG-FP-73-04)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-1hp-coconut-scraper-machine",
    "category": "food-processing-machinery",
    "name": "KrishiGears 1HP Coconut Scraper Machine",
    "model": "KG-FP-74",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 10860,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-73.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹10,860",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "1HP Coconut Scraper 10-15 Kg": "₹10,860 (KG-FP-74-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-0-25hp-dry-fruit-tukda-machine",
    "category": "food-processing-machinery",
    "name": "KrishiGears 0.25HP Dry Fruit Tukda Machine",
    "model": "KG-FP-75",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 22340,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-74.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹22,340",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "0.25HP Dry Fruit Tukda 30-35 Kg": "₹22,340 (KG-FP-75-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-1hp-dry-fruit-chips-powder-machine",
    "category": "food-processing-machinery",
    "name": "KrishiGears 1HP Dry Fruit Chips & Powder Machine",
    "model": "KG-FP-76",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 21400,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-75.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹21,400",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "1HP Dry Fruit Chips & Powder Machi": "₹21,400 (KG-FP-76-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-1hp-wet-dal-kaju-paste-machine",
    "category": "food-processing-machinery",
    "name": "KrishiGears 1HP Wet Dal / Kaju Paste Machine",
    "model": "KG-FP-77",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 21240,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-76.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹21,240",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "1HP Wet Dal / Kaju Paste Machine 3": "₹21,240 (KG-FP-77-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-mawa-khoya-machine-55-110-ltr",
    "category": "food-processing-machinery",
    "name": "KrishiGears Mawa Khoya Machine (55 / 110 Ltr)",
    "model": "KG-FP-78",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 92520,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-77.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "2 variants",
      "Price Range": "₹92,520 – ₹108,250",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "55 Ltr. Mawa Khoya Machine 0.5HP": "₹92,520 (KG-FP-78-01)",
      "110 Ltr. Mawa Khoya Machine 1HP": "₹108,250 (KG-FP-78-02)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-tilting-mawa-khoya-machine-55-110-ltr",
    "category": "food-processing-machinery",
    "name": "KrishiGears Tilting Mawa Khoya Machine (55 / 110 Ltr)",
    "model": "KG-FP-79",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 100700,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-78.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "2 variants",
      "Price Range": "₹100,700 – ₹116,430",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "55 Ltr. Mawa Khoya Machine - Tilti": "₹100,700 (KG-FP-79-01)",
      "110 Ltr. Mawa Khoya Machine - Tilt": "₹116,430 (KG-FP-79-02)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-1-5hp-kaju-musti-machine-28-in",
    "category": "food-processing-machinery",
    "name": "KrishiGears 1.5HP Kaju Musti Machine (28 in)",
    "model": "KG-FP-80",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 78670,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-79.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹78,670",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "1.5HP Kaju Musti Machine 28 Inch": "₹78,670 (KG-FP-80-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-commercial-halwa-machine-2-4-ft",
    "category": "food-processing-machinery",
    "name": "KrishiGears Commercial Halwa Machine (2–4 Ft)",
    "model": "KG-FP-81",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 138460,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-80.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "3 variants",
      "Price Range": "₹138,460 – ₹223,420",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "2 Feet Halwa Machine 0.5HP": "₹138,460 (KG-FP-81-01)",
      "3 Feet Halwa Machine 1HP": "₹163,630 (KG-FP-81-02)",
      "4 Feet Halwa Machine 2HP": "₹223,420 (KG-FP-81-03)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-1-5hp-besan-laddu-machine",
    "category": "food-processing-machinery",
    "name": "KrishiGears 1.5HP Besan Laddu Machine",
    "model": "KG-FP-82",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 165200,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-81.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹165,200",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "1.5HP Besan Laddu Machine 40 to 45": "₹165,200 (KG-FP-82-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-automatic-gulab-jamun-machine",
    "category": "food-processing-machinery",
    "name": "KrishiGears Automatic Gulab Jamun Machine",
    "model": "KG-FP-83",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 324110,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-82.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹324,110",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "Three (1HP, 120v, 180v) 5 to 60 Gr": "₹324,110 (KG-FP-83-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-3-blade-ss-salad-cutting-machine",
    "category": "food-processing-machinery",
    "name": "KrishiGears 3-Blade SS Salad Cutting Machine",
    "model": "KG-FP-84",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 3310,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-83.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹3,310",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "Salad Cutting Machine - 3 Blade St": "₹3,310 (KG-FP-84-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-commercial-soup-pot-black-ms-body-10-ltr",
    "category": "food-processing-machinery",
    "name": "KrishiGears Commercial Soup Pot – Black MS Body (10 Ltr)",
    "model": "KG-FP-85",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 3940,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-84.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹3,940",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "Black MS Body 10 Ltr.": "₹3,940 (KG-FP-85-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-commercial-soup-pot-ss-body-10-ltr",
    "category": "food-processing-machinery",
    "name": "KrishiGears Commercial Soup Pot – SS Body (10 Ltr)",
    "model": "KG-FP-86",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 6300,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-85.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹6,300",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "Steel Body 10 Ltr.": "₹6,300 (KG-FP-86-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-commercial-popcorn-machine-ss-body",
    "category": "food-processing-machinery",
    "name": "KrishiGears Commercial Popcorn Machine – SS Body",
    "model": "KG-FP-87",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 15580,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-86.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹15,580",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "SS Body 250 Gram": "₹15,580 (KG-FP-87-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-commercial-popcorn-machine-ms-body",
    "category": "food-processing-machinery",
    "name": "KrishiGears Commercial Popcorn Machine – MS Body",
    "model": "KG-FP-88",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 17000,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-87.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹17,000",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "MS Body 250 Gram": "₹17,000 (KG-FP-88-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-ss-chapati-bhatti",
    "category": "food-processing-machinery",
    "name": "KrishiGears SS Chapati Bhatti",
    "model": "KG-FP-89",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 15740,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-88.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "4 variants",
      "Price Range": "₹15,740 – ₹22,820",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "18\"x36\"x12\"": "₹15,740 (KG-FP-89-01)",
      "18\"x36\"x32\"": "₹17,310 (KG-FP-89-02)",
      "24\"x36\"x12\"": "₹19,670 (KG-FP-89-03)",
      "24\"x36\"x32\"": "₹22,820 (KG-FP-89-04)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-ss-dosa-bhatti",
    "category": "food-processing-machinery",
    "name": "KrishiGears SS Dosa Bhatti",
    "model": "KG-FP-90",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 14950,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-89.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "4 variants",
      "Price Range": "₹14,950 – ₹23,130",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "18\"x36\"x12\"": "₹14,950 (KG-FP-90-01)",
      "18\"x36\"x32\"": "₹16,520 (KG-FP-90-02)",
      "18\"x48\"x12\"": "₹20,770 (KG-FP-90-03)",
      "18\"x48\"x32\"": "₹23,130 (KG-FP-90-04)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-4-ltr-single-electric-deep-fryer",
    "category": "food-processing-machinery",
    "name": "KrishiGears 4 Ltr Single Electric Deep Fryer",
    "model": "KG-FP-91",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 3620,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-90.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "1 variants",
      "Price Range": "₹3,620",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "4 Ltr. Deep Fryer Electric Single": "₹3,620 (KG-FP-91-01)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-8-ltr-electric-deep-fryer-single-double",
    "category": "food-processing-machinery",
    "name": "KrishiGears 8 Ltr Electric Deep Fryer (Single / Double)",
    "model": "KG-FP-92",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 4720,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-91.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "2 variants",
      "Price Range": "₹4,720 – ₹6,930",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "8 Ltr. Deep Fryer Electric Single": "₹4,720 (KG-FP-92-01)",
      "8 Ltr. Deep Fryer Electric Double": "₹6,930 (KG-FP-92-02)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  },
  {
    "slug": "kg-fp-valona-madhani-butter-churner-milky-series",
    "category": "food-processing-machinery",
    "name": "KrishiGears Valona / Madhani Butter Churner – Milky Series",
    "model": "KG-FP-93",
    "brand": "KrishiGears",
    "badges": [
      "Commercial Duty",
      "18% GST",
      "Food Processing"
    ],
    "price": 4720,
    "comparePrice": null,
    "images": [
      "/images/catalog/onboarding/fp-92.webp"
    ],
    "specs": {
      "Brand": "KrishiGears",
      "Category": "Food Processing Machinery",
      "Models": "6 variants",
      "Price Range": "₹4,720 – ₹10,860",
      "GST": "18% (HSN 8437 / 8438)",
      "Warranty": "1-Year Service Warranty (branded machines)",
      "10 Ltr. Valona 80 watt 10 Inch": "₹4,720 (KG-FP-93-01)",
      "30 Ltr. Valona 85 watt 10 Inch": "₹6,300 (KG-FP-93-02)",
      "40 Ltr. Valona 125 watt 14 Inch": "₹6,930 (KG-FP-93-03)",
      "60 Ltr. Valona 170 watt 17 Inch": "₹8,340 (KG-FP-93-04)",
      "80 Ltr. Valona 180 watt 24 Inch": "₹9,920 (KG-FP-93-05)",
      "100 Ltr. Valona 310 watt 27 Inch": "₹10,860 (KG-FP-93-06)"
    },
    "features": [
      "Heavy-duty commercial food-processing & value-addition build",
      "Multiple motor / chamber / capacity configurations available",
      "1-Year Standard Service Warranty (branded machines) & 18% GST invoice",
      "Pan-India freight dispatch coordinated by KrishiGears"
    ],
    "applications": [
      "FPO, SHG & MSME food processing units",
      "Flour mills, masala units, sweet shops & agro-catering",
      "PMFME value-added farm produce enterprises"
    ],
    "benefits": [
      "High daily throughput with consistent commercial output",
      "Transparent GST-inclusive retail floor with bulk dealer slabs on RFQ"
    ],
    "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
    "hsn": "8438",
    "gst": 18
  }
];

// KrishiGears-branded B2B catalogue generated from the live farmingtools.in supplier range
// (non-rival suppliers only, KG-prefixed models, quote-only). See scripts/generate_supplier_catalog.py.
const ALL_PRODUCTS = [...CURATED_PRODUCTS, ...SUPPLIER_PRODUCTS];

// Provisional KrishiGears models (no live, verified farmingtools.in SKU behind them) are
// kept in the data for audit but are NOT published: no page, no sitemap entry, no API row.
export const PRODUCTS = ALL_PRODUCTS.filter((p) => !p.provisional);

export const TESTIMONIALS = [
  {
    "name": "Rameshwar Patel",
    "role": "Patel Agro Agency, Kolhapur (Maharashtra)",
    "text": "KG-ICP-UP170-SH back-rotary weeder aur KG-177F 9HP model sugarcane inter-row weeding ke liye hamare 120+ farmers ne liya hai. Direct factory dispatch aur spare parts support best hai.",
    "rating": 5
  },
  {
    "name": "Suresh Choudhary",
    "role": "Kisan Machinery Store, Alwar (Rajasthan)",
    "text": "KrishiGears machines ki build quality aur transparent spec documentation se farmers ko pura trust milta hai. Commercial grade durability hai.",
    "rating": 5
  },
  {
    "name": "Venkat Rao",
    "role": "Sri Lakshmi Agri Implements, Nizamabad (Telangana)",
    "text": "KG-173F diesel model black cotton soil mein high torque deliver karta hai. Engine warranty support aur fuel injector & gearbox spares procurement order par fast arrange ho jate hain.",
    "rating": 5
  },
  {
    "name": "Manish Sharma",
    "role": "Shree Ganesh Krishi Seva Kendra, Indore (MP)",
    "text": "KrishiGears dealership lene ke baad hamari spare parts sourcing streamline ho gayi. Viton oil seals, recoil starters aur forged blades ki quality solid OEM grade hai.",
    "rating": 5
  }
];

export const TRUST_BADGES = [
  {
    "icon": "shield-check",
    "label": "15% - 25% Machine Margin (Up to 35% Spares)"
  },
  {
    "icon": "zap",
    "label": "PAN-India Dispatch Direct Spare Sourcing"
  },
  {
    "icon": "handshake",
    "label": "Low-MOQ Supply (Starter MOQ: 2 Units)"
  },
  {
    "icon": "shield",
    "label": "Commercial field-duty durability standard"
  },
  {
    "icon": "truck",
    "label": "PAN India Direct Logistics"
  },
  {
    "icon": "badge-check",
    "label": "GST Invoice & Model Docs on Quote"
  },
  {
    "icon": "wrench",
    "label": "OEM Spare Part Distribution"
  },
  {
    "icon": "headphones",
    "label": "Direct WhatsApp Video Tech Support"
  }
];

export const SEO_PAGES = [
  {
    "slug": "power-weeder-supplier-india",
    "title": "Power Weeder Dealer Network & Bulk Supply",
    "description": "Authorized KrishiGears power weeder wholesale supply and dealership distribution across India. 7.5HP and 9HP models with GST billing and direct dispatch.",
    "category": "power-weeders"
  },
  {
    "slug": "power-weeder-spare-parts-supplier-india",
    "title": "Power Weeder Spare Parts Distributor & OEM Supply",
    "description": "Wholesale distributor of OEM power weeder spare parts across India. Tines, gearboxes, recoil starters, and engine components with express dispatch.",
    "category": "power-weeder-spare-parts"
  }
];

export const SEO_PAGES_MAP = new Map(SEO_PAGES.map((p) => [p.slug, p]));
