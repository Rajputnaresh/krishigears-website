"use client";
import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { CATEGORIES, PRODUCTS, FARMINGTOOLS_URL } from "@/data/catalog";

const ALIAS_MAP = {
  ks1000: "kg-170f",
  "sc-1000": "kg-170f",
  sc1000: "kg-170f",
  kg186: "kg-186",
  kg186br: "kg-186",
  tr15d: "tr15d",
  fd16: "fd16",
  eea700: "eea700",
  "188fa": "188d",
  "1200k": "188d",
  "186fa": "186",
  x11150: "1150",
  x11150e: "1150",
  b1000d: "1000d",
  dw950a: "950a",
  "7hp": "7.5hp",
  "70hp": "7.5hp",
};

const SYNONYMS = [
  [/\b(kadba\s*kutti|chara\s*cutter|chara\s*machine|fodder\s*cutter)\b/gi, "chaff cutter"],
  [/\b(ghas\s*katne|grass\s*cutter|weed\s*cutter)\b/gi, "brush cutter"],
  [/\b(rotavator|rototiller|roto\s*tiller|kheti\s*machine|power\s*tiller)\b/gi, "power weeder"],
  [/\b(back\s*rotary|rear\s*tine|pichhe\s*rotary)\b/gi, "back rotary"],
  [/\b(bore\s*machine|gadda\s*machine|hole\s*digger|post\s*hole)\b/gi, "earth auger"],
  [/\b(dhan\s*katne|gehu\s*katne|crop\s*harvester)\b/gi, "reaper"],
  [/\b(paani\s*pump|pani\s*pump)\b/gi, "water pump"],
  [/\b(drier|dryer|food\s*dryer)\b/gi, "dehydrator"],
  [/\b(lakdi\s*katne|wood\s*cutter)\b/gi, "chainsaw"],
  [/\b(dawai\s*spray|fawara)\b/gi, "sprayer"],
  [/\b(aata\s*chakki|atta\s*chakki|flour\s*mill)\b/gi, "pulverizer"],
  [/\b7(?:\.0)?\s*hp\b/gi, "7.5hp"],
];

const compact = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");

function normalizeQuery(raw) {
  let q = String(raw || "").trim().toLowerCase();
  if (!q) return "";
  const ck = compact(q);
  if (ALIAS_MAP[ck]) q = ALIAS_MAP[ck];
  for (const [re, rep] of SYNONYMS) {
    q = q.replace(re, rep);
  }
  return q.trim();
}

