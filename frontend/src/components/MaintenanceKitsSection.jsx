"use client";

import { MessageCircle, ExternalLink } from "lucide-react";
import { COMPANY } from "@/data/catalog";

const MAINTENANCE_KITS = [
  { sku: "KG-KIT-186-50HR", eng: "186F", ivl: "50-Hr", title: "186F Diesel Weeder — 50-Hr Service Kit", items: "Air filter element, valve oil seal, recoil handle, gasket" },
  { sku: "KG-KIT-186-OVERHAUL", eng: "186F", ivl: "100-Hr / Overhaul", title: "186F Diesel Weeder — Overhaul Kit", items: "186FA fuel injector, recoil starter, air element, gasket, piston ring" },
  { sku: "KG-KIT-170-50HR", eng: "170F", ivl: "50-Hr", title: "170F Petrol Weeder — 50-Hr Service Kit", items: "Oil-bath air element, spark plug, gasket, crankcase seal, rope" },
  { sku: "KG-KIT-BC520-SERVICE", eng: "52cc", ivl: "Seasonal", title: "52cc Brush Cutter — Seasonal Kit", items: "Air filter complete, easy recoil starter, primer bulb, 80T TCT blade" },
  { sku: "KG-KIT-EA63-SERVICE", eng: "63cc", ivl: "Seasonal", title: "63cc Earth Auger — Seasonal Kit", items: "63cc recoil starter, carburetor, clutch, needle bearing" },
  { sku: "KG-KIT-HTP30-OVERHAUL", eng: "HTP30", ivl: "Overhaul", title: "30mm HTP Sprayer — Seal & Valve Kit", items: "Valve assy, washer, piston/crank oil seals, grease ring, oil glass" },
];

export default function MaintenanceKitsSection({ location = "India" }) {
  return (
    <section
      id="maintenance-kits"
      className="kg-section bg-black border-t border-zinc-800 scroll-mt-[116px] md:scroll-mt-[132px]"
      data-testid="b2b-maintenance-kits"
    >
      <div className="max-w-[1400px] mx-auto space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[68ch]">
            <h2 className="kg-h2 text-white text-balance">
              6 Generic Engine Maintenance Kits
            </h2>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed max-w-[52ch] text-pretty">
              Bundled 50-hour, 100-hour and seasonal service kits indexed strictly by engine code for dealer, workshop and CHC bulk quotes — universal aftermarket compatibility, zero retail pricing leaked here.
            </p>
          </div>
          <a
            href="https://farmingtools.in/pages/spare-parts"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 px-4 py-2 text-xs font-bold text-lime-400 hover:border-lime-500"
          >
            Single-kit retail prices on FarmingTools.in <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {MAINTENANCE_KITS.map((k) => (
            <div key={k.sku} className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5 flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-xs font-bold text-emerald-300">
                  {k.eng} · {k.ivl}
                </span>
                <span className="font-mono text-xs text-zinc-400 tabular-nums">{k.sku}</span>
              </div>
              <h3 className="text-base font-extrabold text-white text-balance">{k.title}</h3>
              <p className="text-xs text-zinc-300 leading-relaxed text-pretty">{k.items}</p>
              <a
                href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(`Namaste KrishiGears B2B Parts Desk, please send a wholesale quote for ${k.sku} (${k.title}) for ${location}. Qty: `)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 text-xs font-extrabold !text-white hover:bg-emerald-800 transition"
              >
                <MessageCircle className="h-4 w-4" /> Request Wholesale Quote
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
