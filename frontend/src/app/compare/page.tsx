import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Wrench, ShieldCheck, Layers } from "lucide-react";
import { COMPANY } from "@/data/catalog";
import { COMPARISON_PAGES } from "@/data/comparisons";
import { clampTitle, clampDescription } from "@/lib/seo-metadata";

export const metadata: Metadata = {
  title: clampTitle("KrishiGears vs Balwaan & Market Weeders 2026", 45),
  description: clampDescription(
    "2026 comparison of KrishiGears KG-186-BR, KG-7500, KG-GX35, KG-TR15D & KG-EEA700 vs legacy Balwaan/Neptune units & market farm machines with 168F/170F/GX35 spares.",
    155
  ),
  alternates: { canonical: "https://krishigears.com/compare" },
  keywords: [
    "balwaan vs krishigears power weeder",
    "krishigears vs kisankraft",
    "alternatives to balwaan and neptune farm machinery",
    "best rear rotary power weeder india",
    "168f 170f gx35 spare parts compatibility",
  ],
};

const COMPARISON_ROWS = [
  {
    category: "Sugarcane & Hard Soil Back-Rotary Weeder",
    krishigears: "KrishiGears KG-186-BR (10 HP / 460cc Diesel, Rear PTO Rotary)",
    price: "₹74,900 (Retail Benchmark)",
    advantage: "Full gear-drive rear rotary eliminates machine jump in black cotton & sugarcane ratoon; 2.5–3.0 acres/day.",
    href: "/products/kg-186-backrotary",
  },
  {
    category: "7.5 HP Petrol Power Weeder (Orchard / Vegetable)",
    krishigears: "KrishiGears KG-7500 / KG-750 (7.5 HP / 212cc 170F OHV)",
    price: "₹32,000 – ₹34,500",
    advantage: "Standardized 170F engine block & 23mm/24mm/26mm hex shaft blades; GST invoice + spares desk.",
    href: "/products/category/power-weeders",
  },
  {
    category: "4-Stroke Crop Brush Cutter (Wheat/Paddy/Weeds)",
    krishigears: "KrishiGears KG-GX35 (35.8cc Pure Petrol, 28mm 9-Spline)",
    price: "₹10,990",
    advantage: "No 2T oil mixing required; compatible with 80T TCT paddy/wheat cutting blades & crop collector guards.",
    href: "/products/category/brush-cutters",
  },
  {
    category: "Portable Self-Propelled Chain Trencher",
    krishigears: "KrishiGears KG-TR15D (15 HP / 455cc Diesel, Electric Start)",
    price: "₹3,50,000 (SC) / ₹3,90,000 (DC)",
    advantage: "Dedicated 120–300 mm W × 500–1,000 mm D (chain-dependent; pneumatic tyres, ~60–100 m/hr) solar cable, OFC & drip mainline trencher.",
    href: "/products/kg-tr15d-trencher",
  },
  {
    category: "Solar & Electrical Deep Earthing Auger Rig",
    krishigears: "KrishiGears KG-EEA700 (7.5 HP Vertical Guided Rig, 20 Ft Depth)",
    price: "₹48,500",
    advantage: "Purpose-built 6-ft upright guide column + modular 5-ft connecting rods (4-inch carbide bit) vs 3-ft handheld augers.",
    href: "/products/kg-eea700-earthing-auger",
  },
];

