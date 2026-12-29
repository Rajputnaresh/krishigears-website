import Page from "@/pages_temp/SpareParts.jsx";
import Link from "next/link";
import { clampTitle, clampDescription } from "@/lib/seo-metadata";

export const revalidate = 86400;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const districtSlug = slug.includes("-in-") ? slug.split("-in-").pop()! : slug.replace(/^power-weeder-spare-parts-in-/, "").replace(/^power-weeder-spare-parts-/, "");
  const districtName = districtSlug ? districtSlug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : "India";
  const title = clampTitle(`${districtName} Power Weeder Spares Desk`, 45);
  const description = clampDescription(`${districtName} power weeder spare parts & 168F/170F/186F/GX35 fitment check. Supplied pan-India with fitment verification.`, 155);

  return {
    title,
    description,
    alternates: {
      canonical: `https://krishigears.com/spare-parts/${slug}`
    },
    openGraph: {
      title,
      description,
      url: `https://krishigears.com/spare-parts/${slug}`,
      siteName: "KrishiGears",
      images: [{ url: "/images/products/weeder.webp", width: 800, height: 600, alt: districtName }],
    }
  };
}

export default async function SparePartsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const districtSlug = slug.includes("-in-") ? slug.split("-in-").pop()! : slug.replace(/^power-weeder-spare-parts-in-/, "").replace(/^power-weeder-spare-parts-/, "");
  const districtName = districtSlug ? districtSlug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : "India";

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://krishigears.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Spare Parts",
        "item": "https://krishigears.com/products/category/power-weeder-spare-parts"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": `${districtName} Spares`,
        "item": `https://krishigears.com/spare-parts/${slug}`
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Page />
      <aside className="max-w-[1200px] mx-auto px-6 py-6 mb-6 rounded-xl border border-zinc-800 bg-zinc-950 flex flex-wrap items-center justify-between gap-4 text-sm text-zinc-300">
        <div>
          <span className="text-lime-400 font-bold">National Spares Catalogue ({districtName}):</span>{" "}
          Browse all 1,746 universal generic engine-code spare parts or verify 168F / 170F / 186F / GX35 shaft &amp; engine dimensions before ordering.
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/products/category/power-weeder-spare-parts" className="px-4 py-2 rounded-md bg-lime-500 text-black font-bold hover:bg-lime-400 transition">
            National Spares Hub →
          </Link>
          <Link href="/spare-parts/168f-170f-gx35-fitment-guide" className="px-4 py-2 rounded-md border border-zinc-700 hover:border-lime-500 text-zinc-200 font-semibold transition">
            168F / 170F Fitment Guide
          </Link>
        </div>
      </aside>
    </>
  );
}
