"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Check, Package, Cog, Link2, Scissors, Droplets, SlidersHorizontal, Truck } from "lucide-react";
import { COMPANY, HERO_BG } from "@/data/catalog";
import EnquiryDialog from "@/components/EnquiryDialog";
import InteractiveSparesTriage from "@/components/InteractiveSparesTriage";
import MaintenanceKitsSection from "@/components/MaintenanceKitsSection";
import GenericSparesDirectory from "@/components/GenericSparesDirectory";
import PublicDiagramsExplorer from "@/components/PublicDiagramsExplorer";
import EngineCodeLinks from "@/components/EngineCodeLinks";
import { trackWhatsAppClick } from "@/lib/analytics";
import { CITY_STATE_MAP } from "@/data/cityStateMap";
import { pickRandom } from "@/lib/random";

const ALL_SPARE_CATEGORIES = [
  { name: "Engine Core Components", Icon: Cog, items: ["Piston & Ring Set (170F / 186F)", "Cylinder Block Assembly", "Crankshaft with Bearings", "Camshaft Assembly", "Spark Plug (NGK BP6ES)", "Carburetor Assembly", "Fuel Injector Nozzle (Diesel)", "Flywheel", "Ignition Coil / Magneto"] },
  { name: "Transmission & Drivetrain", Icon: Link2, items: ["Cast Iron Gearbox Housing", "Clutch Shoe Friction Pads (Heavy Duty)", "V-Belt (B-Section)", "Drive Shaft (Hexagonal)", "Tensioner Pulley Set", "Bearing Set (6203/6205/6206)", "Chain & Sprocket (Baby Weeder)", "Clutch Cable Assembly"] },
  { name: "Blades & Tillage Attachments", Icon: Scissors, items: ["Dry Land Blades (L-Type, High Carbon)", "Wetland Paddy Blades (C-Type)", "Serrated Deep Tilling Blades", "Rotary Tiller Hub", "Blade Carrier Plate", "Skid Plate / Depth Bar", "Ridger Attachment", "Ditcher Plow"] },
  { name: "Consumables & Maintenance", Icon: Droplets, items: ["Air Filter Element (Foam/Paper)", "Fuel Filter (Inline/Tank)", "Engine Oil Filter", "Recoil Starter Rope (Nylon)", "Recoil Spring", "SAE 90 Gear Oil (1L)", "20W40 Engine Oil", "Carburetor Cleaning Kit"] },
  { name: "Controls & Handles", Icon: SlidersHorizontal, items: ["Handlebar Assembly (Adjustable)", "Throttle Lever (Metal)", "Clutch Lever", "Gear Shift Lever", "Reverse Gear Lever", "Throttle Cable", "Clutch Cable", "Anti-Vibration Rubber Grips"] },
  { name: "Wheels & Chassis", Icon: Truck, items: ["Rubber Wheels (4.00-8 Chevron)", "Iron Paddy Wheels (Cage)", "Transport Wheels", "Wheel Hub with Pins", "Axle Assembly", "Engine Mounting Plate", "Bumper Guard", "Fender / Mudguard (Left/Right)"] },
];

const SERVICE_OFFERINGS = [
  "Fitment checked against your machine model plate and old part photos",
  "Dispatched against confirmed order with pre-dispatch quality check",
  "Wholesale quotation for local dealers, mechanics & FPOs",
  "Compatible 170F / 173F / 177F / 178F engine & transmission parts",
  "High-carbon rotary blades matched to shaft size and soil type",
  "Dispatch timing, availability and freight confirmed in your quote",
];