function buildSearchBlob(prod) {
  const specs = prod.specs
    ? Object.entries(prod.specs).map(([k, v]) => `${k} ${v}`).join(" ")
    : "";
  const features = (prod.features || []).join(" ");
  const apps = (prod.applications || []).join(" ");
  return [
    prod.name,
    prod.model,
    prod.slug,
    prod.brand,
    (prod.category || "").replace(/-/g, " "),
    (prod.badges || []).join(" "),
    specs,
    features,
    apps,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

const INTENT_RULES = [
  { qRe: /\b(auger|earthing|post\s*hole|gadda|bore\s*machine)\b/i, allowRe: /auger|earthing|eea700|ea\d/i },
  { qRe: /\b(trencher|trench\s*digger|ditcher)\b/i, allowRe: /trench|ditch|tr15d/i },
  { qRe: /\b(dehydrator|food\s*dryer|freeze\s*dryer)\b/i, allowRe: /dehydrat|kg-fd|kg-sd|kg-dfd/i },
  { qRe: /\b(chainsaw|chain\s*saw|wood\s*cutter)\b/i, allowRe: /chainsaw|chain\s*saw|cs-?\d|st520/i },
  { qRe: /\b(chaff|kadba|chara|fodder|kutti)\b/i, allowRe: /chaff|fodder|kutti|9z-|cc-?0/i },
  { qRe: /\b(brush\s*cutter|grass\s*cutter|trimmer)\b/i, allowRe: /brush|grass|trimmer|hedge|bch-|gx35|gx50/i },
  { qRe: /\b(reaper|harvester)\b/i, allowRe: /reaper|harvester|4g120|2fp|2fd|3fd|cr120/i },
  { qRe: /\b(pallet\s*truck|stacker|drum\s*(?:lifter|trolley|carrier|tipper)|scissor\s*lift|platform\s*trolley|material\s*handling)\b/i, allowRe: /pallet|stacker|drum|scissor|platform\s*trolley|material\s*handling/i },
  { qRe: /\b(pulverizer|chakki|atta|flour\s*mill|masala|oil\s*expeller|dough|vegetable\s*cutter|gravy|khoya|mawa|namkeen|deoiler)\b/i, allowRe: /pulveriz|chakki|atta|flour|masala|spice|oil\s*expell|dough|vegetable|gravy|khoya|mawa|namkeen|deoiler|mixer\s*grinder|food\s*process/i },
  { qRe: /\b(power\s*weeder|back\s*rotary|rear\s*rotary|rotavator|tiller|weeder)\b/i, allowRe: /weeder|tiller|rotary|rotavator|170f|177f|186|188d|950a/i },
  { qRe: /\b(water\s*pump|irrigation\s*pump)\b/i, allowRe: /water\s*pump|wp-?\d|mswp/i },
  { qRe: /\b(sprayer|htp)\b/i, allowRe: /spray|htp|knapsack|psk/i },
  { qRe: /\b(lawn\s*mower|mower)\b/i, allowRe: /lawn\s*mower|mower|lmp-|lm-?\d/i },
];

function detectFuel(prod) {
  const txt = `${prod.name || ""} ${(prod.specs && (prod.specs.Fuel || prod.specs["Fuel Type"] || prod.specs.Engine)) || ""}`.toLowerCase();
  if (/diesel/.test(txt)) return "Diesel";
  if (/battery|cordless|lithium/.test(txt)) return "Battery";
  if (/electric|220v|400w|watt/.test(txt) && !/petrol|diesel/.test(txt)) return "Electric";
  if (/petrol|gasoline|2-?stroke|4-?stroke|ohv/.test(txt)) return "Petrol";
  if (/manual|hand\s*pallet/.test(txt)) return "Manual";
  return "";
}

function ProductsInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") || searchParams.get("search") || "";
  const initialCat = searchParams.get("cat") || "all";
  const initialBrand = searchParams.get("brand") || "all";
  const initialFuel = searchParams.get("fuel") || "all";
  const initialSort = searchParams.get("sort") || "relevance";

  const [query, setQuery] = useState(initialQ);
  const [activeCat, setActiveCat] = useState(initialCat);
  const [activeBrand, setActiveBrand] = useState(initialBrand);
  const [activeFuel, setActiveFuel] = useState(initialFuel);
  const [sortBy, setSortBy] = useState(initialSort);

  useEffect(() => {
    const urlQ = searchParams.get("q") || searchParams.get("search") || "";
    if (urlQ !== query) setQuery(urlQ);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const indexed = useMemo(
    () =>
      PRODUCTS.map((p) => {
        const blob = buildSearchBlob(p);
        const identity = [p.name, p.model, p.slug, p.brand, (p.category || "").replace(/-/g, " ")].filter(Boolean).join(" ");
        return {
          prod: p,
          blob,
          identityLc: identity.toLowerCase(),
          fuel: detectFuel(p),
          compactBlob: compact(identity),
          compactName: compact(p.name + " " + (p.model || "")),
        };
      }),
    []
  );

  const normalizedQ = useMemo(() => normalizeQuery(query), [query]);

  /* Base intent-filtered matches BEFORE category/brand/fuel facets so facet counts stay dynamic */
  const queryMatches = useMemo(() => {
    if (!normalizedQ) return indexed;
    const rule = INTENT_RULES.find((r) => r.qRe.test(normalizedQ));
    const tokens = normalizedQ.split(/\s+/).filter(Boolean);
    const cq = compact(normalizedQ);
    const scored = indexed
      .map((item) => {
        if (rule && !rule.allowRe.test(item.identityLc)) return null;
        let score = 0;
        if (cq && item.compactName.includes(cq)) score += 100;
        else if (cq && item.compactBlob.includes(cq)) score += 70;
        let matched = 0;
        for (const t of tokens) {
          const ct = compact(t);
          if (item.identityLc.includes(t) || (ct.length >= 2 && item.compactBlob.includes(ct))) {
            matched += 1;
            if ((item.prod.name || "").toLowerCase().includes(t)) score += 25;
            if ((item.prod.model || "").toLowerCase().includes(t)) score += 25;
            else score += 12;
          } else if (!rule && item.blob.includes(t)) {
            matched += 1;
            score += 3;
          }
        }
        if (matched < tokens.length && score < 70) return null;
        if (String(item.prod.brand || "").toLowerCase() === "krishigears") score += 1;
        return { item, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.item);
    return scored;
  }, [indexed, normalizedQ]);

  const facetOptions = useMemo(() => {
    const cats = new Map();
    const brands = new Map();
    const fuels = new Map();
    for (const x of queryMatches) {
      if (x.prod.category) cats.set(x.prod.category, (cats.get(x.prod.category) || 0) + 1);
      if (x.prod.brand) brands.set(x.prod.brand, (brands.get(x.prod.brand) || 0) + 1);
      if (x.fuel) fuels.set(x.fuel, (fuels.get(x.fuel) || 0) + 1);
    }
    return {
      cats: [...cats.entries()].sort((a, b) => b[1] - a[1]),
      brands: [...brands.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12),
      fuels: [...fuels.entries()].sort((a, b) => b[1] - a[1]),
    };
  }, [queryMatches]);

  const filtered = useMemo(() => {
    let list = queryMatches.filter((x) => {
      if (activeCat !== "all" && x.prod.category !== activeCat) return false;
      if (activeBrand !== "all" && x.prod.brand !== activeBrand) return false;
      if (activeFuel !== "all" && x.fuel !== activeFuel) return false;
      return true;
    }).map((x) => x.prod);
    if (sortBy === "price-asc") list = [...list].sort((a, b) => (a.price || 1e12) - (b.price || 1e12));
    else if (sortBy === "price-desc") list = [...list].sort((a, b) => (b.price || 0) - (a.price || 0));
    else if (sortBy === "name-asc") list = [...list].sort((a, b) => String(a.name || "").localeCompare(String(b.name || "")));
    return list;
  }, [queryMatches, activeCat, activeBrand, activeFuel, sortBy]);

  const syncUrl = (nextQ, nextCat, nextBrand = activeBrand, nextFuel = activeFuel, nextSort = sortBy) => {
    const params = new URLSearchParams();
    if (nextQ.trim()) params.set("q", nextQ.trim());
    if (nextCat && nextCat !== "all") params.set("cat", nextCat);
    if (nextBrand && nextBrand !== "all") params.set("brand", nextBrand);
    if (nextFuel && nextFuel !== "all") params.set("fuel", nextFuel);
    if (nextSort && nextSort !== "relevance") params.set("sort", nextSort);
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  };

  const resetAll = () => {
    setQuery("");
    setActiveCat("all");
    setActiveBrand("all");
    setActiveFuel("all");
    setSortBy("relevance");
    syncUrl("", "all", "all", "all", "relevance");
  };

  const quickChips = ["7.5HP Power Weeder", "Back Rotary", "TR15D Trencher", "Food Dehydrator", "Earth Auger", "Hand Pallet Truck", "Masala Grinder", "Brush Cutter"];
  const isSearching = Boolean(query.trim());
  const hasFilters = activeCat !== "all" || activeBrand !== "all" || activeFuel !== "all" || sortBy !== "relevance";

  return (
    <div data-testid="products-page" className="kg-section bg-background text-zinc-100">
      <div className="max-w-[1400px] mx-auto">
        {!isSearching ? (
          <>
            <div className="kg-eyebrow">Products We Supply</div>
            <h1 className="kg-h1 mt-4 max-w-3xl text-white">
              Certified Commercial Farm Machinery & Genuine Spares for <span className="text-lime-500">dealers, bulk buyers, FPOs, contractors, institutions and OEM distribution.</span>
            </h1>
            <p className="text-zinc-300 mt-4 max-w-2xl leading-relaxed text-sm">
              Explore KrishiGears catalogue models for dealers, bulk buyers, FPOs, contractors, institutions and OEM distribution. Retail buyers can browse separate listings on FarmingTools.in.
            </p>
          </>
        ) : (
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
            <h1 className="text-xl md:text-2xl font-display font-bold text-white">
              Results for &ldquo;{query}&rdquo; <span className="text-lime-400 text-base font-mono tabular-nums">({filtered.length})</span>
            </h1>
            <button type="button" onClick={resetAll} className="text-xs text-lime-400 hover:underline font-semibold">
              Clear search &amp; filters
            </button>
          </div>
        )}

        {/* Compact Smart Catalog Search + Post-Search Filters */}
        <div className={`${isSearching ? "mt-2" : "mt-6"} p-3.5 md:p-4 rounded-xl border border-zinc-800 bg-zinc-950/85 space-y-2.5`}>
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              syncUrl(query, activeCat);
            }}
            className="flex flex-col sm:flex-row gap-2"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  const val = e.target.value;
                  setQuery(val);
                  setActiveCat("all");
                  setActiveBrand("all");
                  setActiveFuel("all");
                  syncUrl(val, "all", "all", "all", sortBy);
                }}
                placeholder="Search by model (KG-186, 950A, TR15D), machine type, or Hinglish…"
                aria-label="Search KrishiGears catalog"
                className="w-full min-h-11 pl-10 pr-10 rounded-lg bg-zinc-900 border border-zinc-700 text-white placeholder:text-zinc-400 focus:outline-none focus:border-lime-500 text-sm"
              />
              {query && (
                <button
                  type="button"
                  onClick={resetAll}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 inline-flex items-center justify-center rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <button
              type="submit"
              className="min-h-11 px-5 rounded-lg bg-lime-500 hover:bg-lime-400 text-black font-bold text-sm transition"
            >
              Search
            </button>
            <select
              aria-label="Sort results"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                syncUrl(query, activeCat, activeBrand, activeFuel, e.target.value);
              }}
              className="min-h-11 px-3 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-200 text-xs font-semibold focus:outline-none focus:border-lime-500"
            >
              <option value="relevance">Sort: Relevance</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </form>

          {!isSearching && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 mr-1">Popular:</span>
              {quickChips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => {
                    setQuery(chip);
                    setActiveCat("all");
                    setActiveBrand("all");
                    setActiveFuel("all");
                    syncUrl(chip, "all", "all", "all", sortBy);
                  }}
                  className="px-2.5 py-1 rounded-full text-xs font-semibold border border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-lime-500 hover:text-lime-400 transition"
                >
                  {chip}
                </button>
              ))}
            </div>
          )}

          {/* Post-Search Facet Filters */}
          {(facetOptions.cats.length > 1 || facetOptions.brands.length > 1 || facetOptions.fuels.length > 1 || hasFilters) && (
            <div className="pt-2 border-t border-zinc-800/80 space-y-2 text-xs">
              {facetOptions.cats.length > 1 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 w-16">Category</span>
                  {facetOptions.cats.map(([cat, cnt]) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        const next = activeCat === cat ? "all" : cat;
                        setActiveCat(next);
                        syncUrl(query, next, activeBrand, activeFuel, sortBy);
                      }}
                      className={`px-2.5 py-1 rounded-full border font-semibold transition ${
                        activeCat === cat ? "bg-lime-500/20 border-lime-500 text-lime-300" : "bg-zinc-900 border-zinc-700 text-zinc-300 hover:border-lime-500"
                      }`}
                    >
                      {cat.replace(/-/g, " ")} <span className="opacity-70">{cnt}</span>
                    </button>
                  ))}
                </div>
              )}
              {facetOptions.fuels.length > 1 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 w-16">Fuel</span>
                  {facetOptions.fuels.map(([fuel, cnt]) => (
                    <button
                      key={fuel}
                      type="button"
                      onClick={() => {
                        const next = activeFuel === fuel ? "all" : fuel;
                        setActiveFuel(next);
                        syncUrl(query, activeCat, activeBrand, next, sortBy);
                      }}
                      className={`px-2.5 py-1 rounded-full border font-semibold transition ${
                        activeFuel === fuel ? "bg-lime-500/20 border-lime-500 text-lime-300" : "bg-zinc-900 border-zinc-700 text-zinc-300 hover:border-lime-500"
                      }`}
                    >
                      {fuel} <span className="opacity-70">{cnt}</span>
                    </button>
                  ))}
                </div>
              )}
              {facetOptions.brands.length > 1 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 w-16">Brand</span>
                  {facetOptions.brands.map(([brand, cnt]) => (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => {
                        const next = activeBrand === brand ? "all" : brand;
                        setActiveBrand(next);
                        syncUrl(query, activeCat, next, activeFuel, sortBy);
                      }}
                      className={`px-2.5 py-1 rounded-full border font-semibold transition ${
                        activeBrand === brand ? "bg-lime-500/20 border-lime-500 text-lime-300" : "bg-zinc-900 border-zinc-700 text-zinc-300 hover:border-lime-500"
                      }`}
                    >
                      {brand} <span className="opacity-70">{cnt}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Category cards (shown when not actively searching) */}
        {!query && (
          <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {CATEGORIES.map((c) => {
              const Icon = c.icon;
              return (
                <Link
                  key={c.slug}
                  href={`/products/category/${c.slug}`}
                  data-testid={`products-cat-${c.slug}`}
                  className="kg-card group overflow-hidden flex flex-col border-zinc-800 bg-surface"
                >
                  <div className="aspect-square bg-zinc-900 relative overflow-hidden">
                    <img src={c.image} alt={c.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-105 transition duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                    <Icon className="absolute top-4 left-4 h-6 w-6 text-lime-500" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="text-xs tracking-[0.25em] uppercase text-lime-400 font-bold">Category</div>
                      <div className="font-display font-bold text-lg leading-tight mt-1 text-white">{c.name}</div>
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <span className="text-xs text-zinc-400">{(c.short || "Explore category").slice(0, 36)}…</span>
                    <ArrowRight className="h-4 w-4 text-lime-400 group-hover:translate-x-1 transition" />
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* Commercial Models Grid */}
        <div className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-zinc-800">
            <div>
              <div className="kg-eyebrow">Catalogue Models</div>
              <h2 className="kg-h2 mt-1 text-white">
                {query ? `Search Results (${filtered.length})` : "Commercial Farm Equipment & Fitment Spares"}
              </h2>
            </div>
            <Link href="/bulk-order" className="text-xs text-lime-400 hover:underline">
              Request Price List & Quotation →
            </Link>
          </div>

          {filtered.length === 0 ? (
            <div className="p-8 rounded-xl border border-zinc-800 bg-zinc-950 text-center space-y-4">
              <p className="text-white font-bold text-lg">No matching model for &ldquo;{query}&rdquo;</p>
              <p className="text-zinc-400 text-sm">Try a broader keyword (e.g., power weeder, diesel, back rotary, trencher) or ask our desk directly.</p>
              <a
                href={`https://wa.me/916006078815?text=${encodeURIComponent(`Hello KrishiGears, I searched for "${query}" on krishigears.com. Please share matching models and quotation.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 px-6 rounded-lg bg-lime-500 hover:bg-lime-400 text-black font-bold text-sm"
              >
                Ask on WhatsApp (+91 60060 78815)
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((prod) => (
                <div key={prod.slug} className="kg-card p-5 border border-zinc-800 bg-surface rounded-lg flex flex-col justify-between group hover:border-lime-500/40 transition">
                  <div>
                    <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
                      <span className="text-lime-400 font-bold uppercase tracking-wider">{prod.category.replace(/-/g, " ")}</span>
                      <span>{prod.model}</span>
                    </div>
                    <h3 className="font-display font-bold text-white text-base group-hover:text-lime-400 transition-colors">
                      {prod.name}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-2 line-clamp-2">
                      {prod.features?.[0] || "Heavy-duty commercial agricultural machine with GST invoice and model-verified specs."}
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-zinc-800/70 text-sm font-semibold text-lime-400">Wholesale quotation on request</div>
                  <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between">
                    <Link
                      href={`/products/${prod.slug}`}
                      className="text-xs font-bold text-lime-400 hover:text-lime-300 inline-flex items-center gap-1"
                    >
                      View Specs <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href={`/products/category/${prod.category}`}
                      className="text-xs text-zinc-400 hover:text-white transition-colors"
                    >
                      Category Hub →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* B2B Procurement FAQ */}
        <div className="mt-16 bg-zinc-950 border border-zinc-800 p-8 rounded-xl space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-bold text-lime-400 uppercase tracking-widest">B2B Wholesale Procurement Guide</span>
            <h2 className="text-xl md:text-2xl font-display font-bold text-white">
              Commercial Farm Machinery Supply & Dealership FAQ
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 text-sm">
            <div className="space-y-2 border border-zinc-850 p-4 rounded-lg bg-zinc-900/30">
              <h3 className="font-bold text-white text-sm">How do machinery dealers and retailers place wholesale orders?</h3>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Dealers can order directly through our Jaipur central desk by submitting an inquiry on our portal or contacting our B2B desk via WhatsApp (+91 60060 78815). We provide standard GST invoices with input tax credit and fast dispatch across all 740 districts.
              </p>
            </div>
            <div className="space-y-2 border border-zinc-850 p-4 rounded-lg bg-zinc-900/30">
              <h3 className="font-bold text-white text-sm">What is the introductory MOQ for new authorized dealers?</h3>
              <p className="text-zinc-400 text-xs leading-relaxed">
                KrishiGears allows new rural machinery shops to start with as few as 2 to 3 units per batch, allowing you to test local farmer demand with zero speculative inventory risk.
              </p>
            </div>
            <div className="space-y-2 border border-zinc-850 p-4 rounded-lg bg-zinc-900/30">
              <h3 className="font-bold text-white text-sm">Are KrishiGears models supported for Government Subsidy documentation?</h3>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Yes, we supply GST tax invoices with HSN codes and serialized engine documentation for State DBT Agriculture portals. Confirm model-specific test report eligibility for your state scheme before booking.
              </p>
            </div>
            <div className="space-y-2 border border-zinc-850 p-4 rounded-lg bg-zinc-900/30">
              <h3 className="font-bold text-white text-sm">How fast are replacement spare parts dispatched to workshops?</h3>
              <p className="text-zinc-400 text-xs leading-relaxed">
                All high-wear spare parts including carburetors, recoil starters, Viton oil seals, and 32-piece blade sets are procured per verified order and dispatched via tracked carriers.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 border border-lime-500/30 bg-lime-500/5 p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-lg">
          <div>
            <div className="kg-eyebrow">Bulk / Institutional</div>
            <h3 className="font-display font-bold text-2xl mt-2 text-white">Need a bulk quotation or government tender pricing?</h3>
            <p className="text-zinc-300 mt-2 text-sm">FPOs, agri input stores, contractors and institutions — talk to us.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/bulk-order" data-testid="products-bulk-link" className="bg-lime-500 hover:bg-lime-400 text-black font-bold px-6 py-3.5 rounded-md shadow-lg shadow-lime-500/20">Bulk Order Inquiry</Link>
            <Link href="/become-a-dealer" data-testid="products-dealer-link" className="border border-zinc-700 hover:border-lime-500 hover:text-lime-400 text-zinc-200 px-6 py-3.5 font-bold rounded-md">Become Dealer</Link>
            <Link href="/compare" className="border border-zinc-700 hover:border-lime-500 hover:text-lime-400 text-zinc-200 px-6 py-3.5 font-bold rounded-md">Compare KrishiGears vs Alternatives</Link>
            <Link href="/spare-parts/168f-170f-gx35-fitment-guide" className="border border-zinc-700 hover:border-lime-500 hover:text-lime-400 text-zinc-200 px-6 py-3.5 font-bold rounded-md">168F / 170F / GX35 Fitment Guide</Link>
            <a href={FARMINGTOOLS_URL} target="_blank" rel="noreferrer" data-testid="products-buy-online" className="border border-zinc-700 hover:border-lime-500 hover:text-lime-400 text-zinc-200 px-6 py-3.5 font-bold rounded-md">Browse Retail Listings</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  return (
    <Suspense fallback={<div className="kg-section bg-background text-zinc-300 min-h-screen" />}>
      <ProductsInner />
    </Suspense>
  );
}
