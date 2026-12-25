import { Metadata } from 'next';
import Page from "@/pages_temp/SpareParts.jsx";
import { clampDescription } from "@/lib/seo-metadata";

export const metadata: Metadata = {
  title: "Agricultural Machinery Spare Parts",
  description: clampDescription("Search 1,746 universal generic spare parts (1,447 verified photos, 20 assembly diagrams, 6 kits). Quote-only B2B procurement with 168F/170F/186F/GX35 fitment check.", 155),
  alternates: {
    canonical: "https://krishigears.com/spare-parts"
  },
  openGraph: {
    title: "KrishiGears Generic Engine-Code Spare Parts & Diagrams Hub",
    description: "Search 1,746 universal generic spare parts, 1,447 verified clean photos, 20 live assembly diagrams, and 6 maintenance kits. Quote-only B2B supply across India.",
    url: "https://krishigears.com/spare-parts",
    siteName: "KrishiGears",
    images: [{ url: "/images/products/weeder.webp", width: 800, height: 600, alt: "KrishiGears Spare Parts" }],
  }
};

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
      "item": "https://krishigears.com/spare-parts"
    }
  ]
};

export default function SparePartsRootPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Page />
    </>
  );
}
