import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowLeft, ShieldCheck, Wrench } from "lucide-react";
import { COMPARISON_PAGES } from "@/data/comparisons";
import { COMPANY } from "@/data/catalog";
import { clampTitle, clampDescription } from "@/lib/seo-metadata";

export async function generateStaticParams() {
  return COMPARISON_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = COMPARISON_PAGES.find((p) => p.slug === slug);
  if (!page) return { title: "Comparison Not Found" };

  return {
    title: clampTitle(page.metaTitle, 45),
    description: clampDescription(page.metaDescription, 155),
    keywords: page.keywords,
    alternates: { canonical: `https://krishigears.com/compare/${page.slug}` },
  };
}

export default async function ComparisonDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = COMPARISON_PAGES.find((p) => p.slug === slug);
  if (!page) notFound();

  const others = COMPARISON_PAGES.filter((p) => p.slug !== slug).slice(0, 4);
  const waMsg = encodeURIComponent(
    `Hello KrishiGears, I read "${page.title}" and want a genuine KrishiGears recommendation & quotation.`
  );

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `https://krishigears.com/compare/${page.slug}`,
        name: page.title,
        description: page.metaDescription,
        url: `https://krishigears.com/compare/${page.slug}`,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "[data-aeo-capsule]"],
        },
        publisher: {
          "@type": "Organization",
          name: COMPANY.legalName,
          url: "https://krishigears.com",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://krishigears.com" },
          { "@type": "ListItem", position: 2, name: "Compare", item: "https://krishigears.com/compare" },
          {
            "@type": "ListItem",
            position: 3,
            name: page.metaTitle,
            item: `https://krishigears.com/compare/${page.slug}`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="py-12 md:py-16 px-5 sm:px-8 max-w-[1160px] mx-auto space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
        <Link href="/compare" className="inline-flex items-center gap-1 hover:text-lime-400">
          <ArrowLeft className="h-3.5 w-3.5" /> All Comparisons
        </Link>
        <span>/</span>
        <span className="text-zinc-300">{page.eyebrow}</span>
      </div>

      <header className="space-y-4">
        <div className="kg-eyebrow">{page.eyebrow}</div>
        <h1 className="kg-h1 text-white max-w-4xl">{page.title}</h1>
        <p data-aeo-capsule className="rounded-xl border border-lime-500/40 bg-lime-500/5 p-5 text-sm sm:text-base text-zinc-100 leading-relaxed">
          <strong className="text-lime-400">Quick Answer: </strong>
          {page.answerCapsule}
        </p>
        <p className="text-xs text-zinc-400 max-w-3xl">{page.disclaimer}</p>
      </header>

      <section className="space-y-4">
        <h2 className="kg-h2 text-white">Side-by-Side Technical &amp; Supply Comparison</h2>
        <div className="overflow-x-auto border border-zinc-800 rounded-xl">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-zinc-900 border-b border-zinc-800 text-zinc-300">
                <th className="py-3.5 px-4 font-semibold">Criterion</th>
                <th className="py-3.5 px-4 font-semibold">Legacy / Alternative Option</th>
                <th className="py-3.5 px-4 font-semibold text-lime-400">KrishiGears Advantage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800 text-zinc-200">
              {page.rows.map((r) => (
                <tr key={r.criterion} className="hover:bg-zinc-900/40">
                  <td className="py-3.5 px-4 font-medium">{r.criterion}</td>
                  <td className="py-3.5 px-4 text-zinc-400">{r.legacyOrAlternative}</td>
                  <td className="py-3.5 px-4 text-zinc-100">{r.krishigears}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="kg-h2 text-white">Recommended Active Options via KrishiGears</h2>
        <div className="grid md:grid-cols-2 gap-5">
          {page.recommendations.map((rec) => (
            <div key={rec.title} className="border border-zinc-800 rounded-xl p-6 bg-zinc-900/40 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider bg-lime-500/15 text-lime-400 border border-lime-500/30 px-2.5 py-0.5 rounded">
                  {rec.tag}
                </span>
                <h3 className="font-bold text-white text-lg">{rec.title}</h3>
                <p className="text-sm text-zinc-300">{rec.spec}</p>
                <div className="font-mono text-lime-400 text-sm font-semibold">{rec.priceRef}</div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href={rec.b2bHref} className="px-4 py-2.5 bg-lime-500 text-black font-bold rounded-md text-xs hover:bg-lime-400 inline-flex items-center gap-1.5">
                  Wholesale / Specs <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a href={rec.retailHref} target="_blank" rel="noopener noreferrer" className="px-4 py-2.5 border border-zinc-700 text-zinc-200 font-bold rounded-md text-xs hover:border-lime-500">
                  Retail on FarmingTools.in →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="h-4 w-4" /> Talk to KrishiGears Engineering Desk
          </div>
          <p className="text-sm text-zinc-200">
            Get verified pricing, 1-on-1 video selection help, GST proforma invoice, and spare-parts compatibility check before ordering.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href={`https://api.whatsapp.com/send?phone=${COMPANY.whatsapp}&text=${waMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-lime-500 text-black font-bold rounded-md text-xs hover:bg-lime-400"
          >
            WhatsApp Expert
          </a>
          <Link href="/bulk-order" className="px-5 py-2.5 border border-zinc-700 text-zinc-100 font-bold rounded-md text-xs hover:border-lime-500">
            Request Bulk RFQ
          </Link>
          <Link href={page.relatedGuideHref} className="px-4 py-2.5 border border-zinc-800 text-lime-400 font-semibold rounded-md text-xs hover:border-lime-500 inline-flex items-center gap-1">
            <Wrench className="h-3.5 w-3.5" /> {page.relatedGuideLabel}
          </Link>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="kg-h2 text-white">Frequently Asked Questions</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {page.faqs.map((f) => (
            <div key={f.q} className="border border-zinc-800 rounded-xl p-5 bg-zinc-950 space-y-2">
              <h3 className="font-bold text-white text-sm">{f.q}</h3>
              <p className="text-xs text-zinc-300 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4 pt-4 border-t border-zinc-800">
        <h2 className="text-lg font-bold text-white">More Brand &amp; Category Comparisons</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {others.map((o) => (
            <Link key={o.slug} href={`/compare/${o.slug}`} className="border border-zinc-800 rounded-lg p-3.5 bg-zinc-900/30 hover:border-lime-500/60 transition block">
              <div className="text-xs font-bold text-white leading-snug">{o.metaTitle} →</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
