"use client";

import { useState } from "react";
import { Wrench, ShoppingBag, MessageCircle, CheckSquare, Plus, Check, Copy, Mic, Camera, Search } from "lucide-react";
import { HERO_SPARES_MACHINES, buildSparesWhatsAppUrl, FARMINGTOOLS_SPARES_URL } from "@/data/heroSparesData";

function engineTagFor(machine) {
  const hay = [
    machine?.engineSpec || "",
    ...(machine?.parts || []).map((p) => p?.fitment || ""),
  ].join(" ").toUpperCase();
  if (hay.includes("186F")) return "186F";
  if (hay.includes("170F") || hay.includes("212CC")) return "170F";
  if (hay.includes("455CC")) return "455cc Diesel";
  if (hay.includes("PID") || hay.includes("SUS304")) return "Electric PID";
  return "Other";
}

const ENGINE_FILTERS = ["All", "186F", "170F", "455cc Diesel", "Electric PID"];

export default function InteractiveSparesTriage() {
  const [selectedId, setSelectedId] = useState(HERO_SPARES_MACHINES[0].id);
  const [engineFilter, setEngineFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [voiceLang, setVoiceLang] = useState("en-IN");
  const [listening, setListening] = useState(false);
  const [voiceNote, setVoiceNote] = useState("");

  const visibleMachines = HERO_SPARES_MACHINES.filter((m) => {
    if (engineFilter !== "All" && engineTagFor(m) !== engineFilter) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const hay = [
      m.id, m.name, m.category, m.engineSpec,
      ...m.parts.flatMap((p) => [p.sku, p.nameEn, p.nameHi, p.fitment]),
    ].join(" ").toLowerCase();
    return hay.includes(q);
  });

  const activeMachine =
    visibleMachines.find((m) => m.id === selectedId) ||
    visibleMachines[0] ||
    HERO_SPARES_MACHINES[0];

  const [activePartId, setActivePartId] = useState(activeMachine.parts[0]?.id || 1);
  const [kitSkus, setKitSkus] = useState([]);
  const [activeSymptomIdx, setActiveSymptomIdx] = useState(0);
  const [copiedKit, setCopiedKit] = useState(false);

  const activePart = activeMachine.parts.find((p) => p.id === activePartId) || activeMachine.parts[0];
  const activeTriage = activeMachine.triage[activeSymptomIdx] || activeMachine.triage[0];
  const kitItems = activeMachine.parts.filter((p) => kitSkus.includes(p.sku));

  function applyQueryMatch(text) {
    const clean = String(text || "").trim();
    setQuery(clean);
    if (!clean) return;
    const q = clean.toLowerCase();
    const matchedMachine = HERO_SPARES_MACHINES.find((m) =>
      [m.id, m.name, m.engineSpec, ...m.parts.flatMap((p) => [p.sku, p.nameEn, p.nameHi])]
        .join(" ").toLowerCase().includes(q)
    );
    if (matchedMachine) {
      setEngineFilter("All");
      setSelectedId(matchedMachine.id);
      const matchedPart = matchedMachine.parts.find((p) =>
        [p.sku, p.nameEn, p.nameHi, p.fitment].join(" ").toLowerCase().includes(q)
      );
      setActivePartId(matchedPart ? matchedPart.id : (matchedMachine.parts[0]?.id || 1));
    }
  }

  function startVoiceSearch() {
    const SR = typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SR) {
      setVoiceNote("Voice search is not supported in this browser — type a SKU/part or send a WhatsApp voice note.");
      return;
    }
    setVoiceNote("");
    try {
      const rec = new SR();
      rec.lang = voiceLang;
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      setListening(true);
      rec.onresult = (e) => {
        const transcript = e?.results?.[0]?.[0]?.transcript || "";
        applyQueryMatch(transcript);
        setListening(false);
      };
      rec.onerror = () => {
        setListening(false);
        setVoiceNote("Could not capture voice — please try again or use WhatsApp.");
      };
      rec.onend = () => setListening(false);
      rec.start();
    } catch {
      setListening(false);
      setVoiceNote("Could not start microphone — use WhatsApp photo/voice intake.");
    }
  }

  function handleMachineChange(id) {
    const next = HERO_SPARES_MACHINES.find((m) => m.id === id);
    setSelectedId(id);
    if (next?.parts?.[0]) setActivePartId(next.parts[0].id);
    setActiveSymptomIdx(0);
  }

  function toggleKitItem(sku) {
    setKitSkus((prev) =>
      prev.includes(sku) ? prev.filter((s) => s !== sku) : [...prev, sku]
    );
  }

  const kitQuoteText = `Hello KrishiGears Parts Desk, I need a Spare Kit Quote for ${activeMachine.name} (${activeMachine.id}):\n${kitItems
    .map((p, idx) => `${idx + 1}. ${p.nameEn} (${p.sku})`)
    .join("\n")}\nPlease share the current price, confirm fitment & dispatch.`;

  async function copyKitQuote() {
    try {
      await navigator.clipboard.writeText(kitQuoteText);
      setCopiedKit(true);
      setTimeout(() => setCopiedKit(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <section
      id="exploded-spares-triage"
      data-testid="interactive-spares-triage"
      className="kg-section bg-zinc-950 border-t border-zinc-800"
    >
      <div className="max-w-[1200px] mx-auto space-y-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs uppercase tracking-wider font-bold mb-3">
            Interactive Assembly Finder & 60-Sec Field Triage
          </div>
          <h2 className="kg-h2 text-white">
            Exploded Spare Parts &amp; <span className="text-lime-400">DIY Check</span>
          </h2>
          <p className="mt-2 text-zinc-400 text-sm sm:text-base">
            Select a KrishiGears machine or filter by generic engine code (186F, 170F, 455cc Diesel) — aftermarket spares are supplied under generic engine-code compatibility (never misrepresented as third-party OEM), with prices and ordering on FarmingTools.in.
          </p>
        </div>

        {/* Voice / Text Search + Engine-Code Filter + 1-Tap Photo Intake */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4 space-y-3">
          <div className="flex flex-col gap-2.5 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => applyQueryMatch(e.target.value)}
                placeholder="Search SKU, engine or part (186F, recoil…)"
                className="h-[44px] w-full rounded-xl border border-zinc-700 bg-zinc-950 pl-10 pr-3 text-sm text-white placeholder:text-zinc-500 focus:border-lime-500 focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label="Voice language"
                className="inline-flex h-[44px] items-center rounded-xl border border-zinc-700 bg-zinc-950 p-1 gap-0.5"
              >
                {[
                  { code: "en-IN", label: "EN" },
                  { code: "hi-IN", label: "हिं" },
                  { code: "mr-IN", label: "मर" },
                ].map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setVoiceLang(opt.code)}
                    className={`h-[34px] rounded-lg px-2.5 text-xs font-bold transition ${
                      voiceLang === opt.code
                        ? "bg-[#15803D] text-white"
                        : "text-zinc-300 hover:bg-zinc-800"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={startVoiceSearch}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3.5 text-xs font-bold transition ${
                  listening
                    ? "border-lime-400 bg-lime-500 text-black"
                    : "border-zinc-700 bg-zinc-950 text-zinc-200 hover:border-lime-500"
                }`}
              >
                <Mic className="h-4 w-4" />
                {listening ? "Listening…" : "Speak Part"}
              </button>
              <a
                href={buildSparesWhatsAppUrl(
                  `Namaste KrishiGears Parts Desk, I am sending a photo of my machine nameplate / broken part (${activeMachine.id}) to confirm exact spare fitment.`
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#15803D] px-3.5 text-xs font-bold text-white hover:bg-[#166534]"
              >
                <Camera className="h-4 w-4" />
                Send Photo on WhatsApp
              </a>
            </div>
          </div>
          {voiceNote ? <p className="text-xs text-amber-300">{voiceNote}</p> : null}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">Engine Code:</span>
            {ENGINE_FILTERS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setEngineFilter(tag)}
                className={`min-h-[36px] rounded-full border px-3 text-xs font-bold transition ${
                  engineFilter === tag
                    ? "border-emerald-400 bg-emerald-500/20 text-emerald-300"
                    : "border-zinc-700 bg-zinc-950 text-zinc-300 hover:border-zinc-500"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Machine Selector */}
        <div className="flex flex-wrap gap-2">
          {(visibleMachines.length ? visibleMachines : HERO_SPARES_MACHINES).map((m) => {
            const isActive = m.id === activeMachine.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleMachineChange(m.id)}
                className={`min-h-[44px] rounded-xl border px-4 py-2 text-left text-xs font-bold transition sm:text-sm ${
                  isActive
                    ? "border-lime-500 bg-lime-500 text-black"
                    : "border-zinc-800 bg-zinc-900 text-zinc-200 hover:border-lime-500"
                }`}
              >
                <span className="font-mono mr-1.5 opacity-80">{m.id}</span>
                <span>{m.category}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Diagram & Hotspots */}
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5 lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-lime-400">
                  {activeMachine.category}
                </div>
                <h3 className="text-lg font-extrabold text-white sm:text-xl">
                  {activeMachine.name}
                </h3>
                <p className="text-xs text-zinc-400">{activeMachine.engineSpec}</p>
              </div>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-bold text-emerald-300">
                Tap numbered hotspot
              </span>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-zinc-700 bg-white">
              <img
                src={activeMachine.image}
                alt={activeMachine.name}
                className="h-full w-full object-contain p-4"
              />
              {activeMachine.parts.map((part) => {
                const selected = part.id === activePart.id;
                return (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => setActivePartId(part.id)}
                    style={{ left: `${part.x}%`, top: `${part.y}%` }}
                    aria-label={`${part.id}: ${part.nameEn}`}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border-2 font-mono text-xs font-extrabold shadow-md transition ${
                      selected
                        ? "z-20 scale-110 border-white bg-[#15803D] text-white ring-4 ring-[#15803D]/30"
                        : "z-10 border-[#0F172A] bg-white text-[#0F172A] hover:bg-[#ECFDF5]"
                    }`}
                  >
                    {part.id}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {activeMachine.parts.map((part) => {
                const selected = part.id === activePart.id;
                return (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => setActivePartId(part.id)}
                    className={`min-h-[44px] rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                      selected
                        ? "border-lime-500 bg-lime-500/15 text-lime-300"
                        : "border-zinc-700 bg-zinc-950 text-zinc-300 hover:border-zinc-500"
                    }`}
                  >
                    <span className="font-mono mr-1 font-bold">#{part.id}</span>
                    {part.nameEn}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Part Detail & Kit Builder */}
          <div className="space-y-5 lg:col-span-5">
            {activePart && (
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5 text-white">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-300">
                    Assembly #{activePart.id} · {activePart.sku}
                  </span>
                  <span className="rounded-full border border-zinc-700 bg-zinc-950 px-2.5 py-1 text-[11px] font-semibold text-zinc-300">
                    Dispatches in {activePart.dispatch}
                  </span>
                </div>

                <h4 className="text-xl font-extrabold">{activePart.nameEn}</h4>
                <div className="mt-0.5 text-sm font-semibold text-zinc-400">
                  {activePart.nameHi}
                </div>

                <div className="mt-4 rounded-xl border border-zinc-800 bg-zinc-950 p-3.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Fitment Spec</span>
                    <span className="font-semibold text-zinc-200">{activePart.fitment}</span>
                  </div>
                  {activePart.catalogSku && (
                    <div className="mt-2 flex items-center justify-between gap-2 border-t border-zinc-800 pt-2">
                      <span className="text-zinc-400">Catalog SKU</span>
                      <a
                        href={`/spare-parts?q=${encodeURIComponent(activePart.catalogSku)}#generic-spares-directory`}
                        className="font-mono font-bold text-emerald-400 underline hover:text-emerald-300"
                      >
                        {activePart.catalogSku}
                        {activePart.genericRef ? ` (${activePart.genericRef})` : ""} → Photo &amp; Spec
                      </a>
                    </div>
                  )}
                  <div className="mt-2 flex items-center justify-between gap-2 border-t border-zinc-800 pt-2">
                    <span className="text-zinc-400">Price &amp; ordering</span>
                    <a
                      href={
                        activePart.catalogSku
                          ? `${FARMINGTOOLS_SPARES_URL}?q=${encodeURIComponent(activePart.catalogSku)}`
                          : `${FARMINGTOOLS_SPARES_URL}#${activeMachine.id.toLowerCase()}`
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="font-bold text-lime-400 underline"
                    >
                      View price on FarmingTools.in →
                    </a>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <a
                    href={buildSparesWhatsAppUrl(
                      `Hello KrishiGears Parts Desk, I need ${activePart.nameEn} (SKU: ${activePart.sku}) for ${activeMachine.name}. Please share the current price and confirm fitment & dispatch.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#166534]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Order on WhatsApp
                  </a>

                  <button
                    type="button"
                    onClick={() => toggleKitItem(activePart.sku)}
                    className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
                      kitSkus.includes(activePart.sku)
                        ? "border-lime-500 bg-lime-500/15 text-lime-300"
                        : "border-zinc-700 bg-zinc-950 text-zinc-200 hover:border-lime-500"
                    }`}
                  >
                    {kitSkus.includes(activePart.sku) ? (
                      <>
                        <Check className="h-4 w-4" /> In Spare Kit
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" /> Add to Spare Kit
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5 text-white">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2 text-base font-extrabold">
                  <ShoppingBag className="h-4 w-4 text-lime-400" />
                  <span>Spare Kit Builder ({kitItems.length})</span>
                </div>
              </div>

              {kitItems.length === 0 ? (
                <p className="text-xs text-zinc-400">
                  Add wear parts above (blades, belts, filters) to build one combined WhatsApp parts quote.
                </p>
              ) : (
                <div className="space-y-2.5">
                  <ul className="space-y-1.5 text-xs text-zinc-200">
                    {kitItems.map((item) => (
                      <li key={item.sku} className="flex items-center justify-between gap-2 tabular-nums">
                        <span className="truncate font-medium">
                          {item.nameEn} (<span className="font-mono">{item.sku}</span>)
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <button
                      type="button"
                      onClick={copyKitQuote}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-950 px-3 text-xs font-bold text-zinc-200"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      {copiedKit ? "Copied" : "Copy Quote"}
                    </button>
                    <a
                      href={buildSparesWhatsAppUrl(kitQuoteText)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#15803D] px-3 text-xs font-bold text-white hover:bg-[#166534]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Send Kit Order
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 60-Second Pre-Warranty Field Triage */}
        <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-5 text-[#92400E]">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Wrench className="h-5 w-5" />
              <h3 className="text-lg font-extrabold text-[#0F172A]">
                60-Second Pre-Warranty Field Triage — {activeMachine.id}
              </h3>
            </div>
            <a
              href={buildSparesWhatsAppUrl(
                `Hello KrishiGears Service Team, I ran the 60-sec field check for ${activeMachine.name} (Symptom: ${activeTriage?.symptom}). Need technician video call support.`
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold !text-white hover:bg-emerald-800"
            >
              <MessageCircle className="h-4 w-4" />
              Book Technician Video Call
            </a>
          </div>

          <div className="mb-4 flex flex-wrap gap-2">
            {activeMachine.triage.map((item, idx) => (
              <button
                key={item.symptom}
                type="button"
                onClick={() => setActiveSymptomIdx(idx)}
                className={`min-h-[44px] rounded-xl border px-3.5 py-1.5 text-xs font-bold transition ${
                  idx === activeSymptomIdx
                    ? "border-[#92400E] bg-[#92400E] text-white"
                    : "border-[#FDE68A] bg-white text-[#92400E] hover:border-[#92400E]"
                }`}
              >
                {item.symptom}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
            {activeTriage?.checks.map((chk, idx) => (
              <div
                key={chk}
                className="flex items-start gap-2.5 rounded-xl border border-[#FDE68A] bg-white p-3.5 text-xs font-semibold text-[#0F172A]"
              >
                <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                <span>
                  Step {idx + 1}: {chk}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
