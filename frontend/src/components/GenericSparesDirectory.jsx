"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, Plus, Check, Copy, MessageCircle, X, Layers } from "lucide-react";
import { COMPANY } from "@/data/catalog";

const PAGE_SIZE = 40;

// Static SSR index for search crawlers & zero-layout-shift initial paint (counts match exported JSON).
const STATIC_SECTIONS = [
  ["Gearbox Parts (171 / 105-135)", 264],
  ["Brush Cutter Accessories & Parts", 249],
  ["Diesel Weeder (173F / 178F / 186F)", 210],
  ['Water Pump Spares (1.5" / 2" / 3")', 131],
  ["Pressure Washer Parts", 116],
  ["Seeder Parts", 113],
  ["58cc Chainsaw Parts", 101],
  ["Petrol Weeder (170F)", 69],
  ["HTP Power Sprayer Parts", 61],
  ["2/4-Stroke Portable Sprayer Parts", 58],
  ["Spray Guns & Brass Fittings", 58],
  ["Fogging Machine Parts", 57],
  ["Earth Auger Parts & Bits", 46],
  ["Chaff Cutter Parts (Generic)", 42],
  ["Rotary Hoe Parts", 34],
  ["Rice Mill Parts (Generic)", 31],
  ["63cc Mini Tiller Parts", 29],
  ["Wood Chipper Parts", 28],
  ["Boom Sprayer Parts", 27],
  ["Battery Sprayer Parts", 22],
];

const FACET_LABELS = {
  engine_code: "Engine Code",
  shaft_mm: "Shaft (mm)",
  splines: "Splines (T)",
  cc: "Displacement (cc)",
  port_in: "Port (in)",
};

function formatSpecBadges(attrs) {
  if (!attrs) return [];
  const badges = [];
  if (attrs.engine_code) badges.push(attrs.engine_code);
  if (attrs.cc) badges.push(`${attrs.cc}cc`);
  if (attrs.shaft_mm) badges.push(`${attrs.shaft_mm}mm`);
  if (attrs.splines) badges.push(`${attrs.splines}T`);
  if (attrs.port_in) badges.push(`${attrs.port_in}"`);
  return badges;
}

