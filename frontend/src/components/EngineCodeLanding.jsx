import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { MessageCircle, ExternalLink, ArrowRight, Wrench } from "lucide-react";
import { COMPANY } from "@/data/catalog";
import { ENGINE_CODE_MAP, filterEngineRows } from "@/data/engineCodePages";
import EngineCodeLinks from "@/components/EngineCodeLinks";

const DISPLAY_LIMIT = 48;

function loadSparesSnapshot() {
  const jsonPath = path.join(process.cwd(), "public/data/generic-spares-b2b.json");
  const imgDir = path.join(process.cwd(), "public/images/spares");
  const data = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
  const photoSet = new Set(
    fs
      .readdirSync(imgDir)
      .filter((f) => f.endsWith(".webp"))
      .map((f) => f.slice(0, -5))
  );
  return { sections: data.sections || [], rows: data.rows || [], photoSet };
}

function specBadges(e) {
  if (!e) return [];
  const out = [];
  if (e.engine_code) out.push(e.engine_code);
  if (e.cc) out.push(`${e.cc}cc`);
  if (e.shaft_mm) out.push(`${e.shaft_mm}mm`);
  if (e.splines) out.push(`${e.splines}T`);
  if (e.port_in) out.push(`${e.port_in}"`);
  return out;
}

