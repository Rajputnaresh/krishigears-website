"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  Plus,
  Minus,
  Check,
  Copy,
  MessageCircle,
  X,
  ChevronDown,
  Wrench,
  ZoomIn,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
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
  engine_code: "Engine",
  shaft_mm: "Shaft",
  splines: "Splines",
  cc: "CC",
  port_in: "Port",
};

const FACET_SUFFIX = {
  engine_code: "",
  shaft_mm: "mm",
  splines: "T",
  cc: "cc",
  port_in: '"',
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

function FilterDropdown({ label, value, options, suffix = "", openKey, myKey, setOpenKey, onSelect }) {
  const wrapRef = useRef(null);
  const listRef = useRef(null);
  const isOpen = openKey === myKey;

  useEffect(() => {
    if (!isOpen) return;
    function onDocClick(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpenKey("");
    }
    function onKey(e) {
      if (e.key === "Escape") {
        setOpenKey("");
        return;
      }
      if (!listRef.current) return;
      const items = Array.from(listRef.current.querySelectorAll('[role="option"]'));
      if (items.length === 0) return;
      const idx = items.indexOf(document.activeElement);
      if (e.key === "ArrowDown") {
        e.preventDefault();
        items[(idx + 1) % items.length].focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        items[(idx - 1 + items.length) % items.length].focus();
      } else if (e.key === "Home") {
        e.preventDefault();
        items[0].focus();
      } else if (e.key === "End") {
        e.preventDefault();
        items[items.length - 1].focus();
      }
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, setOpenKey]);

  const activeText = value ? `${label}: ${value}${suffix}` : `${label}: All`;

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setOpenKey(isOpen ? "" : myKey)}
        className={`h-[44px] inline-flex items-center justify-between gap-2 rounded-xl border px-3.5 text-xs font-bold whitespace-nowrap transition ${
          value
            ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300"
            : "border-zinc-700 bg-zinc-950 text-zinc-200 hover:border-lime-500"
        }`}
      >
        <span>{activeText}</span>
        <ChevronDown className={`h-3.5 w-3.5 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {isOpen && (
        <ul
          ref={listRef}
          role="listbox"
          aria-label={label}
          className="absolute left-0 top-[calc(100%+6px)] z-30 max-h-64 min-w-[200px] overflow-y-auto rounded-xl border border-zinc-700 bg-zinc-950 p-1.5 shadow-2xl"
        >
          <li>
            <button
              type="button"
              role="option"
              aria-selected={!value}
              onClick={() => {
                onSelect("");
                setOpenKey("");
              }}
              className={`flex min-h-[40px] w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-bold focus-visible:ring-2 focus-visible:ring-lime-400 ${
                !value ? "bg-emerald-500/15 text-emerald-300" : "text-zinc-200 hover:bg-zinc-900"
              }`}
            >
              <span>All {label}</span>
              {!value && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
            </button>
          </li>
          {options.map(([val, cnt]) => {
            const active = value === val;
            return (
              <li key={val}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    onSelect(val);
                    setOpenKey("");
                  }}
                  className={`flex min-h-[40px] w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-xs font-semibold tabular-nums focus-visible:ring-2 focus-visible:ring-lime-400 ${
                    active ? "bg-emerald-500/15 text-emerald-300 font-bold" : "text-zinc-200 hover:bg-zinc-900"
                  }`}
                >
                  <span>
                    {val}
                    {suffix}
                  </span>
                  <span className="text-xs text-zinc-400">{cnt}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function PartThumb({ row, secName, onPreview }) {
  const [failed, setFailed] = useState(false);
  const hasPhoto = row.m === 1 && !failed;
  const imgUrl = `/images/spares/${row.s}.webp`;

  if (!hasPhoto) {
    return (
      <div
        title="Photo verified on WhatsApp before dispatch"
        className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl border border-zinc-700 bg-zinc-950 text-zinc-300"
      >
        <Wrench className="h-4 w-4" aria-hidden="true" />
        <span className="mt-1 text-xs font-bold leading-none">WA</span>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => onPreview({ ...row, secName, imgUrl }, e.currentTarget)}
      aria-label={`Zoom photo of ${row.s} ${row.n}`}
      className="group relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-300 bg-white p-1 transition hover:border-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
    >
      <img
        src={imgUrl}
        alt={`${row.n} (${row.s})`}
        width={64}
        height={64}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="h-full w-full object-contain"
      />
      <span className="absolute bottom-0.5 right-0.5 rounded bg-black/65 p-0.5 text-white opacity-0 transition group-hover:opacity-100">
        <ZoomIn className="h-3 w-3" aria-hidden="true" />
      </span>
    </button>
  );
}

export default function GenericSparesDirectory({ location = "India" }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [sectionIdx, setSectionIdx] = useState(-1);
  const [facetsSel, setFacetsSel] = useState({});
  const [openDropdown, setOpenDropdown] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [basket, setBasket] = useState({});
  const [copied, setCopied] = useState(false);
  const [copyFallbackOpen, setCopyFallbackOpen] = useState(false);
  const [preview, setPreview] = useState(null);
  const [mobileCatsOpen, setMobileCatsOpen] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinState, setPinState] = useState({ status: "idle", text: "" });
  const urlReadyRef = useRef(false);
  const pinAbortRef = useRef(null);
  const previewTriggerRef = useRef(null);
  const previewCloseRef = useRef(null);
  const previewDialogRef = useRef(null);

  async function lookupPincode(raw) {
    const pin = String(raw || "").replace(/\D/g, "").slice(0, 6);
    setPinInput(pin);
    if (pinAbortRef.current) pinAbortRef.current.abort();
    if (pin.length !== 6) {
      setPinState({ status: "err", text: "Enter a valid 6-digit Indian pincode." });
      return;
    }
    const ctrl = new AbortController();
    pinAbortRef.current = ctrl;
    setPinState({ status: "loading", text: "Checking dispatch ETA…" });
    try {
      const res = await fetch(`https://erp.krishigears.in/api/public/pincode/${encodeURIComponent(pin)}`, {
        signal: ctrl.signal,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const d = await res.json();
      if (d.status !== "success" && !d.district && !d.state) throw new Error("not_found");
      const loc = [d.district, d.state].filter(Boolean).join(", ") || `PIN ${pin}`;
      const days = d.days ? `Est. ${d.days}` : "Transit confirmed on quote";
      const hub = d.hub ? ` · ${d.hub}` : "";
      if (d.isODA) {
        setPinState({ status: "oda", text: `${loc} · ${days} · ODA zone (confirm freight on RFQ)` });
      } else {
        setPinState({ status: "ok", text: `${loc} · ${days}${hub} · Standard dispatch` });
      }
      try {
        localStorage.setItem("kg_sp_pincode", pin);
      } catch {
        // ignore storage errors
      }
    } catch (err) {
      if (err?.name === "AbortError") return;
      setPinState({ status: "err", text: `Could not verify ${pin} right now — confirm ETA on WhatsApp.` });
    }
  }

  useEffect(() => {
    try {
      const savedBasket = JSON.parse(localStorage.getItem("kg_spares_rfq_basket") || "{}");
      if (savedBasket && typeof savedBasket === "object") {
        setBasket(savedBasket);
      }
    } catch {
      // ignore storage errors
    }
    try {
      const saved = localStorage.getItem("kg_sp_pincode") || "";
      if (/^\d{6}$/.test(saved)) {
        lookupPincode(saved);
      }
    } catch {
      // ignore storage errors
    }
    return () => {
      if (pinAbortRef.current) pinAbortRef.current.abort();
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("kg_spares_rfq_basket", JSON.stringify(basket));
    } catch {
      // ignore storage errors
    }
  }, [basket]);

  useEffect(() => {
    function onSelectSpare(e) {
      const nextQ = String(e?.detail?.q || "").trim();
      if (!nextQ) return;
      setQuery(nextQ);
      setSectionIdx(-1);
      setFacetsSel({});
      setVisibleCount(PAGE_SIZE);
      const el = document.getElementById("generic-spares-directory");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.addEventListener("kg:select-spare", onSelectSpare);
    return () => window.removeEventListener("kg:select-spare", onSelectSpare);
  }, []);

  useEffect(() => {
    try {
      const sp = new URLSearchParams(window.location.search);
      const qInit = (sp.get("q") || sp.get("kit") || sp.get("machine") || "").trim();
      const gInit = sp.get("g") ?? sp.get("sec");
      const nextFacets = {};
      for (const k of Object.keys(FACET_LABELS)) {
        const val = (sp.get(k) || "").trim();
        if (val) nextFacets[k] = val;
      }
      if (qInit) setQuery(qInit);
      if (gInit !== null && gInit !== "" && !Number.isNaN(Number(gInit))) setSectionIdx(Number(gInit));
      if (Object.keys(nextFacets).length > 0) setFacetsSel(nextFacets);
      urlReadyRef.current = true;
      if (qInit || gInit !== null || Object.keys(nextFacets).length > 0) {
        const el = document.getElementById("generic-spares-directory");
        if (el) el.scrollIntoView({ behavior: "auto", block: "start" });
      }
    } catch {
      urlReadyRef.current = true;
    }
  }, []);

  useEffect(() => {
    if (!urlReadyRef.current || typeof window === "undefined" || !window.history?.replaceState) return;
    try {
      const sp = new URLSearchParams(window.location.search);
      const qTrim = query.trim();
      if (qTrim) sp.set("q", qTrim); else sp.delete("q");
      if (sectionIdx >= 0) sp.set("g", String(sectionIdx)); else { sp.delete("g"); sp.delete("sec"); }
      for (const k of Object.keys(FACET_LABELS)) {
        const v = facetsSel[k];
        if (v) sp.set(k, v); else sp.delete(k);
      }
      const qs = sp.toString();
      const next = `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash || ""}`;
      window.history.replaceState(null, "", next);
    } catch {
      // ignore history errors
    }
  }, [query, sectionIdx, facetsSel]);

  useEffect(() => {
    let alive = true;
    fetch("/data/generic-spares-b2b.json", { cache: "no-cache" })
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

  useEffect(() => {
    if (!preview) return;
    if (previewCloseRef.current) previewCloseRef.current.focus();
    function onKey(e) {
      if (e.key === "Escape") {
        setPreview(null);
        return;
      }
      if (e.key === "Tab" && previewDialogRef.current) {
        const focusable = Array.from(
          previewDialogRef.current.querySelectorAll("button, a[href], input, textarea, [tabindex]:not([tabindex='-1'])")
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      if (previewTriggerRef.current) {
        previewTriggerRef.current.focus();
      }
    };
  }, [preview]);

  function openPreview(item, triggerEl) {
    previewTriggerRef.current = triggerEl || null;
    setPreview(item);
  }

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
          qty: 1,
        };
      }
      return next;
    });
  }

  function updateQty(sku, delta) {
    setBasket((prev) => {
      const cur = prev[sku];
      if (!cur) return prev;
      const nextQty = Math.max(1, (Number(cur.qty) || 1) + delta);
      return { ...prev, [sku]: { ...cur, qty: nextQty } };
    });
  }

  function resetFilters() {
    setQuery("");
    setSectionIdx(-1);
    setFacetsSel({});
    setOpenDropdown("");
    setVisibleCount(PAGE_SIZE);
  }

  const rfqText = useMemo(() => {
    const lines = selectedItems.map(
      (it, idx) => `${idx + 1}. ${it.s}${it.c ? ` (${it.c})` : ""} — ${it.n} × ${Number(it.qty) || 1}`
    );
    return `Namaste KrishiGears B2B Parts Desk, please send a wholesale quotation & fitment confirmation for ${location}:\n${lines.join("\n")}\nTotal SKUs: ${selectedItems.length}.`;
  }, [selectedItems, location]);

  async function copyRfq() {
    try {
      await navigator.clipboard.writeText(rfqText);
      setCopied(true);
      setCopyFallbackOpen(false);
      toast.success("RFQ list copied to clipboard.");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopyFallbackOpen(true);
      toast.error("Clipboard blocked — select and copy your RFQ text below.");
    }
  }

  const facetKeys = Object.keys(FACET_LABELS).filter(
    (k) => (data?.facets?.[k] || []).length > 0
  );

  return (
    <section
      id="generic-spares-directory"
      data-testid="generic-spares-directory"
      className="kg-section bg-zinc-950 border-t border-zinc-800 scroll-mt-[116px] md:scroll-mt-[132px]"
    >
      <div className="max-w-[1400px] mx-auto space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[68ch]">
            <h2 className="kg-h2 text-white text-balance">
              Search All <span className="text-lime-400">1,746</span> Universal Spare Parts
            </h2>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed text-pretty">
              Quote-only B2B directory indexed by KrishiGears code (<span className="font-mono text-zinc-200">L0001–L1746</span>), reference code, engine family and shaft size.{" "}
              {data?.imgCount ? (
                <span className="tabular-nums">{data.imgCount.toLocaleString("en-IN")} verified clean photos</span>
              ) : (
                "Verified clean photos"
              )}{" "}
              included; unverified items display &ldquo;WA&rdquo; so our desk confirms photos before dispatch. For single-piece retail pricing visit{" "}
              <a
                href="https://farmingtools.in/pages/spare-parts"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lime-400 underline underline-offset-2 hover:text-lime-300 inline-flex items-center gap-0.5"
              >
                FarmingTools.in <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              .
            </p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-right" aria-live="polite">
            <div className="text-xs uppercase tracking-wider text-zinc-400 font-bold">Matching SKUs</div>
            <div className="text-2xl font-extrabold text-lime-400 tabular-nums">
              {data ? filtered.length.toLocaleString("en-IN") : "1,746"}
            </div>
          </div>
        </div>

        {/* Search + Custom Pill Facet Dropdowns (zero native <select> quirk) */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4 space-y-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1 min-w-0">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Search L0564, DE-1071, recoil, 28mm, injector, HTP…"
                aria-label="Search 1,746 generic spare parts"
                className="h-[44px] w-full rounded-xl border border-zinc-700 bg-zinc-950 pl-10 pr-11 text-sm text-white placeholder:text-zinc-400 focus:border-lime-500 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear spare parts search"
                  onClick={() => {
                    setQuery("");
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className="absolute right-0 top-0 flex h-[44px] w-[44px] items-center justify-center rounded-r-xl text-zinc-400 hover:text-white focus-visible:ring-2 focus-visible:ring-lime-400"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {facetKeys.map((fk) => (
                <FilterDropdown
                  key={fk}
                  myKey={fk}
                  label={FACET_LABELS[fk]}
                  suffix={FACET_SUFFIX[fk]}
                  value={facetsSel[fk] || ""}
                  options={data?.facets?.[fk] || []}
                  openKey={openDropdown}
                  setOpenKey={setOpenDropdown}
                  onSelect={(val) => {
                    setFacetsSel((prev) => ({ ...prev, [fk]: val }));
                    setVisibleCount(PAGE_SIZE);
                  }}
                />
              ))}
              {(query || sectionIdx >= 0 || Object.values(facetsSel).some(Boolean)) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="h-[44px] inline-flex items-center gap-1 rounded-xl border border-zinc-700 bg-zinc-950 px-3 text-xs font-bold text-zinc-200 hover:border-lime-500 hover:text-lime-400"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" /> Reset
                </button>
              )}
            </div>
          </div>

          {/* Real 6-digit Pincode Dispatch Hub & ETA Check */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              lookupPincode(pinInput);
            }}
            className="flex flex-wrap items-center gap-2 border-t border-zinc-800 pt-3"
          >
            <label htmlFor="kg-spares-pin" className="w-full sm:w-auto text-xs font-bold uppercase tracking-wider text-zinc-300">
              Dispatch ETA:
            </label>
            <input
              id="kg-spares-pin"
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value.replace(/\D/g, "").slice(0, 6))}
              placeholder="6-digit pincode"
              className="h-[44px] flex-1 min-w-[120px] sm:flex-none sm:w-[148px] rounded-lg border border-zinc-700 bg-zinc-950 px-3 text-xs font-bold tracking-wider text-white placeholder:text-zinc-400 focus:border-lime-500 focus:outline-none tabular-nums"
            />
            <button
              type="submit"
              className="h-[44px] shrink-0 rounded-lg border border-emerald-500/60 bg-emerald-500/15 px-4 text-xs font-bold text-emerald-300 hover:bg-emerald-500/25"
            >
              Check ETA
            </button>
            {pinState.text && (
              <span
                aria-live="polite"
                className={`text-xs font-semibold tabular-nums ${
                  pinState.status === "ok"
                    ? "text-emerald-300"
                    : pinState.status === "oda"
                    ? "text-amber-300"
                    : "text-zinc-300"
                }`}
              >
                {pinState.text}
              </span>
            )}
          </form>

          {/* Category Filter: compact toggle on mobile, wrapped pills on md+ (all labels stay in DOM for SEO) */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => setMobileCatsOpen((v) => !v)}
              aria-expanded={mobileCatsOpen}
              className="md:hidden flex min-h-[44px] w-full items-center justify-between rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 text-xs font-bold text-zinc-200"
            >
              <span>
                Category: {sectionIdx >= 0 ? sections[sectionIdx]?.[0] : `All (${data?.count || 1746})`}
              </span>
              <ChevronDown className={`h-4 w-4 transition-transform ${mobileCatsOpen ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
            <div
              className={`${mobileCatsOpen ? "flex" : "hidden"} md:flex flex-wrap gap-2`}
              role="group"
              aria-label="Filter by machine category"
            >
              <button
                type="button"
                onClick={() => {
                  setSectionIdx(-1);
                  setVisibleCount(PAGE_SIZE);
                  setMobileCatsOpen(false);
                }}
                className={`min-h-[44px] rounded-full border px-3.5 py-2 text-xs font-bold transition tabular-nums ${
                  sectionIdx === -1
                    ? "border-lime-500 bg-lime-500 text-black"
                    : "border-zinc-700 bg-zinc-950 text-zinc-200 hover:border-lime-500"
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
                    setMobileCatsOpen(false);
                  }}
                  className={`min-h-[44px] rounded-full border px-3.5 py-2 text-xs font-bold transition tabular-nums ${
                    sectionIdx === idx
                      ? "border-lime-500 bg-lime-500 text-black"
                      : "border-zinc-700 bg-zinc-950 text-zinc-200 hover:border-lime-500"
                  }`}
                >
                  {label} <span className="opacity-80">({cnt})</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Multi-SKU B2B RFQ Basket (persisted in localStorage with qty steppers) */}
        {selectedItems.length > 0 && (
          <div className="rounded-2xl border border-emerald-500/40 bg-emerald-950/40 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm text-zinc-100">
                <strong className="text-emerald-300 tabular-nums">{selectedItems.length}</strong>{" "}
                part{selectedItems.length === 1 ? "" : "s"} in RFQ list (saved on this device)
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={copyRfq}
                  className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-zinc-600 bg-zinc-900 px-3.5 text-xs font-bold text-zinc-100 hover:border-lime-500"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-300" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                  {copied ? "Copied List" : "Copy RFQ List"}
                </button>
                <a
                  href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(rfqText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 text-xs font-extrabold !text-white hover:bg-emerald-800"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> Send Bulk RFQ on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setBasket({});
                    setCopyFallbackOpen(false);
                  }}
                  className="min-h-[44px] inline-flex items-center rounded-xl border border-zinc-700 bg-zinc-900 px-3 text-xs font-bold text-zinc-200 hover:border-zinc-500"
                >
                  Clear
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedItems.map((it) => (
                <div
                  key={it.s}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-200"
                >
                  <span className="font-mono font-bold text-lime-400">{it.s}</span>
                  <button
                    type="button"
                    aria-label={`Decrease quantity for ${it.s}`}
                    onClick={() => updateQty(it.s, -1)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-700 hover:border-lime-500"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="min-w-[1.5rem] text-center font-bold tabular-nums">{Number(it.qty) || 1}</span>
                  <button
                    type="button"
                    aria-label={`Increase quantity for ${it.s}`}
                    onClick={() => updateQty(it.s, 1)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-700 hover:border-lime-500"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
            {copyFallbackOpen && (
              <textarea
                readOnly
                value={rfqText}
                rows={4}
                aria-label="Selectable RFQ list text"
                onFocus={(e) => e.currentTarget.select()}
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 p-3 font-mono text-xs text-zinc-200"
              />
            )}
          </div>
        )}

        {/* Error / Loading / Results Grid */}
        {error ? (
          <div className="rounded-2xl border border-amber-500/40 bg-amber-950/30 p-5 text-sm text-amber-200">
            {error}
          </div>
        ) : !data ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 text-center text-sm text-zinc-300">
            Loading 1,746 generic spare parts…
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 text-center space-y-3">
            <p className="text-sm text-zinc-200">No catalog part matched those filters.</p>
            <a
              href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(`Namaste KrishiGears B2B Parts Desk, I could not find "${query}" in the 1,746-SKU directory. Sending nameplate/part photo.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center rounded-xl bg-emerald-700 px-5 text-xs font-extrabold !text-white hover:bg-emerald-800"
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
                const secName = sections[r.g]?.[0] || "";
                return (
                  <div
                    key={r.s}
                    className={`rounded-xl border p-3.5 flex items-start gap-3 transition ${
                      picked
                        ? "border-emerald-500/70 bg-emerald-950/25"
                        : "border-zinc-800 bg-zinc-900/70 hover:border-zinc-600"
                    }`}
                  >
                    <PartThumb row={r} secName={secName} onPreview={openPreview} />
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono text-xs font-bold text-lime-400">{r.s}</span>
                        {r.c ? (
                          <span className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
                            {r.c}
                          </span>
                        ) : null}
                        <span className="text-xs text-zinc-300 truncate max-w-full">
                          {secName}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-white leading-snug break-words text-balance">
                        {r.n}
                      </h3>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {badges.map((b) => (
                          <span
                            key={b}
                            className="rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-300"
                          >
                            {b}
                          </span>
                        ))}
                        <span className="text-xs text-zinc-300">Quote-only</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleBasket(r)}
                      aria-label={picked ? `Remove ${r.s} from RFQ list` : `Add ${r.s} to RFQ list`}
                      className={`shrink-0 self-center min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1 rounded-xl border px-2.5 sm:px-3 text-xs font-bold transition ${
                        picked
                          ? "border-emerald-700 bg-emerald-700 !text-white"
                          : "border-zinc-700 bg-zinc-950 text-zinc-200 hover:border-emerald-500 hover:text-emerald-300"
                      }`}
                    >
                      {picked ? <Check className="h-4 w-4 shrink-0" aria-hidden="true" /> : <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />}
                      <span>{picked ? "Added" : "Add"}</span>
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

        <p className="text-xs text-zinc-400 text-center max-w-[54ch] mx-auto text-pretty">
          Public catalog codes carry zero dealer or cost pricing. Confirm machine nameplate photo, shaft/bore dimensions, availability, HSN/GST and freight on WhatsApp before ordering.
        </p>
      </div>

      {/* Lightbox photo preview modal (with focus trap & return) */}
      {preview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="kg-preview-title"
          onClick={() => setPreview(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div
            ref={previewDialogRef}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl border border-zinc-700 bg-zinc-950 p-5 space-y-4 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-emerald-300">
                  <span>{preview.s}</span>
                  {preview.c ? <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-zinc-200">{preview.c}</span> : null}
                </div>
                <h3 id="kg-preview-title" className="mt-1 text-base font-extrabold text-white leading-snug">{preview.n}</h3>
                <p className="text-xs text-zinc-400">{preview.secName}</p>
              </div>
              <button
                ref={previewCloseRef}
                type="button"
                aria-label="Close preview"
                onClick={() => setPreview(null)}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-700 text-zinc-200 hover:border-emerald-600"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex aspect-square items-center justify-center rounded-xl border border-zinc-300 bg-white p-4">
              <img
                src={preview.imgUrl}
                alt={preview.n}
                width={400}
                height={400}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <a
              href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(`Namaste KrishiGears B2B Parts Desk, please confirm fitment & wholesale quote for ${preview.s}${preview.c ? ` (${preview.c})` : ""} — ${preview.n}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 text-xs font-extrabold !text-white hover:bg-emerald-800"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> Confirm Fitment &amp; Quote on WhatsApp
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
