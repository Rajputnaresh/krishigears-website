"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FileDown, MessageCircle, Search, X } from "lucide-react";
import type { BrochureItem } from "@/data/brochures";

interface ProductSheetItem {
  slug: string;
  name: string;
  model: string;
  category: string;
  sizeKb: number;
}

interface BrochuresBrowserProps {
  brochures: BrochureItem[];
  productSheets: ProductSheetItem[];
  whatsapp: string;
}

const FILTER_GROUPS = [
  { id: "all", label: "All Categories" },
  { id: "power-weeders", label: "Power Weeders" },
  { id: "food-processing-machinery", label: "Food & Dehydrators" },
  { id: "material-handling-equipment", label: "Material Handling" },
  { id: "sprayers", label: "Sprayers & Pumps" },
  { id: "brush-cutters", label: "Brush Cutters & Land" },
  { id: "crop-reapers", label: "Reapers & Trenchers" },
];

function matchesGroup(b: BrochureItem, groupId: string): boolean {
  if (groupId === "all") return true;
  if (groupId === "sprayers") {
    return b.categorySlugs.some((c) => c === "sprayers" || c === "htp-sprayers" || c === "water-pumps");
  }
  if (groupId === "brush-cutters") {
    return b.categorySlugs.some((c) => c === "brush-cutters" || c === "earth-augers" || c === "lawn-mowers");
  }
  if (groupId === "crop-reapers") {
    return b.categorySlugs.includes("crop-reapers") || b.slug === "kg-tr15d-portable-chain-trencher";
  }
  return b.categorySlugs.includes(groupId);
}

export default function BrochuresBrowser({
  brochures,
  productSheets,
  whatsapp,
}: BrochuresBrowserProps) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("all");

  const q = query.trim().toLowerCase();

  const filteredBrochures = useMemo(
    () =>
      brochures.filter((b) => {
        if (!matchesGroup(b, group)) return false;
        if (!q) return true;
        return `${b.title} ${b.subtitle} ${b.models} ${b.hsnNote} ${b.waKeyword}`.toLowerCase().includes(q);
      }),
    [brochures, group, q]
  );

  const matchingProductSheets = useMemo(() => {
    if (q.length < 2) return [];
    return productSheets
      .filter((p) => `${p.name} ${p.model} ${p.slug} ${p.category}`.toLowerCase().includes(q))
      .slice(0, 24);
  }, [productSheets, q]);

  return (
    <div className="space-y-8">
      {/* Search + Category Filter Bar */}
      <section className="rounded-2xl border border-zinc-700/80 bg-zinc-950/90 p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search 14 range brochures & ${productSheets.length} 1-page model PDFs (e.g. TR15D, FD16, MHE-308, 186BR)…`}
              aria-label="Search product brochures and specification sheets"
              className="w-full min-h-[46px] rounded-xl border border-zinc-700 bg-zinc-900 pl-10 pr-10 text-sm text-white placeholder:text-zinc-400 focus:border-lime-400 focus:outline-none focus:ring-2 focus:ring-lime-400/30"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-800 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
          <span className="text-xs font-mono text-zinc-300 whitespace-nowrap">
            {filteredBrochures.length} range PDFs{q.length >= 2 ? ` · ${matchingProductSheets.length} model sheets` : ""}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTER_GROUPS.map((fg) => {
            const active = group === fg.id;
            return (
              <button
                key={fg.id}
                type="button"
                onClick={() => setGroup(fg.id)}
                className={`min-h-[38px] rounded-full px-3.5 py-1.5 text-xs font-bold border transition cursor-pointer ${
                  active
                    ? "bg-lime-500 text-black border-lime-400"
                    : "bg-zinc-900 text-zinc-200 border-zinc-700 hover:border-lime-500/60 hover:text-lime-300"
                }`}
              >
                {fg.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Instant Model Spec Sheet Results when searching */}
      {q.length >= 2 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-lg font-bold text-white">
              Matching 1-Page Model Spec Sheets ({matchingProductSheets.length}
              {matchingProductSheets.length === 24 ? "+" : ""})
            </h2>
            <Link href="/products" className="text-xs font-bold text-lime-400 hover:underline">
              Browse all products →
            </Link>
          </div>
          {matchingProductSheets.length === 0 ? (
            <p className="text-sm text-zinc-400 rounded-xl border border-zinc-800 bg-zinc-950/60 p-4">
              No individual model spec sheet matched “{query}”. Try a model code like <code>TR15D</code>,{" "}
              <code>FD16</code>, <code>MHE-308</code>, or <code>KG-186</code>.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {matchingProductSheets.map((p) => (
                <div
                  key={p.slug}
                  className="flex items-center justify-between gap-3 rounded-xl border border-zinc-700/80 bg-zinc-950/90 p-3.5"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono font-bold text-emerald-300 truncate">{p.model}</div>
                    <div className="text-sm font-bold text-white truncate">{p.name}</div>
                    <div className="text-xs text-zinc-400">{p.sizeKb} KB · 1-page A4 PDF</div>
                  </div>
                  <a
                    href={`/brochures/products/${p.slug}.pdf`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-lime-500 hover:bg-lime-400 px-3.5 py-2 text-xs font-extrabold text-black whitespace-nowrap transition"
                  >
                    <FileDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    PDF
                  </a>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Range Brochure Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBrochures.map((b) => {
          const isCookbook = b.slug === "krishigears-food-dehydrator-cookbook-2026";
          const waHref = isCookbook
            ? `https://api.whatsapp.com/send?phone=${whatsapp}&text=${encodeURIComponent(
                `Hi KrishiGears, I downloaded the free ${b.title}. Please share dehydrator model options & availability.`
              )}&utm_source=website&utm_medium=whatsapp&utm_campaign=brochures_hub`
            : `https://api.whatsapp.com/send?phone=${whatsapp}&text=${encodeURIComponent(
                `Hi KrishiGears, I reviewed the ${b.title} brochure (${b.waKeyword}). Please share written quotation with freight and GST.`
              )}&utm_source=website&utm_medium=whatsapp&utm_campaign=brochures_hub`;
          return (
            <article
              key={b.slug}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-950/85 p-6 space-y-5 hover:border-lime-500/50 transition"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="rounded-full bg-emerald-500/15 border border-emerald-500/40 px-2.5 py-1 text-emerald-300 font-semibold">
                    {b.models}
                  </span>
                  <span className="text-zinc-300 whitespace-nowrap">{b.sizeKb} KB PDF</span>
                </div>
                <h2 className="font-display text-xl font-bold text-white leading-snug">{b.title}</h2>
                <p className="text-sm text-zinc-200 leading-relaxed">{b.subtitle}</p>
                <p className="text-xs text-zinc-300 font-mono">{b.hsnNote}</p>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-2 border-t border-zinc-800/80">
                <a
                  href={b.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-lime-500 hover:bg-lime-400 px-4 py-2 text-sm font-bold text-black transition"
                >
                  <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Download PDF
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-zinc-600 hover:border-lime-400 hover:text-lime-300 px-3.5 py-2 text-sm font-semibold text-zinc-100 transition whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {isCookbook ? "Ask" : "Quote"}
                </a>
              </div>
            </article>
          );
        })}
      </section>

      <p className="text-xs text-zinc-400">
        *Indicative HSN classifications and GST rates shown for reference only. Exact applicable HSN code, GST rate,
        landed transport freight, and machine configuration are confirmed on the final written GST quotation / tax
        invoice issued by KRISHIGEARS INDIA PRIVATE LIMITED.
      </p>
    </div>
  );
}