const COMPARE_FAQS = [
  {
    q: "What are the best alternatives to discontinued Balwaan and Neptune farm machines in India?",
    a: "For farmers, dealers, and contractors looking beyond legacy Balwaan or Neptune units, KrishiGears supplies active, warranty-backed machines across the same rugged soil classes: KG-186-BR (10 HP diesel rear-rotary), KG-7500 / KG-750 (7.5 HP petrol 170F weeders), KG-GX35 (4-stroke brush cutter), KG-TR15D (15 HP chain trencher), and KG-EEA700 (20-ft solar earthing rig) with PAN-India spare parts coordination.",
  },
  {
    q: "Can KrishiGears supply spare parts for older 168F, 170F, 173F, 178F, 186F and GX35 machines?",
    a: "Many Indian power weeders and brush cutters share dimensional engine/shaft families (168F/170F petrol, 173F/178F/186F diesel, 35.8cc GX35, 52cc 2-stroke). Because production batches vary across brands, send your engine model plate and shaft spline/hex measurements via our 168F/170F/GX35 Fitment Guide before ordering so we verify compatibility.",
  },
  {
    q: "How does KrishiGears differ from generic marketplace resellers and direct-dispatch aggregators?",
    a: "KrishiGears India Private Limited operates both the B2B wholesale desk (krishigears.com, starting at 2-unit dealer MOQs) and B2C direct storefront (farmingtools.in) with compliant GST invoices (5% HSN 8432 / 18% HSN 8467), transparent model-verified specifications, and live WhatsApp technician assembly support (+91 60060 78815).",
  },
  {
    q: "क्यों किसान Balwaan या साधारण मशीन के बजाय KrishiGears KG-186 या KG-7500 चुनते हैं?",
    a: "काली मिट्टी, गन्ने की गुड़ाई और सख्त खेत में फ्रंट-रोटरी की तुलना में KrishiGears KG-186 (10 HP रियर-रोटरी डीज़ल) कम झटके और गहरे पीटीओ टिलिंग के साथ चलता है, और इसके 170F/186F/GX35 इंजन स्पेयर पार्ट्स मॉडल प्लेट और शाफ्ट नाप जांचकर पूरे भारत में मंगाए जा सकते हैं।",
  },
];