export default function GenericSparesDirectory({ location = "India" }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [sectionIdx, setSectionIdx] = useState(-1);
  const [facetsSel, setFacetsSel] = useState({});
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [basket, setBasket] = useState({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch("/data/generic-spares-b2b.json", { cache: "force-cache" })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (alive) setData(json);
      })
      .catch(() => {
        if (alive) setError("Could not load the 1,746-SKU directory right now. Use WhatsApp below for immediate lookup.");
      });
    return () => {
      alive = false;
    };
  }, []);

  const sections = data?.sections || STATIC_SECTIONS;

  const filtered = useMemo(() => {
    if (!data?.rows) return [];
    const q = query.trim().toLowerCase();
    const activeFacets = Object.entries(facetsSel).filter(([, v]) => Boolean(v));
    return data.rows.filter((r) => {
      if (sectionIdx >= 0 && r.g !== sectionIdx) return false;
      if (activeFacets.length > 0) {
        const attrs = r.e || {};
        for (const [k, v] of activeFacets) {
          if (attrs[k] !== v) return false;
        }
      }
      if (!q) return true;
      const secName = (sections[r.g]?.[0] || "").toLowerCase();
      return (
        r.s.toLowerCase().includes(q) ||
        (r.c && r.c.toLowerCase().includes(q)) ||
        r.n.toLowerCase().includes(q) ||
        secName.includes(q)
      );
    });
  }, [data, query, sectionIdx, facetsSel, sections]);

  const shown = filtered.slice(0, visibleCount);
  const selectedItems = Object.values(basket);

  function toggleBasket(row) {
    setBasket((prev) => {
      const next = { ...prev };
      if (next[row.s]) {
        delete next[row.s];
      } else {
        next[row.s] = {
          s: row.s,
          c: row.c,
          n: row.n,
          sec: sections[row.g]?.[0] || "",
        };
      }
      return next;
    });
  }

  function resetFilters() {
    setQuery("");
    setSectionIdx(-1);
    setFacetsSel({});
    setVisibleCount(PAGE_SIZE);
  }

  const rfqText = useMemo(() => {
    const lines = selectedItems.map(
      (it, idx) => `${idx + 1}. ${it.s}${it.c ? ` (${it.c})` : ""} — ${it.n}`
    );
    return `Namaste KrishiGears B2B Parts Desk, please send a wholesale quotation & fitment confirmation for ${location}:\n${lines.join("\n")}\nTotal SKUs: ${selectedItems.length}. Qty per SKU: `;
  }, [selectedItems, location]);

  async function copyRfq() {
    try {
      await navigator.clipboard.writeText(rfqText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  }

  const facetKeys = Object.keys(FACET_LABELS).filter(
    (k) => (data?.facets?.[k] || []).length > 0
  );

  return (
    <section
      id="generic-spares-directory"
      data-testid="generic-spares-directory"
      className="kg-section bg-zinc-950 border-t border-zinc-800"
    >
      <div className="max-w-[1200px] mx-auto space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3">
              <Layers className="h-3.5 w-3.5" /> Complete Generic Parts Directory · Quote-Only
            </div>
            <h2 className="kg-h2 text-white">
              Search All <span className="text-lime-400">1,746</span> Universal Spare Parts
            </h2>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
              Indexed by KrishiGears part code (<span className="font-mono text-zinc-200">L0001–L1746</span>), reference code, engine family and shaft size. Aftermarket parts are supplied strictly under generic / engine-code compatibility (never misrepresented as third-party OEM). B2B wholesale pricing is quote-only; for single-piece retail estimates visit{" "}
              <a
                href="https://farmingtools.in/pages/spare-parts"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lime-400 underline underline-offset-2 hover:text-lime-300"
              >
                FarmingTools.in
              </a>
              .
            </p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-right">
            <div className="text-[11px] uppercase tracking-wider text-zinc-400 font-bold">Matching SKUs</div>
            <div className="text-2xl font-extrabold text-lime-400 tabular-nums">
              {data ? filtered.length.toLocaleString("en-IN") : "1,746"}
            </div>
          </div>
        </div>

        {/* Search + Spec Facets */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4 space-y-4">
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
            <div className="relative lg:col-span-5">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Search L0564, DE-1071, recoil, 28mm, injector, HTP…"
                aria-label="Search 1,746 generic spare parts"
                className="h-[44px] w-full rounded-xl border border-zinc-700 bg-zinc-950 pl-10 pr-3 text-sm text-white placeholder:text-zinc-500 focus:border-lime-500 focus:outline-none"
              />
            </div>
            <div className="lg:col-span-7 flex flex-wrap gap-2">
              {facetKeys.map((fk) => (
                <select
                  key={fk}
                  aria-label={`Filter by ${FACET_LABELS[fk]}`}
                  value={facetsSel[fk] || ""}
                  onChange={(e) => {
                    const val = e.target.value;
                    setFacetsSel((prev) => ({ ...prev, [fk]: val }));
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className="h-[44px] py-0 leading-normal appearance-none rounded-xl border border-zinc-700 bg-zinc-950 pl-3 pr-8 text-xs font-bold text-zinc-200 focus:border-lime-500 focus:outline-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2364748b%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[right_10px_center]"
                >
                  <option value="">{FACET_LABELS[fk]}: All</option>
                  {(data?.facets?.[fk] || []).map(([val, cnt]) => (
                    <option key={val} value={val}>
                      {val} ({cnt})
                    </option>
                  ))}
                </select>
              ))}
              {(query || sectionIdx >= 0 || Object.values(facetsSel).some(Boolean)) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="h-[44px] inline-flex items-center gap-1 rounded-xl border border-zinc-700 bg-zinc-950 px-3 text-xs font-bold text-zinc-300 hover:border-lime-500 hover:text-lime-400"
                >
                  <X className="h-3.5 w-3.5" /> Reset
                </button>
              )}
            </div>
          </div>

          {/* 20 Category Filter Chips (rendered statically for SSR SEO) */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by machine category">
            <button
              type="button"
              onClick={() => {
                setSectionIdx(-1);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`min-h-[36px] rounded-full border px-3 py-1 text-xs font-bold transition tabular-nums ${
                sectionIdx === -1
                  ? "border-lime-500 bg-lime-500 text-black"
                  : "border-zinc-700 bg-zinc-950 text-zinc-300 hover:border-lime-500"
              }`}
            >
              All ({data?.count || 1746})
            </button>
            {sections.map(([label, cnt], idx) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  setSectionIdx(idx);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`min-h-[36px] rounded-full border px-3 py-1 text-xs font-bold transition tabular-nums ${
                  sectionIdx === idx
                    ? "border-lime-500 bg-lime-500 text-black"
                    : "border-zinc-700 bg-zinc-950 text-zinc-300 hover:border-lime-500"
                }`}
              >
                {label} <span className="opacity-70">({cnt})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Multi-SKU B2B RFQ Basket */}
        {selectedItems.length > 0 && (
          <div className="rounded-2xl border border-lime-500/40 bg-emerald-950/40 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-zinc-100">
              <strong className="text-lime-400 tabular-nums">{selectedItems.length}</strong>{" "}
              part{selectedItems.length === 1 ? "" : "s"} in RFQ list:{" "}
              <span className="font-mono text-xs text-zinc-300">
                {selectedItems.slice(0, 5).map((x) => x.s).join(", ")}
                {selectedItems.length > 5 ? ` +${selectedItems.length - 5} more` : ""}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={copyRfq}
                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-zinc-600 bg-zinc-900 px-3.5 text-xs font-bold text-zinc-100 hover:border-lime-500"
              >
                {copied ? <Check className="h-4 w-4 text-lime-400" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied List" : "Copy RFQ List"}
              </button>
              <a
                href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(rfqText)}`}
                target="_blank"
                rel="noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-lime-500 px-4 text-xs font-extrabold text-black hover:bg-lime-400"
              >
                <MessageCircle className="h-4 w-4" /> Send Bulk RFQ on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setBasket({})}
                className="min-h-[44px] inline-flex items-center rounded-xl border border-zinc-700 px-3 text-xs font-bold text-zinc-300 hover:border-zinc-500"
              >
                Clear
              </button>
            </div>
          </div>
        )}

        {/* Error / Loading / Results Grid */}
        {error ? (
          <div className="rounded-2xl border border-amber-500/40 bg-amber-950/30 p-5 text-sm text-amber-200">
            {error}
          </div>
        ) : !data ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 text-center text-sm text-zinc-400">
            Loading 1,746 generic spare parts…
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 text-center space-y-3">
            <p className="text-sm text-zinc-300">No catalog part matched those filters.</p>
            <a
              href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(`Namaste KrishiGears B2B Parts Desk, I could not find "${query}" in the 1,746-SKU directory. Sending nameplate/part photo.`)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center rounded-xl bg-lime-500 px-5 text-xs font-extrabold text-black hover:bg-lime-400"
            >
              Send Part Photo on WhatsApp →
            </a>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {shown.map((r) => {
                const picked = Boolean(basket[r.s]);
                const badges = formatSpecBadges(r.e);
                return (
                  <div
                    key={r.s}
                    className={`rounded-xl border p-4 flex items-start justify-between gap-3 transition ${
                      picked
                        ? "border-lime-500/70 bg-emerald-950/25"
                        : "border-zinc-800 bg-zinc-900/70 hover:border-zinc-600"
                    }`}
                  >
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-lime-400">{r.s}</span>
                        {r.c ? (
                          <span className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-[11px] text-zinc-300">
                            {r.c}
                          </span>
                        ) : null}
                        <span className="text-[11px] text-zinc-400 truncate">
                          {sections[r.g]?.[0] || ""}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-white leading-snug break-words">
                        {r.n}
                      </h3>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {badges.map((b) => (
                          <span
                            key={b}
                            className="rounded-full border border-emerald-600/40 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700"
                          >
                            {b}
                          </span>
                        ))}
                        <span className="text-[11px] text-zinc-400">Quote-only · Generic compatible</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleBasket(r)}
                      aria-label={picked ? `Remove ${r.s} from RFQ list` : `Add ${r.s} to RFQ list`}
                      className={`shrink-0 min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1 rounded-xl border px-3 text-xs font-bold transition ${
                        picked
                          ? "border-lime-500 bg-lime-500 text-black"
                          : "border-zinc-700 bg-zinc-950 text-zinc-200 hover:border-lime-500 hover:text-lime-400"
                      }`}
                    >
                      {picked ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      <span className="hidden sm:inline">{picked ? "Added" : "RFQ"}</span>
                    </button>
                  </div>
                );
              })}
            </div>

            {filtered.length > visibleCount && (
              <div className="flex flex-col items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                  className="min-h-[44px] rounded-xl border border-zinc-700 bg-zinc-900 px-6 text-sm font-bold text-white hover:border-lime-500 hover:text-lime-400 transition tabular-nums"
                >
                  Show {Math.min(PAGE_SIZE, filtered.length - visibleCount)} more ({filtered.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        )}

        <p className="text-[11px] text-zinc-500 text-center">
          Public catalog codes carry zero dealer/cost pricing. Confirm machine nameplate photo, shaft/bore dimensions, availability, HSN/GST and freight on WhatsApp before ordering.
        </p>
      </div>
    </section>
  );
}
