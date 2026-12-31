import type { Metadata } from "next";
import Link from "next/link";
import { FileDown, ShieldCheck, MessageCircle } from "lucide-react";
import { COMPANY } from "@/data/catalog";
import { VERIFIED_BROCHURES, PRODUCT_BROCHURES_COUNT } from "@/data/brochures";

export const metadata: Metadata = {
  title: "Verified Product Brochures (PDF)",
  description:
    "Download 13 verified KrishiGears machinery specification brochures, the 16-page Food Dehydrator Cookbook (42 veg recipes), and the 34-page 2026 Master Catalog PDF.",
  alternates: { canonical: "https://krishigears.com/brochures" },
};

export default function BrochuresPage() {
  return (
    <main className="mx-auto max-w-[1400px] px-6 md:px-12 py-14 space-y-12">
      <header className="max-w-3xl space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-lime-500/40 bg-lime-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-lime-400">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Verified Specification PDFs · 2026 Edition
        </span>
        <h1 className="font-display text-3xl md:text-5xl font-black text-white text-balance">
          KrishiGears Product Brochures
        </h1>
        <p className="text-zinc-300 leading-relaxed text-base">
          Verified category-wise specification brochures compiled strictly from supplier datasheets — no prices printed so
          every quotation reflects current freight, GST, and exact configuration. Official GST billing by{" "}
          <strong className="text-white">{COMPANY.legalName}</strong> (GSTIN:{" "}
          <span className="font-mono">{COMPANY.gst}</span>).
        </p>
      </header>

      <section className="rounded-2xl border border-lime-500/50 bg-lime-500/10 p-6 md:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-lime-400">
            All-In-One Master Catalog · 34 Pages · 14 Chapters · 5.2 MB Searchable PDF (v3.0)
          </div>
          <h2 className="font-display text-2xl font-black text-white">
            KrishiGears Complete Product Catalog 2026
          </h2>
          <p className="text-sm text-zinc-200">
            Full category-wise specification book combining all 12 verified photo brochure chapters (trenchers, dehydrators,
            weeders, reapers, brush cutters, augers, chainsaws, tea harvesters, chippers, chaff cutters, MHE, sprayers/HTP
            &amp; water pumps/washers) with all 93 commercial food processing lines (222 SKUs), X1-RM40 rice mill &amp;
            additional active KrishiGears models. No prices printed.
          </p>
        </div>
        <a
          href="/brochures/krishigears-complete-catalog-2026.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-lime-500 hover:bg-lime-400 px-6 py-3 text-sm font-extrabold text-black whitespace-nowrap transition"
        >
          <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
          Download Master PDF
        </a>
      </section>

      <section className="rounded-2xl border border-emerald-700/40 bg-emerald-950/25 p-5 md:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
            Individual Product Spec Sheets · {PRODUCT_BROCHURES_COUNT} Models
          </div>
          <h2 className="font-display text-lg font-bold text-white">
            Need a 1-page PDF for a single machine?
          </h2>
          <p className="text-sm text-zinc-300">
            Every active KrishiGears product page now includes a dedicated 1-page A4 vector spec sheet (verified
            specs, QR WhatsApp quote &amp; uniform warranty terms — no prices printed).
          </p>
        </div>
        <Link
          href="/products"
          className="inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-lg border border-lime-500/50 px-5 py-2 text-sm font-bold text-lime-400 hover:bg-lime-500/10 whitespace-nowrap transition"
        >
          Browse All Products →
        </Link>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {VERIFIED_BROCHURES.map((b) => {
          const waHref = `https://api.whatsapp.com/send?phone=${COMPANY.whatsapp}&text=${encodeURIComponent(
            `Hi KrishiGears, I reviewed the ${b.title} brochure (${b.waKeyword}). Please share written quotation with freight and GST.`
          )}&utm_source=website&utm_medium=whatsapp&utm_campaign=brochures_hub`;
          return (
            <article
              key={b.slug}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-950/70 p-6 space-y-5 hover:border-lime-500/50 transition"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-zinc-400">
                  <span className="rounded-full bg-emerald-950/80 border border-emerald-700/50 px-2.5 py-0.5 text-emerald-300 font-semibold">
                    {b.models}
                  </span>
                  <span>{b.sizeKb} KB PDF</span>
                </div>
                <h2 className="font-display text-xl font-bold text-white leading-snug">
                  {b.title}
                </h2>
                <p className="text-sm text-zinc-300 leading-relaxed">{b.subtitle}</p>
                <p className="text-xs text-zinc-400 font-mono">{b.hsnNote}</p>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-2 border-t border-zinc-800/80">
                <a
                  href={b.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg bg-lime-500 hover:bg-lime-400 px-4 py-2 text-sm font-bold text-black transition"
                >
                  <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Download PDF
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-zinc-700 hover:border-lime-500 hover:text-lime-400 px-3.5 py-2 text-sm font-semibold text-zinc-200 transition"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Quote
                </a>
              </div>
            </article>
          );
        })}
      </section>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <h2 className="font-display text-lg font-bold text-white">
            Warranty, Cancellation &amp; Transit Damage Policy
          </h2>
          <p className="text-sm text-zinc-300">
            Branded machines carry a 1-Year Standard Service Warranty (free video diagnosis &amp; waived labour; no
            2nd-year plan; generic items carry no warranty). Booking token is non-refundable on buyer change of mind.
          </p>
        </div>
        <Link
          href="/warranty-and-support"
          className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-lime-500/50 px-5 py-2 text-sm font-bold text-lime-400 hover:bg-lime-500/10 whitespace-nowrap transition"
        >
          Read Full Policy →
        </Link>
      </section>
    </main>
  );
}
