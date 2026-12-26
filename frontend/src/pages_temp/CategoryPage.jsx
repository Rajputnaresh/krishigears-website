"use client";
import Image from "next/image";
import { useSyncExternalStore, useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronRight, Search, X, SlidersHorizontal, RotateCcw, FileDown } from "lucide-react";
import { CATEGORIES, COMPANY, PRODUCTS, farmingtoolsCategoryUrl } from "@/data/catalog";
import { brochuresForCategory } from "@/data/brochures";
import EnquiryDialog from "@/components/EnquiryDialog";
import ProductCard from "@/components/ProductCard";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import PowerWeederGuide from "@/components/PowerWeederGuide";
import GenericSparesDirectory from "@/components/GenericSparesDirectory";
import PublicDiagramsExplorer from "@/components/PublicDiagramsExplorer";
import MaintenanceKitsSection from "@/components/MaintenanceKitsSection";
import EngineCodeLinks from "@/components/EngineCodeLinks";
import { productSpecifications, POWER_WEEDER_FAQS, CATEGORY_FAQS } from "@/lib/product-specifications.mjs";
import { trackWhatsAppClick } from "@/lib/analytics";

export default function CategoryPage() {
  const { slug } = useParams();
  const category = CATEGORIES.find((c) => c.slug === slug);
  const items = category ? PRODUCTS.filter((p) => p.category === slug) : [];
  const catBrochures = category ? brochuresForCategory(slug) : [];

  if (!category) {
    return (
      <div className="kg-section text-center">
        <h1 className="kg-h2">Category not found</h1>
        <Link href="/products" className="mt-6 inline-flex items-center gap-2 text-lime-500"><ChevronRight className="h-4 w-4"/> All products</Link>
      </div>
    );
  }

  const Icon = category.icon;
  const waMsg = encodeURIComponent(`Hello KrishiGears, I am interested in ${category.name} for bulk/dealer/institutional supply. Please share details.`);
  const supplySignals = ["Dealer supply", "Bulk procurement", "Institutional orders", "Service support"];

  const isSparesRoute = slug === "power-weeder-spare-parts";
  return (
    <div data-testid="category-page">
      <div className="kg-section pb-12">
        <div className="max-w-[1400px] mx-auto">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400 mb-8">
            <Link href="/" className="hover:text-lime-500">Home</Link>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <Link href="/products" className="hover:text-lime-500">Products</Link>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <span className="text-lime-500">{category.name}</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-10 items-center mb-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-12 w-12 shrink-0 grid place-items-center rounded-xl bg-lime-500/10 border border-lime-500/40 text-lime-500">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h1 className="kg-h1 text-balance">{category.name}</h1>
              </div>
              <p className="text-zinc-300 mt-4 leading-relaxed max-w-[52ch] text-pretty">{category.short}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {supplySignals.map((signal) => (
                  <span key={signal} className="text-xs font-bold tracking-wider uppercase px-3 py-1.5 rounded-full border border-zinc-800 text-zinc-200 bg-black/30">
                    {signal}
                  </span>
                ))}
              </div>
              {isSparesRoute ? (
                <div className="mt-6 space-y-3">
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href="#generic-spares-directory"
                      className="min-h-[44px] bg-emerald-700 hover:bg-emerald-800 !text-white text-sm font-bold px-4 py-3 rounded-md inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                      Browse 1,746 Generic Spares ↓
                    </a>
                    <a
                      href="#assembly-diagrams"
                      className="min-h-[44px] border border-zinc-700 hover:border-lime-500 hover:text-lime-400 text-sm px-4 py-3 font-bold rounded-md inline-flex items-center whitespace-nowrap"
                    >
                      20 Machine Maps ↓
                    </a>
                    <a
                      href={`https://api.whatsapp.com/send?phone=${COMPANY.whatsapp}&text=${waMsg}&utm_source=website&utm_medium=whatsapp&utm_campaign=kg_catalog`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp Enquiry for ${category.name}`}
                      onClick={() => trackWhatsAppClick("category_page", slug)}
                      data-testid="cat-whatsapp-btn"
                      className="min-h-[44px] border border-zinc-700 hover:border-lime-500 hover:text-lime-500 text-sm px-4 py-3 font-bold rounded-md inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" /> WhatsApp Parts Desk
                    </a>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold text-zinc-300">
                    <a href="#maintenance-kits" className="hover:text-lime-400 underline underline-offset-4">6 Maintenance Kits ↓</a>
                    <Link href="/spare-parts/168f-170f-gx35-fitment-guide" className="hover:text-lime-400 underline underline-offset-4">168F / 170F Fitment Guide</Link>
                    <EnquiryDialog product={category.name} trigger={
                      <button type="button" data-testid="cat-enquiry-btn" className="hover:text-lime-400 underline underline-offset-4 cursor-pointer">Bulk / Dealer RFQ</button>
                    } />
                    <a href={farmingtoolsCategoryUrl(category.slug)} target="_blank" rel="noopener noreferrer" data-testid="cat-buy-online-btn" className="hover:text-lime-400 underline underline-offset-4">
                      FarmingTools Retail ↗
                    </a>
                  </div>
                </div>
              ) : (
                <div className="mt-6 flex flex-wrap gap-3">
                  <EnquiryDialog product={category.name} trigger={
                    <button data-testid="cat-enquiry-btn" className="min-h-[44px] bg-lime-500 hover:bg-lime-400 text-black font-bold px-6 py-3 rounded-md">Bulk / Dealer Inquiry</button>
                  } />
                  <Link href="/become-a-dealer" data-testid="cat-dealer-btn" className="min-h-[44px] border border-zinc-700 hover:border-lime-500 hover:text-lime-500 px-6 py-3 font-bold rounded-md inline-flex items-center">
                    Become Dealer
                  </Link>
                  <a
                    href={`https://api.whatsapp.com/send?phone=${COMPANY.whatsapp}&text=${waMsg}&utm_source=website&utm_medium=whatsapp&utm_campaign=kg_catalog`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp Enquiry for ${category.name}`}
                    onClick={() => trackWhatsAppClick("category_page", slug)}
                    data-testid="cat-whatsapp-btn"
                    className="min-h-[44px] border border-zinc-700 hover:border-lime-500 hover:text-lime-500 px-6 py-3 font-bold rounded-md inline-flex items-center gap-2"
                  >
                    <WhatsAppIcon className="h-4 w-4" /> WhatsApp Enquiry
                  </a>
                  <div className="w-full flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold text-zinc-300 pt-1">
                    <Link href="/bulk-order" data-testid="cat-institutional-btn" className="hover:text-lime-400 underline underline-offset-4">Institutional Supply</Link>
                    <a href={farmingtoolsCategoryUrl(category.slug)} target="_blank" rel="noopener noreferrer" data-testid="cat-buy-online-btn" className="hover:text-lime-400 underline underline-offset-4">
                      FarmingTools Retail ↗
                    </a>
                    {catBrochures.map((b) => (
                      <a key={b.slug} href={b.file} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-lime-400 hover:text-lime-300 underline underline-offset-4">
                        <FileDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{catBrochures.length === 1 ? "Download Verified Brochure (PDF)" : `${b.title} (PDF)`}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden border border-zinc-800/80 rounded-xl bg-zinc-900/40 p-6 flex items-center justify-center">
                <Image src={category.image} alt={category.name} width={640} height={480} sizes="(max-width: 1024px) 100vw, 42vw" className="w-full h-full object-contain" />
              </div>
            </div>
          </div>

          <ModelsSection items={items} category={category} />
        </div>
      </div>

      {isSparesRoute && (
        <>
          <section className="bg-surface border-t border-zinc-800 px-6 py-5">
            <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xs font-extrabold text-zinc-200">Shop by Engine Code</h2>
              <EngineCodeLinks />
            </div>
          </section>
          <GenericSparesDirectory location="India" />
          <MaintenanceKitsSection location="India" />
          <PublicDiagramsExplorer initialModel="KG-186-BR" />
        </>
      )}

      <div className="kg-section pt-12">
        <div className="max-w-[1400px] mx-auto">
          {/* B2B Wholesale Commercial Guide & FAQ Section (>300 words SEO Content) */}
          {slug === "power-weeders" ? <PowerWeederGuide items={items} /> : <div className="pt-12 border-t border-zinc-800 space-y-12">
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="text-2xl md:text-3xl font-display font-black text-white text-balance">
                  {category.name} Wholesale Supply &amp; Dealership in India
                </h2>
                <p className="text-zinc-300 leading-relaxed text-sm max-w-[54ch] text-pretty">
                  KrishiGears supplies commercial-grade <strong className="text-white">{category.name}</strong> suited for intensive Indian agricultural soils and multi-crop farming operations. Every machine and replacement component is indexed to standard dimensional specs for reinforced housings and dependable field service.
                </p>
                <p className="text-zinc-300 leading-relaxed text-sm max-w-[54ch] text-pretty">
                  Whether you are a machinery dealer, regional distributor or FPO, request a quotation confirming supplied brand, configuration, price, warranty, availability, freight and dispatch timing before placing an order.
                </p>
              </div>
              <div className="lg:col-span-5 bg-zinc-900/60 border border-zinc-800 rounded-lg p-6 space-y-4">
                <h3 className="font-display font-bold text-white text-base flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-lime-400" aria-hidden="true" />
                  Wholesale Dealer Advantages
                </h3>
                <ul className="space-y-2.5 text-xs text-zinc-300">
                  <li className="flex items-start gap-2">
                    <span className="text-lime-400 font-bold" aria-hidden="true">✓</span>
                    <span><strong>Dealer Pricing:</strong> Request delivered cost and quantity-specific terms for the selected model.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lime-400 font-bold" aria-hidden="true">✓</span>
                    <span><strong>Order Quantities:</strong> Confirm the required minimum order and procurement terms.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lime-400 font-bold" aria-hidden="true">✓</span>
                    <span><strong>Full Tax Invoicing:</strong> 100% compliant GST invoices (HSN code verified) for input tax credit (ITC) and subsidies.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* State-by-State Agriculture Subsidy Eligibility Table */}
            {["crop-reapers", "farm-machinery"].includes(slug) && (
              <div className="border-t border-zinc-800 pt-8 space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <h3 className="text-xl font-display font-bold text-white">State Subsidy Guidelines for {category.name} (DBT / SMAM)</h3>
                  <span className="text-xs font-mono text-zinc-400 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded self-start md:self-auto">
                    Verified B2B Specifications · GST Invoice
                  </span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed max-w-[68ch]">
                  Eligible KrishiGears agricultural power machinery models may qualify for direct beneficiary subsidies subject to current SMAM and state agriculture portal norms. Authorized dealers receive model-specific GST invoices, HSN specifications, and applicable test dossiers where available:
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-zinc-800 text-zinc-400 font-semibold bg-zinc-900/50">
                        <th className="py-3 px-4">State / Portal</th>
                        <th className="py-3 px-4">Scheme Name</th>
                        <th className="py-3 px-4">Subsidy Percentage</th>
                        <th className="py-3 px-4">Eligible Beneficiaries</th>
                        <th className="py-3 px-4">Required Documents</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800 text-zinc-300">
                      <tr className="hover:bg-zinc-900/30">
                        <td className="py-3 px-4 font-bold text-white">Rajasthan (Raj Kisan Sathi)</td>
                        <td className="py-3 px-4">Krishi Yantra Anudan Yojana</td>
                        <td className="py-3 px-4 text-lime-400 font-semibold">40% – 50% (Up to ₹25,000)</td>
                        <td className="py-3 px-4">Small, marginal, SC/ST, women farmers</td>
                        <td className="py-3 px-4">GST invoice, Jamabandi, Aadhaar/Jan Aadhaar</td>
                      </tr>
                      <tr className="hover:bg-zinc-900/30">
                        <td className="py-3 px-4 font-bold text-white">Madhya Pradesh (e-Krishi Yantra)</td>
                        <td className="py-3 px-4">SMAM / Rashtriya Krishi Vikas Yojana</td>
                        <td className="py-3 px-4 text-lime-400 font-semibold">40% – 50% DBT Grant</td>
                        <td className="py-3 px-4">All registered landholding farmers</td>
                        <td className="py-3 px-4">Approved Model Test Dossier (where eligible), B1 Khasra, Bank Passbook</td>
                      </tr>
                      <tr className="hover:bg-zinc-900/30">
                        <td className="py-3 px-4 font-bold text-white">Maharashtra (MahaDBT)</td>
                        <td className="py-3 px-4">Krishi Yantrikikaran Scheme</td>
                        <td className="py-3 px-4 text-lime-400 font-semibold">Up to 50% (Fixed cap)</td>
                        <td className="py-3 px-4">Individual farmers &amp; FPOs</td>
                        <td className="py-3 px-4">7/12 &amp; 8A Extract, GST Bill, Caste Certificate</td>
                      </tr>
                      <tr className="hover:bg-zinc-900/30">
                        <td className="py-3 px-4 font-bold text-white">Uttar Pradesh (UP Agriculture)</td>
                        <td className="py-3 px-4">Yantra Anudan Scheme (E-Lottery)</td>
                        <td className="py-3 px-4 text-lime-400 font-semibold">40% – 50% Token Grant</td>
                        <td className="py-3 px-4">Pre-registered portal farmers</td>
                        <td className="py-3 px-4">Dealer bill, serial verification, Bank DBT link</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Category FAQs (flat single-level cards to avoid nested borders) */}
            <div className="border-t border-zinc-800 pt-10 space-y-6">
              <div className="space-y-1">
                <h3 className="text-xl md:text-2xl font-display font-bold text-white text-balance">
                  Frequently Asked Questions — {category.name}
                </h3>
                <p className="text-xs text-zinc-400 max-w-[52ch] text-pretty">
                  Common dealer and institutional queries regarding procurement, pricing, and dispatch verification.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                {(slug === "power-weeders" ? POWER_WEEDER_FAQS : (CATEGORY_FAQS[slug] || CATEGORY_FAQS["power-weeders"] || [])).map((faq, idx) => (
                  <div key={idx} className="border border-zinc-800 bg-zinc-900/40 rounded-xl p-5 space-y-2">
                    <h4 className="font-bold text-sm text-white flex items-start gap-2">
                      <span className="text-lime-400 shrink-0">Q:</span>
                      <span>{faq.question}</span>
                    </h4>
                    <p className="text-xs text-zinc-300 leading-relaxed max-w-[52ch] text-pretty">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>}
        </div>
      </div>
    </div>
  );
}

function subscribeToFilters(callback) {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

function ModelsSection({ items, category }) {
  const query = useSyncExternalStore(subscribeToFilters, () => window.location.search, () => "");
  const params = new URLSearchParams(query);
  const search = params.get("q") || "";
  const fuel = ["petrol", "diesel", "electric"].includes(params.get("fuel")) ? params.get("fuel") : "all";
  const hpRange = ["under-5", "5-7", "8-10", "10-plus"].includes(params.get("hp")) ? params.get("hp") : "all";
  const transmission = params.get("transmission") || "all";
  const rotary = params.get("rotary") || "all";

  const updateUrl = (newSearch, newFuel, newHp, newTransmission = transmission, newRotary = rotary) => {
    if (typeof window === "undefined") return;
    const nextParams = new URLSearchParams(window.location.search);
    if (newSearch.trim()) nextParams.set("q", newSearch.trim()); else nextParams.delete("q");
    if (newFuel !== "all") nextParams.set("fuel", newFuel); else nextParams.delete("fuel");
    if (newHp !== "all") nextParams.set("hp", newHp); else nextParams.delete("hp");
    if (newTransmission !== "all") nextParams.set("transmission", newTransmission); else nextParams.delete("transmission");
    if (newRotary !== "all") nextParams.set("rotary", newRotary); else nextParams.delete("rotary");
    const qs = nextParams.toString();
    const newUrl = `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash || ""}`;
    window.history.replaceState(null, "", newUrl);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  const handleSearchChange = (val) => {
    updateUrl(val, fuel, hpRange);
  };

  const handleFuelChange = (val) => {
    updateUrl(search, val, hpRange);
  };

  const handleHpChange = (val) => {
    updateUrl(search, fuel, val);
  };

  const extractHp = (product) => {
    const text = productSpecifications(product).find((s) => s.name === "Power")?.value || product.name;
    const match = text.match(/(\d+(?:\.\d+)?)\s*HP/i);
    return match ? parseFloat(match[1]) : null;
  };

  const extractFuel = (product) => {
    const text = productSpecifications(product).filter((s) => ["Fuel", "Engine"].includes(s.name)).map((s) => s.value).join(" ").toLowerCase();
    if (text.includes("petrol") || text.includes("gasoline") || text.includes("gas")) return "petrol";
    if (text.includes("diesel")) return "diesel";
    if (text.includes("electric") || text.includes("battery") || text.includes("cordless")) return "electric";
    return "other";
  };

  const isSpareParts = category?.slug === "power-weeder-spare-parts";
  const isDirectorySkuQuery = isSpareParts && /^L\d{4}$/i.test(search.trim());

  const filteredItems = useMemo(() => {
    if (!items) return [];
    return items.filter((p) => {
      const specs = productSpecifications(p);
      if (transmission !== "all" && !specs.some((s) => s.name === "Transmission" && s.value === transmission)) return false;
      if (rotary !== "all" && !specs.some((s) => s.name === "Rotary type" && s.value === rotary)) return false;
      if (search.trim() && !isDirectorySkuQuery) {
        const q = search.toLowerCase();
        const matchName = p.name?.toLowerCase().includes(q);
        const matchModel = p.model?.toLowerCase().includes(q);
        const matchSpec = Object.values(p.specs || {}).some((v) => String(v).toLowerCase().includes(q));
        if (!matchName && !matchModel && !matchSpec) return false;
      }
      if (fuel !== "all") {
        const f = extractFuel(p);
        if (f !== fuel) return false;
      }
      if (hpRange !== "all") {
        const hp = extractHp(p);
        if (hp === null) return false;
        if (hpRange === "under-5" && hp >= 5) return false;
        if (hpRange === "5-7" && (hp < 5 || hp > 7.5)) return false;
        if (hpRange === "8-10" && (hp < 8 || hp > 10.5)) return false;
        if (hpRange === "10-plus" && hp < 10) return false;
      }
      return true;
    });
  }, [items, search, isDirectorySkuQuery, fuel, hpRange, transmission, rotary]);

  const hasActiveFilters = search.trim() !== "" || fuel !== "all" || hpRange !== "all" || transmission !== "all" || rotary !== "all";

  const resetFilters = () => {
    updateUrl("", "all", "all", "all", "all");
  };

  if (items.length === 0) {
    return (
      <div className="border border-zinc-800 bg-surface-dark p-10 text-center">
        <p className="text-zinc-200">Multiple supply models are available in this category. Request the B2B catalogue and our team will share dealer, distributor, bulk and institutional supply details.</p>
        <div className="mt-6">
          <EnquiryDialog product={category.name} trigger={
            <button data-testid="cat-empty-enquiry-btn" className="bg-lime-500 hover:bg-lime-400 text-black dark:text-black font-bold px-7 py-4 rounded-md">Request Catalogue</button>
          } />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2 border-b border-zinc-800">
        <div>
          <h2 className="kg-h2" aria-live="polite">
            {isSpareParts ? "Featured " : "Supply "}
            <span className="text-lime-500">{isSpareParts ? "Listings" : "Models"}</span> ({filteredItems.length}
            {filteredItems.length !== items.length ? ` of ${items.length}` : ""})
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            {isSpareParts
              ? "Highlighted spare-part SKUs. Search all 1,746 universal parts in the directory below."
              : "Catalogue models for specification comparison. Availability, price and dispatch require supplier confirmation."}
          </p>
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" aria-hidden="true" />
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            aria-label="Search models or specifications"
            placeholder={isSpareParts ? "Filter featured listings..." : "Search model or spec..."}
            className="w-full min-h-[44px] bg-zinc-900 border border-zinc-800 rounded-lg pl-9 pr-11 py-2 text-xs text-white placeholder-zinc-400 focus:outline-none focus:border-lime-500"
          />
          {search && (
            <button
              aria-label="Clear model search"
              onClick={() => handleSearchChange("")}
              className="absolute right-0 top-0 h-[44px] w-[44px] flex items-center justify-center text-zinc-400 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Filter Chips Bar (only shown when filters exist for this category) */}
      {(!isSpareParts || hasActiveFilters) && (
      <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold text-zinc-400 flex items-center gap-1.5 mr-1">
            <SlidersHorizontal className="h-3.5 w-3.5 text-lime-400" /> Filters:
          </span>

          {/* Fuel Filter Pills (only for machinery, not pure spare parts) */}
          {!isSpareParts && (
            <div className="flex flex-wrap items-center gap-1 bg-zinc-950 border border-zinc-800 rounded-lg p-1">
              {[
                { id: "all", label: "All Fuel" },
                { id: "petrol", label: "Petrol" },
                { id: "diesel", label: "Diesel" },
                { id: "electric", label: "Electric" }
              ].map((f) => (
                <button
                  key={f.id}
                  aria-pressed={fuel === f.id}
                  onClick={() => handleFuelChange(f.id)}
                  className={`px-3 py-2.5 min-h-11 rounded text-xs font-medium transition-colors ${
                    fuel === f.id
                      ? "bg-lime-500 text-black font-bold"
                      : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}

          {/* Power Range Filter Pills */}
          {!isSpareParts && (
            <div className="flex flex-wrap items-center gap-1 bg-zinc-950 border border-zinc-800 rounded-lg p-1">
              {[
                { id: "all", label: "All HP" },
                { id: "under-5", label: "< 5 HP" },
                { id: "5-7", label: "5 – 7.5 HP" },
                { id: "8-10", label: "8 – 10 HP" },
                { id: "10-plus", label: "10+ HP" }
              ].map((hp) => (
                <button
                  key={hp.id}
                  aria-pressed={hpRange === hp.id}
                  onClick={() => handleHpChange(hp.id)}
                  className={`px-3 py-2.5 min-h-11 rounded text-xs font-medium transition-colors ${
                    hpRange === hp.id
                      ? "bg-lime-500 text-black font-bold"
                      : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                  }`}
                >
                  {hp.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {category.slug === "power-weeders" && [
          { name: "Transmission", value: transmission, param: "transmission" },
          { name: "Rotary type", value: rotary, param: "rotary" },
        ].map((facet) => <label key={facet.param} className="text-sm text-zinc-200">{facet.name}
          <select className="ml-2 min-h-11 bg-zinc-950 border border-zinc-700 rounded p-2" value={facet.value} onChange={(event) => {
            const value = event.target.value;
            updateUrl(search, fuel, hpRange, facet.param === "transmission" ? value : transmission, facet.param === "rotary" ? value : rotary);
          }}>
            <option value="all">All</option>
            {[...new Set(items.flatMap((p) => productSpecifications(p).filter((s) => s.name === facet.name).map((s) => s.value)))].sort().map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>)}
        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="text-xs text-zinc-400 hover:text-lime-400 flex items-center gap-1 transition-colors ml-auto"
          >
            <RotateCcw className="h-3 w-3" /> Reset Filters
          </button>
        )}
      </div>
      )}

      {/* Results Grid */}
      {filteredItems.length === 0 ? (
        <div className="border border-zinc-800 bg-surface-dark p-12 text-center rounded-xl">
          <p className="text-zinc-300 font-semibold">No models match your selected filter criteria.</p>
          <p className="text-xs text-zinc-500 mt-1">Try clearing your filters or contact our B2B desk for custom configurations.</p>
          <button
            onClick={resetFilters}
            className="mt-5 bg-zinc-800 hover:bg-zinc-700 text-white font-medium px-5 py-2.5 rounded-md text-xs inline-flex items-center gap-2"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