export default function EngineCodeLanding({ slug }) {
  const spec = ENGINE_CODE_MAP[slug];
  if (!spec) return null;

  const { rows, photoSet } = loadSparesSnapshot();
  const matched = filterEngineRows(spec, rows);
  const photographed = matched.filter((r) => photoSet.has(r.s));
  const unphotographed = matched.filter((r) => !photoSet.has(r.s));
  const featured = [...photographed, ...unphotographed].slice(0, DISPLAY_LIMIT);

  const canonical = `https://krishigears.com/spare-parts/${spec.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://krishigears.com" },
          { "@type": "ListItem", position: 2, name: "Spare Parts", item: "https://krishigears.com/spare-parts" },
          { "@type": "ListItem", position: 3, name: spec.title, item: canonical },
        ],
      },
      {
        "@type": "TechArticle",
        "@id": `${canonical}#article`,
        headline: spec.h1,
        description: spec.metaDescription,
        inLanguage: "en-IN",
        datePublished: "2026-12-26T00:00:00+05:30",
        dateModified: "2026-12-26T00:00:00+05:30",
        author: { "@type": "Organization", name: "KrishiGears Technical Desk", url: "https://krishigears.com" },
        publisher: { "@type": "Organization", name: COMPANY.legalName, url: "https://krishigears.com" },
      },
      {
        "@type": "FAQPage",
        mainEntity: spec.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div data-testid={`engine-code-page-${spec.slug}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="kg-section bg-black pt-[100px] md:pt-[116px] border-b border-zinc-800">
        <div className="max-w-[1280px] mx-auto space-y-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
            <Link href="/" className="hover:text-lime-400">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/spare-parts" className="hover:text-lime-400">Spare Parts</Link>
            <span aria-hidden="true">/</span>
            <span className="text-zinc-200">{spec.code}</span>
          </nav>

          <div className="space-y-4">
            <h1 className="kg-h1 text-white text-balance max-w-3xl">{spec.h1}</h1>
            <p className="text-base text-zinc-300 leading-relaxed max-w-[54ch] text-pretty">
              {spec.summary}
            </p>
            <p className="text-xs text-zinc-400 tabular-nums">
              {matched.length.toLocaleString("en-IN")} indexed SKUs ·{" "}
              {photographed.length.toLocaleString("en-IN")} verified clean photos · Quote-only B2B procurement
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(`Namaste KrishiGears B2B Parts Desk, please quote wholesale ${spec.familyLabel} spares. Part codes / qty: `)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 text-xs font-extrabold !text-white hover:bg-emerald-800 transition"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> Request Wholesale Quote
            </a>
            <Link
              href="/products/category/power-weeder-spare-parts#assembly-diagrams"
              className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-zinc-700 px-5 text-xs font-bold text-zinc-100 hover:border-lime-500 hover:text-lime-400 transition"
            >
              <Wrench className="h-4 w-4" aria-hidden="true" /> Open {spec.diagramModel} Diagram
            </Link>
            <a
              href={`https://farmingtools.in/pages/spare-parts?eng=${encodeURIComponent(spec.retailQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-zinc-700 px-5 text-xs font-bold text-lime-400 hover:border-lime-500 transition"
            >
              Retail prices on FarmingTools.in <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="pt-2">
            <EngineCodeLinks activeSlug={spec.slug} />
          </div>
        </div>
      </section>

      <section className="kg-section bg-surface border-b border-zinc-800">
        <div className="max-w-[1280px] mx-auto grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="kg-h2 text-white text-balance">Fitment Checks Before Ordering</h2>
            <p className="text-sm text-zinc-300 leading-relaxed max-w-[52ch] text-pretty">
              KrishiGears procures spares per verified order with zero held stock. Share your machine nameplate and old part photo against these four checks to avoid returns.
            </p>
            <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-black">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-zinc-800 bg-zinc-900 text-zinc-300">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-bold">Check</th>
                    <th scope="col" className="px-4 py-3 font-bold">What to Measure / Confirm</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800">
                  {spec.specs.map((row) => (
                    <tr key={row.check}>
                      <td className="px-4 py-3 font-bold text-white whitespace-nowrap align-top">{row.check}</td>
                      <td className="px-4 py-3 text-zinc-300 leading-relaxed">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h2 className="kg-h2 text-white text-balance">Compatible Service Kits</h2>
            {spec.kits.length > 0 ? (
              <div className="space-y-3">
                {spec.kits.map((k) => (
                  <div key={k.sku} className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-bold text-lime-400">{spec.code} · {k.ivl}</span>
                      <span className="font-mono text-zinc-400 tabular-nums">{k.sku}</span>
                    </div>
                    <h3 className="text-sm font-extrabold text-white">{k.title}</h3>
                    <p className="text-xs text-zinc-300 leading-relaxed">{k.items}</p>
                    <a
                      href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(`Namaste KrishiGears B2B Parts Desk, please quote wholesale ${k.sku} (${k.title}). Qty: `)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 text-xs font-extrabold !text-white hover:bg-emerald-800 transition"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" /> Quote {k.sku}
                    </a>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 space-y-3">
                <p className="text-xs text-zinc-300 leading-relaxed max-w-[52ch]">
                  No standalone {spec.code} kit code is locked yet. Request a custom mixed-carton service kit for {spec.compatibleModels.join(", ")} or inspect our 6 ready engine kits.
                </p>
                <Link
                  href="/products/category/power-weeder-spare-parts#maintenance-kits"
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-4 text-xs font-bold text-lime-400 hover:border-lime-500"
                >
                  View all 6 maintenance kits <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}
            <p className="text-xs text-zinc-400 leading-relaxed">
              Compatible machine lines: <span className="font-mono text-zinc-200">{spec.compatibleModels.join(" · ")}</span>
            </p>
          </div>
        </div>
      </section>

      <section className="kg-section bg-black border-b border-zinc-800">
        <div className="max-w-[1280px] mx-auto space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="kg-h2 text-white text-balance">
                {spec.code} Catalog Codes ({featured.length} of {matched.length})
              </h2>
              <p className="text-xs text-zinc-400 max-w-[52ch] leading-relaxed">
                Photographed items appear first. Unverified items display WA so our parts desk confirms photos before dispatch. Zero wholesale or cost pricing shown publicly.
              </p>
            </div>
            <Link
              href={`/spare-parts?q=${encodeURIComponent(spec.directoryQuery)}`}
              className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-zinc-700 px-4 text-xs font-bold text-lime-400 hover:border-lime-500"
            >
              Search all {matched.length} {spec.code} SKUs <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {featured.map((row) => {
              const hasPhoto = photoSet.has(row.s);
              const badges = specBadges(row.e);
              return (
                <article
                  key={row.s}
                  className="rounded-xl border border-zinc-800 bg-zinc-900 p-3 flex gap-3 items-start"
                >
                  {hasPhoto ? (
                    <img
                      src={`/images/spares/${row.s}.webp`}
                      alt={`${row.n} (${row.s})`}
                      width={64}
                      height={64}
                      loading="lazy"
                      className="h-16 w-16 shrink-0 rounded-lg border border-zinc-700 bg-white object-contain p-1"
                    />
                  ) : (
                    <div
                      aria-label="Photo confirmed on WhatsApp"
                      className="h-16 w-16 shrink-0 rounded-lg border border-zinc-700 bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-300"
                    >
                      WA
                    </div>
                  )}
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-zinc-400 tabular-nums">
                      <span>{row.s}</span>
                      {row.c ? <span>· {row.c}</span> : null}
                    </div>
                    <h3 className="text-xs font-bold text-white leading-snug line-clamp-2">{row.n}</h3>
                    {badges.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {badges.map((b) => (
                          <span key={b} className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-xs text-zinc-300">
                            {b}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    <a
                      href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(`Namaste KrishiGears B2B Parts Desk, please quote ${row.s}${row.c ? ` (${row.c})` : ""} - ${row.n}. Qty: `)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-bold text-lime-400 hover:underline"
                    >
                      Quote part <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="kg-section bg-surface">
        <div className="max-w-[960px] mx-auto space-y-5">
          <h2 className="kg-h2 text-white text-balance">{spec.code} Compatibility FAQ</h2>
          <div className="divide-y divide-zinc-800 rounded-xl border border-zinc-800 bg-black">
            {spec.faqs.map((faq) => (
              <details key={faq.q} className="group">
                <summary className="min-h-[44px] cursor-pointer list-none px-5 py-3.5 text-sm font-bold text-white flex items-center justify-between gap-4 hover:text-lime-400">
                  <span>{faq.q}</span>
                  <span className="text-xs text-zinc-400 shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                </summary>
                <p className="px-5 pb-4 text-xs text-zinc-300 leading-relaxed max-w-[54ch] text-pretty">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