export default function SpareParts() {
  const params = useParams();
  const rawSlug = params?.slug || "";
  
  // URL format: power-weeder-spare-parts-in-{city_slug} or {city_slug}
  let extractedSlug = "";
  if (rawSlug) {
    if (rawSlug.includes("-in-")) {
      extractedSlug = rawSlug.split("-in-").pop() || "";
    } else {
      extractedSlug = rawSlug
        .replace(/^power-weeder-spare-parts-in-/, "")
        .replace(/^power-weeder-spare-parts-/, "");
    }
  }
  const citySlug = (extractedSlug || "").toLowerCase().replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "");

  const geo = (citySlug && CITY_STATE_MAP[citySlug]) || {};
  const formattedCity = citySlug ? citySlug.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase()) : "India";
  const location = geo.city || formattedCity;
  const state = geo.state || "";
  
  // Deterministic random selection to prevent duplicate content across 5700+ pages
  const randomCategories = pickRandom(ALL_SPARE_CATEGORIES, 4, location + "parts");
  
  // Randomize the items within the categories
  const dynamicCategories = randomCategories.map(cat => ({
    ...cat,
    items: pickRandom(cat.items, 5, location + cat.name)
  }));

  const localSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": `KrishiGears B2B Spare Parts Procurement for ${location}`,
    "serviceType": "Agricultural Machinery Spare Parts Supply",
    "description": `Model-verified power weeder spare parts, blade sets, engine components, and transmission kits procured per order for dealers, FPOs, and workshops serving ${location}.`,
    "url": `https://krishigears.com/spare-parts/${rawSlug || citySlug}`,
    "areaServed": {
      "@type": "AdministrativeArea",
      "name": state ? `${location}, ${state}, India` : `${location}, India`,
    },
    "provider": {
      "@type": "Organization",
      "name": COMPANY.legalName,
      "url": "https://krishigears.com",
      "telephone": "+91-60060-78815",
    },
  };

  const isMarathi = state === "Maharashtra";
  const vernacularHeadline = isMarathi
    ? `${location} मध्ये पॉवर वीडर सुटे भाग — घाऊक पुरवठादार`
    : `${location} में पावर वीडर स्पेयर पार्ट्स — थोक विक्रेता और डीलर`;

  return (
    <div data-testid="spare-parts-page">
      <script type="application/ld+json">{JSON.stringify(localSchema)}</script>

      {location && state && (
        <div className="max-w-[1200px] mx-auto px-6 pt-10 pb-4 flex flex-wrap items-center gap-2 text-xs text-zinc-400 relative z-10">
          <Link href="/" className="hover:text-lime-500 transition">Home</Link>
          <span>/</span>
          <Link href="/dealer-network" className="hover:text-lime-500 transition">Dealers</Link>
          <span>/</span>
          <Link href={`/dealer/${state.toLowerCase().replace(/\s+/g, "-")}`} className="hover:text-lime-500 transition">{state}</Link>
          <span>/</span>
          <span className="text-zinc-300">{location} Spare Parts</span>
        </div>
      )}

      <section className="relative kg-section overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_BG} alt="" width={1600} height={900} role="presentation" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
        </div>
        <div className="max-w-[1400px] mx-auto relative">
          <h1 className="kg-h1 text-balance max-w-3xl">
            {rawSlug
              ? `Power Weeder Spare Parts Dispatch for ${location}`
              : "Generic Engine-Code Spare Parts — National Wholesale Hub"}
          </h1>
          <h2 className="text-xl text-zinc-300 mt-2 font-normal">
            {vernacularHeadline}
          </h2>
          <p className="text-zinc-200 mt-6 max-w-[54ch] leading-relaxed text-lg text-pretty">
            Enquire for high-carbon blades, engine components, gearboxes, and
            maintenance kits for power weeders in {location}. Share your model plate and old part
            photos so our parts desk can confirm supplier fitment, availability, price and dispatch timing.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/products/category/power-weeder-spare-parts"
              className="bg-lime-500 hover:bg-lime-400 text-black font-extrabold px-7 py-4 rounded-md inline-flex items-center gap-2 transition shadow-lg shadow-lime-500/20"
            >
              National Spares Wholesale Catalog →
            </Link>
            <Link
              href="/spare-parts/168f-170f-gx35-fitment-guide"
              className="border border-zinc-700 hover:border-lime-500 hover:text-lime-400 px-6 py-4 font-bold rounded-md text-zinc-100"
            >
              168F / 170F / GX35 Fitment Guide
            </Link>
            <EnquiryDialog product={`Spare Parts Bulk Order in ${location}`} trigger={
              <button data-testid="parts-enquiry" className="border border-zinc-700 hover:border-lime-500 hover:text-lime-500 px-7 py-4 font-bold rounded-md">Submit RFQ / Bulk Order</button>
            } />
            <a href={`https://api.whatsapp.com/send?phone=${COMPANY.whatsapp}&text=${encodeURIComponent(`Hi, I need power weeder spare parts in ${location}. Looking for: `)}&utm_source=website&utm_medium=whatsapp&utm_campaign=kg_catalog`} target="_blank" rel="noreferrer" aria-label={`WhatsApp Parts Counter for ${location}`} onClick={() => trackWhatsAppClick("spare_parts", citySlug || rawSlug || "india")} className="border border-zinc-700 hover:border-lime-500 hover:text-lime-500 px-7 py-4 font-bold rounded-md">WhatsApp Parts Counter</a>
          </div>
        </div>
      </section>

      <section className="kg-section bg-surface">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <h2 className="kg-h2 mb-4">Spare Parts Sourcing for {location}</h2>
              <p className="text-zinc-300 mb-8 leading-relaxed text-pretty">
                KrishiGears holds no stock and procures spare parts per order.
                Send your machine model plate, shaft dimensions and part photos so our desk can verify compatibility and confirm supplier availability.
              </p>
              <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-md">
                <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                  <Package className="h-5 w-5 text-lime-500" /> Fitment & Procurement Terms
                </h3>
                <ul className="space-y-3">
                  {SERVICE_OFFERINGS.map((offer, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-zinc-200">
                      <Check className="h-4 w-4 text-lime-500 shrink-0 mt-0.5" />
                      {offer}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="lg:col-span-8">
              <div className="grid sm:grid-cols-2 gap-6">
                {dynamicCategories.map((cat) => {
                  const CatIcon = cat.Icon;
                  return (
                  <div key={cat.name} className="border border-zinc-800 bg-black rounded-md overflow-hidden hover:border-zinc-600 transition-colors">
                    <div className="bg-zinc-900 px-5 py-3 border-b border-zinc-800 font-bold text-white flex items-center gap-2">
                      <CatIcon className="h-4 w-4 text-lime-400 shrink-0" aria-hidden="true" /> {cat.name}
                    </div>
                    <ul className="p-5 space-y-2">
                      {cat.items.map((item) => (
                        <li key={item} className="text-sm text-zinc-300 flex items-start gap-2">
                          <span className="text-zinc-400 shrink-0" aria-hidden="true">·</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black border-t border-zinc-800 px-6 py-5">
        <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xs font-extrabold text-zinc-200">Browse by Engine Code</h2>
          <EngineCodeLinks />
        </div>
      </section>

      <InteractiveSparesTriage />

      {/* Quote-Only B2B / Workshop / CHC Maintenance Kits (shared with category page) */}
      <MaintenanceKitsSection location={location} />

      {/* Full 1,746-SKU Generic Spares Directory (quote-only, zero cost/dealer price leak) */}
      <GenericSparesDirectory location={location} />

      {/* Live 20-Model Assembly Diagrams synced from ERP (read-only, zero prices) */}
      <PublicDiagramsExplorer />

      {/* Internal Silo Links */}
      <section className="kg-section bg-surface-darker border-t border-zinc-800">
        <div className="max-w-[1200px] mx-auto text-center">
          <h2 className="kg-h3 mb-6 text-white">Other {location} Resources</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {citySlug ? (
              <>
                <Link href={`/power-weeders-in-${citySlug}`} className="px-6 py-3 border border-zinc-800 rounded-md hover:border-lime-500 hover:text-lime-500 transition text-sm">
                  Power Weeder Dealers in {location}
                </Link>
                <Link href={`/service/power-weeder-repair-service-in-${citySlug}`} className="px-6 py-3 border border-zinc-800 rounded-md hover:border-lime-500 hover:text-lime-500 transition text-sm">
                  Power Weeder Repair Service in {location}
                </Link>
              </>
            ) : null}
            <Link href="/spare-parts/168f-170f-gx35-fitment-guide" className="px-6 py-3 border border-zinc-800 rounded-md hover:border-lime-500 hover:text-lime-500 transition text-sm">
              168F / 170F / GX35 Fitment Guide
            </Link>
            <Link href="/compare" className="px-6 py-3 border border-zinc-800 rounded-md hover:border-lime-500 hover:text-lime-500 transition text-sm">
              Compare KrishiGears vs Market Models
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