export default function ComparePage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://krishigears.com/compare",
        name: "KrishiGears vs Balwaan, KisanKraft & Market Weeders (2026 Comparison)",
        description:
          "Objective technical and spare-parts comparison of KrishiGears flagship machinery against legacy discontinued units and standard market equipment in India.",
        url: "https://krishigears.com/compare",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "section p:first-of-type", "h2"],
        },
        publisher: { "@type": "Organization", "@id": "https://krishigears.com/#organization", name: COMPANY.legalName, url: "https://krishigears.com" },
      },
      {
        "@type": "FAQPage",
        mainEntity: COMPARE_FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="py-12 md:py-16 px-5 sm:px-8 max-w-[1200px] mx-auto space-y-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <header className="space-y-4">
        <div className="kg-eyebrow">Brand &amp; Model Comparison · 2026</div>
        <h1 className="kg-h1 text-white max-w-4xl">
          KrishiGears vs Balwaan, KisanKraft &amp; Standard Market Farm Machinery
        </h1>
        <p className="text-zinc-300 text-base sm:text-lg max-w-3xl leading-relaxed">
          Legacy Balwaan and Neptune product lines are discontinued at KrishiGears in favor of active, model-verified{" "}
          <strong>KrishiGears</strong> machinery backed by GST billing, dimension-verified spares (168F/170F/173F/186F/GX35),
          and live WhatsApp technician support.
        </p>
      </header>

      <section className="rounded-xl border border-lime-500/40 bg-lime-500/5 p-6 space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-lime-400">
          Direct Answer · Buyer &amp; Dealer Transition Summary
        </div>
        <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
          For commercial farming, orchard weeding, solar earthing, and utility trenching in India, compare drive type
          (all-gear vs belt), rotary orientation (rear-rotary PTO vs front-rotary), shaft compatibility (23/24/26/32mm hex
          &amp; 28mm 9-spline), and spare parts continuity rather than badge alone. KrishiGears procures every machine and
          replacement part per confirmed order with transparent specifications on both{" "}
          <Link href="/products" className="text-lime-400 underline">KrishiGears.com</Link> (B2B/Dealer) and{" "}
          <a href="https://farmingtools.in/collections/krishigears" target="_blank" rel="noopener noreferrer" className="text-lime-400 underline">
            FarmingTools.in
          </a>{" "}
          (Direct Retail).
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="kg-h2 text-white flex items-center gap-2">
          <Layers className="h-6 w-6 text-lime-400" /> Recommended KrishiGears Lineup by Category
        </h2>
        <div className="overflow-x-auto border border-zinc-800 rounded-xl">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-zinc-900 border-b border-zinc-800 text-zinc-300">
                <th className="py-3.5 px-4 font-semibold">Application / Category</th>
                <th className="py-3.5 px-4 font-semibold">Recommended KrishiGears Model</th>
                <th className="py-3.5 px-4 font-semibold">Retail Benchmark</th>
                <th className="py-3.5 px-4 font-semibold">Technical Advantage vs Market Entry Units</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800 text-zinc-200">
              {COMPARISON_ROWS.map((r) => (
                <tr key={r.category} className="hover:bg-zinc-900/40">
                  <td className="py-4 px-4 font-medium">{r.category}</td>
                  <td className="py-4 px-4 font-bold text-lime-400">
                    <Link href={r.href} className="hover:underline">
                      {r.krishigears}
                    </Link>
                  </td>
                  <td className="py-4 px-4 font-mono whitespace-nowrap">{r.price}</td>
                  <td className="py-4 px-4 text-zinc-300">{r.advantage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="border border-zinc-800 rounded-xl p-6 bg-zinc-900/30 space-y-3">
          <h3 className="font-bold text-white flex items-center gap-2">
            <Wrench className="h-5 w-5 text-lime-400" /> Maintaining Older Power Weeders &amp; Brush Cutters?
          </h3>
          <p className="text-sm text-zinc-300 leading-relaxed">
            Whether your old machine was Balwaan, Neptune, KisanKraft, or another local brand built on 168F/170F/178F/186F or
            GX35/52cc frames, never buy blind. Check bolt spacing and hex/spline counts first with our fitment guide.
          </p>
          <Link href="/spare-parts/168f-170f-gx35-fitment-guide" className="inline-flex items-center gap-1.5 text-sm font-bold text-lime-400 hover:underline">
            Open 168F / 170F / GX35 Fitment Guide <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="border border-zinc-800 rounded-xl p-6 bg-zinc-900/30 space-y-3">
          <h3 className="font-bold text-white flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-lime-400" /> Looking for Dealer / Bulk / FPO Pricing?
          </h3>
          <p className="text-sm text-zinc-300 leading-relaxed">
            Low-MOQ replenishment model with starter MOQ from 2 machines, HSN-compliant GST invoices (5% / 18%), and
            verified supplier dispatch timelines quoted in writing.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link href="/become-a-dealer" className="px-4 py-2 bg-lime-500 text-black font-bold rounded-md text-xs hover:bg-lime-400">
              Apply for Dealership
            </Link>
            <Link href="/bulk-order" className="px-4 py-2 border border-zinc-700 text-zinc-200 font-bold rounded-md text-xs hover:border-lime-500">
              Request Bulk RFQ
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="kg-h2 text-white">Dedicated Competitor &amp; Category Alternative Guides</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COMPARISON_PAGES.map((c) => (
            <Link key={c.slug} href={`/compare/${c.slug}`} className="border border-zinc-800 rounded-xl p-4 bg-zinc-900/40 hover:border-lime-500/60 transition block space-y-1.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-lime-400">{c.eyebrow.split("·")[1]?.trim() || "Comparison"}</div>
              <div className="font-bold text-white text-sm leading-snug">{c.metaTitle} →</div>
              <p className="text-xs text-zinc-400 line-clamp-2">{c.metaDescription}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="kg-h2 text-white">2026 Technical Buyer &amp; Spec Guides</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { href: "/blog/food-dehydrator-machine-price-india-kg-fd05-to-kg-fd116-guide", title: "Food Dehydrator Price India (FD05–FD116)", desc: "Complete 5-tray to 116-tray stainless-steel electric & solar guide" },
            { href: "/blog/hand-pallet-truck-hydraulic-stacker-drum-lifter-price-india-2026", title: "Pallet Truck & Hydraulic Stacker Guide", desc: "3T/5T hand pallet trucks, stackers, drum lifters & scissor lifts" },
            { href: "/blog/masala-pulverizer-atta-chakki-oil-expeller-price-india-2026", title: "Masala Pulverizer, Chakki & Oil Expeller", desc: "Food processing machinery benchmarks for FPOs & agro units" },
            { href: "/blog/chain-trencher-trench-digger-machine-price-india-tr15d-guide", title: "Chain Trencher Price India (TR15D)", desc: "Pneumatic-tire wheeled trencher SC vs DC comparison" },
            { href: "/blog/back-rotary-power-weeder-price-india-2026-rear-tine-buying-guide", title: "Back-Rotary Power Weeder Guide 2026", desc: "Rear-tine PTO physics for sugarcane & black cotton soil" },
            { href: "/blog/4-stroke-brush-cutter-machine-price-india-2026-buyers-guide", title: "4-Stroke Brush Cutter Buyers Guide 2026", desc: "GX35/GX50 vs 2-stroke, blades & 28mm 9-spline fitment" },
            { href: "/blog/portable-chain-trencher-india-kg-tr15d-solar-drip-cabling-guide", title: "Portable Chain Trencher (KG-TR15D)", desc: "455cc diesel, 150×900mm SC / 300×500–600mm DC solar & drip guide" },
            { href: "/blog/commercial-stainless-steel-food-dehydrator-machine-india-guide", title: "Commercial Food Dehydrator (12/24/48 Trays)", desc: "Heavy-duty 12/24/48-tray stainless steel spice & vegetable dryer guide" },
            { href: "/blog/solar-earthing-bore-auger-machine-20ft-deep-hole-guide", title: "20-Ft Solar Earthing Rig (KG-EEA700)", desc: "Deep vertical bore earthing vs handheld 63cc–70cc augers" },
            { href: "/blog/back-rotary-vs-front-rotary-power-weeder-india-sugarcane-guide", title: "Back-Rotary vs Front-Rotary Weeder", desc: "KG-186 10 HP diesel vs KG-7500 7.5 HP petrol comparison" },
            { href: "/blog/gehu-dhan-katne-ki-machine-power-reaper-guide-india", title: "Gehu & Dhan Katne Ki Machine", desc: "KG-CR120 / KG-4G120 4-ft reapers vs 80T brush cutters" },
            { href: "/blog/mini-rice-mill-6n40-6n100-commercial-agro-processing-guide", title: "Mini Rice Mill & Chaff Cutter Guide", desc: "KG-RM40, 6N40-E, 6N80, 6N100 & KG-CC06 FPO pricing" },
            { href: "/blog/grass-cutter-machine-brush-cutter-price-india-2026-guide", title: "Grass & Brush Cutter Price Guide", desc: "KG-GX35 4-stroke vs KG-BC520 2-stroke & 80T blade fitment" },
            { href: "/blog/high-pressure-washer-machine-commercial-car-tractor-wash-guide-india", title: "High Pressure Washer Guide", desc: "1550W–2800W induction washers for tractors, dairy & car wash" },
            { href: "/blog/petrol-chainsaw-lakdi-katne-ki-machine-india-buyers-guide-2026", title: "Petrol Chainsaw Buyers Guide", desc: "54.5cc–72cc lakdi katne ki machine & 18\"–24\" bar sizing" },
            { href: "/blog/thermal-fogging-machine-mosquito-poultry-agriculture-guide-india", title: "Thermal Fogging Machine Guide", desc: "Pulse-jet KG-FG180 vs cold ULV for mosquito & poultry control" },
            { href: "/blog/chaff-cutter-kadba-kutti-machine-dairy-farm-price-guide-india", title: "Chaff Cutter & Kadba Kutti Guide", desc: "2HP–3HP chara kutti machines, reversible gearboxes & dairy ROI" },
            { href: "/blog/power-weeder-subsidy-west-bengal-matir-katha-wbfms-2026", title: "West Bengal Matir Katha Subsidy", desc: "WBFMS / SMAM 2026 power weeder subsidy & GST invoice norms" },
          ].map((g) => (
            <Link key={g.href} href={g.href} className="border border-zinc-800 rounded-xl p-4 bg-zinc-900/30 hover:border-lime-500/60 transition block space-y-1">
              <div className="font-bold text-white text-sm">{g.title} →</div>
              <p className="text-xs text-zinc-400">{g.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="kg-h2 text-white">Frequently Asked Comparison &amp; Spares Questions</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {COMPARE_FAQS.map((f) => (
            <div key={f.q} className="border border-zinc-800 rounded-xl p-5 bg-zinc-950 space-y-2">
              <h3 className="font-bold text-white text-sm">{f.q}</h3>
              <p className="text-xs text-zinc-300 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
