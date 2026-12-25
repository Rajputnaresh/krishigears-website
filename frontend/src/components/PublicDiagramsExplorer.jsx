"use client";

import { useEffect, useMemo, useState } from "react";
import { Layers, MessageCircle, ExternalLink, AlertCircle, CheckCircle2, QrCode } from "lucide-react";
import { COMPANY } from "@/data/catalog";

const API_BASE = "https://erp.krishigears.in/api/public/spares";

export default function PublicDiagramsExplorer({ initialModel = "KG-186-BR" }) {
  const [models, setModels] = useState([]);
  const [listError, setListError] = useState("");
  const [selectedCode, setSelectedCode] = useState(initialModel);
  const [detail, setDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState("");
  const [activeFig, setActiveFig] = useState(1);

  useEffect(() => {
    let alive = true;
    fetch(`${API_BASE}/diagrams`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (!alive) return;
        const rows = json?.results || [];
        setModels(rows);
        if (rows.length > 0 && !rows.some((r) => r.modelCode === initialModel)) {
          setSelectedCode(rows[0].modelCode);
        }
      })
      .catch(() => {
        if (alive) {
          setListError("Live assembly diagrams could not be loaded right now. Use the 1,746-SKU directory above or WhatsApp our desk.");
        }
      });
    return () => {
      alive = false;
    };
  }, [initialModel]);

  useEffect(() => {
    if (!selectedCode) return;
    let alive = true;
    setDetailLoading(true);
    setDetailError("");
    fetch(`${API_BASE}/diagrams/${encodeURIComponent(selectedCode)}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (!alive) return;
        setDetail(json);
        const hs = json?.hotspots || [];
        setActiveFig(hs[0]?.figNo || 1);
        setDetailLoading(false);
      })
      .catch(() => {
        if (!alive) return;
        setDetailError(`Could not load diagram callouts for ${selectedCode}.`);
        setDetailLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [selectedCode]);

  const hotspots = useMemo(() => detail?.hotspots || [], [detail]);
  const selectedHotspot = hotspots.find((h) => h.figNo === activeFig) || hotspots[0] || null;
  const activeDiagram = detail?.diagram || null;
  const totalHotspots = useMemo(
    () => models.reduce((acc, m) => acc + Number(m.hotspotCount || 0), 0),
    [models]
  );

  return (
    <section
      id="assembly-diagrams"
      data-testid="public-diagrams-explorer"
      className="kg-section bg-black border-t border-zinc-800"
    >
      <div className="max-w-[1200px] mx-auto space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3">
              <Layers className="h-3.5 w-3.5" /> Live ERP Assembly Schematics · Quote-Only
            </div>
            <h2 className="kg-h2 text-white">
              {models.length || 20} Flagship Machine <span className="text-lime-400">Assembly Diagrams</span>
            </h2>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
              Live read-only schematic callouts ({totalHotspots || 136} indexed positions) synced directly from KrishiGears ERP — zero pricing exposed. Green pins jump straight to verified generic <span className="font-mono text-zinc-200">L-SKU</span> photos &amp; specs; unlinked positions open WhatsApp verification with exact figure details.
            </p>
          </div>
          {selectedCode && (
            <a
              href={`${API_BASE}/qr?code=${encodeURIComponent(selectedCode)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-3.5 text-xs font-bold text-zinc-200 hover:border-lime-500 hover:text-lime-400"
            >
              <QrCode className="h-4 w-4" /> QR Payload ({selectedCode})
            </a>
          )}
        </div>

        {listError && (
          <div className="rounded-xl border border-amber-700/60 bg-amber-950/30 px-4 py-3 text-xs text-amber-200">
            {listError}
          </div>
        )}

        {/* 20-Model Selector Pills */}
        {models.length > 0 && (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Select machine assembly diagram">
            {models.map((m) => {
              const active = m.modelCode === selectedCode;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedCode(m.modelCode)}
                  className={`min-h-[38px] rounded-full border px-3 py-1.5 text-xs font-bold transition tabular-nums ${
                    active
                      ? "border-emerald-600 bg-emerald-500/15 text-emerald-400"
                      : "border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-lime-500"
                  }`}
                >
                  <span className="font-mono">{m.modelCode}</span>
                  {m.engineCode ? <span className="ml-1.5 opacity-75">· {m.engineCode}</span> : null}
                  {m.linkedHotspots > 0 && (
                    <span className="ml-1.5 rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[10px] text-emerald-300">
                      {m.linkedHotspots}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Hotspot Canvas + Active Callout Detail */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-2xl border border-zinc-800 bg-zinc-950 p-4 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
              <div className="font-bold text-white">
                {activeDiagram ? `${activeDiagram.modelCode} — ${activeDiagram.assemblyName}` : `Loading ${selectedCode}…`}
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1 text-emerald-400">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 inline-block" /> Verified SKU
                </span>
                <span className="inline-flex items-center gap-1 text-zinc-300">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-600 inline-block" /> WA Check
                </span>
              </div>
            </div>

            <div
              className="relative aspect-[760/420] w-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)",
                backgroundSize: "10% 10%",
              }}
            >
              {/* Clean sub-assembly zones (percent schematic backdrop) */}
              <div className="pointer-events-none absolute left-[4%] top-[10%] h-[36%] w-[28%] rounded-xl border border-dashed border-zinc-700/70 p-2 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                Engine / Powerhead
              </div>
              <div className="pointer-events-none absolute left-[38%] top-[10%] h-[36%] w-[25%] rounded-xl border border-dashed border-zinc-700/70 p-2 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                Transmission / Drive
              </div>
              <div className="pointer-events-none absolute left-[69%] top-[10%] h-[36%] w-[27%] rounded-xl border border-dashed border-zinc-700/70 p-2 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                Working Assembly
              </div>
              <div className="pointer-events-none absolute left-[38%] top-[56%] h-[34%] w-[58%] rounded-xl border border-dashed border-zinc-700/70 p-2 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                Controls, Tank &amp; Chassis
              </div>

              {detailLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-zinc-950/60 text-xs font-bold text-zinc-300">
                  Loading callouts…
                </div>
              )}
              {detailError && !detailLoading && (
                <div className="absolute inset-0 flex items-center justify-center p-4 text-center text-xs text-amber-300">
                  {detailError}
                </div>
              )}

              {!detailLoading &&
                hotspots.map((h) => {
                  const isActive = selectedHotspot?.figNo === h.figNo;
                  const verified = Boolean(h.canonicalSku);
                  return (
                    <button
                      key={h.figNo}
                      type="button"
                      onClick={() => setActiveFig(h.figNo)}
                      aria-label={`Figure ${h.figNo}: ${h.label}`}
                      style={{ left: `${h.xPct}%`, top: `${h.yPct}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border-2 text-xs font-extrabold tabular-nums shadow-lg transition focus:outline-none ${
                        isActive
                          ? "z-20 scale-115 border-white bg-lime-500 text-black"
                          : verified
                          ? "z-10 border-emerald-300 bg-emerald-600 text-white hover:scale-105"
                          : "z-10 border-zinc-400 bg-zinc-700 text-white hover:scale-105"
                      }`}
                    >
                      {h.figNo}
                    </button>
                  );
                })}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-zinc-800 bg-zinc-900 p-5 flex flex-col gap-4">
            {selectedHotspot ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-zinc-700 bg-zinc-950 px-2.5 py-1 font-mono text-[11px] font-bold text-zinc-200 tabular-nums">
                    Fig #{selectedHotspot.figNo} · Qty {selectedHotspot.qtyInAssembly || 1}
                  </span>
                  {selectedHotspot.canonicalSku ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Verified: {selectedHotspot.canonicalSku}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-[11px] font-bold text-amber-300">
                      <AlertCircle className="h-3.5 w-3.5" /> Verify on WhatsApp
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-extrabold text-white">{selectedHotspot.label}</h3>
                  <div className="mt-1 text-xs text-zinc-400">
                    Subsystem: <span className="font-semibold text-zinc-200">{selectedHotspot.subsystem || "General"}</span>
                    {selectedHotspot.isWearItem ? " · Wear item" : ""}
                    {activeDiagram?.engineCode ? ` · Engine: ${activeDiagram.engineCode}` : ""}
                  </div>
                </div>

                {selectedHotspot.particular && (
                  <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-xs text-zinc-300">
                    <span className="text-zinc-500 uppercase font-bold tracking-wider block text-[10px] mb-1">
                      Catalog Match
                    </span>
                    <span className="font-mono font-bold text-emerald-400">{selectedHotspot.canonicalSku}</span>{" "}
                    — {selectedHotspot.particular}
                  </div>
                )}

                {selectedHotspot.remarks && (
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    <strong className="text-white">Field Note:</strong> {selectedHotspot.remarks}
                  </p>
                )}

                <div className="mt-auto grid gap-2.5 sm:grid-cols-2">
                  {selectedHotspot.canonicalSku ? (
                    <>
                      <a
                        href={`/spare-parts?q=${encodeURIComponent(selectedHotspot.canonicalSku)}#generic-spares-directory`}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-3 text-xs font-bold text-white hover:bg-emerald-800"
                      >
                        Photo &amp; Spec ({selectedHotspot.canonicalSku})
                      </a>
                      <a
                        href={`https://farmingtools.in/pages/spare-parts?q=${encodeURIComponent(selectedHotspot.canonicalSku)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-950 px-3 text-xs font-bold text-lime-400 hover:border-lime-500"
                      >
                        Retail Price <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </>
                  ) : (
                    <a
                      href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(`Namaste KrishiGears Parts Desk, I need Fig #${selectedHotspot.figNo} (${selectedHotspot.label}) for ${activeDiagram?.modelCode || selectedCode}${activeDiagram?.engineCode ? ` (${activeDiagram.engineCode})` : ""}. Sending part/plate photo:`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sm:col-span-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 text-xs font-bold text-white hover:bg-emerald-800"
                    >
                      <MessageCircle className="h-4 w-4" /> Confirm Fitment &amp; Quote on WhatsApp
                    </a>
                  )}
                </div>
              </>
            ) : (
              <div className="text-sm text-zinc-400">Select a figure pin on the schematic to inspect its details.</div>
            )}
          </div>
        </div>

        {/* Full BOM Table */}
        {hotspots.length > 0 && (
          <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-950">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-zinc-900 text-zinc-300">
                <tr>
                  <th className="px-3 py-2.5 border-b border-zinc-800">Fig</th>
                  <th className="px-3 py-2.5 border-b border-zinc-800">Part Assembly</th>
                  <th className="px-3 py-2.5 border-b border-zinc-800">Subsystem</th>
                  <th className="px-3 py-2.5 border-b border-zinc-800">Catalog SKU</th>
                  <th className="px-3 py-2.5 border-b border-zinc-800">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 text-zinc-300">
                {hotspots.map((h) => (
                  <tr
                    key={h.figNo}
                    onClick={() => setActiveFig(h.figNo)}
                    className={`cursor-pointer transition ${
                      selectedHotspot?.figNo === h.figNo ? "bg-zinc-900" : "hover:bg-zinc-900/50"
                    }`}
                  >
                    <td className="px-3 py-2.5 font-mono font-bold text-white tabular-nums">#{h.figNo}</td>
                    <td className="px-3 py-2.5 font-semibold text-white">{h.label}</td>
                    <td className="px-3 py-2.5">{h.subsystem}</td>
                    <td className="px-3 py-2.5 font-mono">
                      {h.canonicalSku ? (
                        <span className="text-emerald-400 font-bold">{h.canonicalSku}</span>
                      ) : (
                        <span className="text-zinc-500">WA Check</span>
                      )}
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      {h.canonicalSku ? (
                        <a
                          href={`/spare-parts?q=${encodeURIComponent(h.canonicalSku)}#generic-spares-directory`}
                          className="text-lime-400 font-bold hover:underline"
                          onClick={(e) => e.stopPropagation()}
                        >
                          View in Directory →
                        </a>
                      ) : (
                        <a
                          href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(`Namaste KrishiGears, checking Fig #${h.figNo} (${h.label}) for ${selectedCode}.`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-zinc-300 font-bold hover:text-lime-400 hover:underline"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Ask Desk →
                        </a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
