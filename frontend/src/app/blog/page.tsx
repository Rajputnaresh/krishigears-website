import { Metadata } from 'next';
import Page from "@/pages_temp/Blog.jsx";
import { BLOG_POSTS_ARRAY } from "@/data/blogPosts";

export const metadata: Metadata = {
  title: "Troubleshooting & Field Service Hub",
  description: "74 verified technical guides for power weeders, chain trenchers, solar earthing rigs, dehydrators, brush cutters, chainsaws, pressure washers, foggers & SMAM subsidies.",
  alternates: {
    canonical: "https://krishigears.com/blog",
  },
  openGraph: {
    title: "KrishiGears Field Service & Farmer Knowledge Hub",
    description: "Expert mechanical repair guides, engine maintenance tolerances, and field agronomy for Indian agricultural machinery.",
    url: "https://krishigears.com/blog",
    siteName: "KrishiGears",
    images: [{ url: "/images/products/weeder.webp", width: 800, height: 600, alt: "KrishiGears Field Service Hub" }],
  },
};

const latestGuides = BLOG_POSTS_ARRAY.slice(-12).reverse();

const blogJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://krishigears.com/blog#collection",
      "name": "KrishiGears Engineering & Service Hub",
      "description": "Comprehensive troubleshooting guides and field maintenance specifications for Indian farmers and machinery dealers.",
      "url": "https://krishigears.com/blog"
    },
    {
      "@type": "ItemList",
      "@id": "https://krishigears.com/blog#featured-guides",
      "name": "2026 Agricultural & Contractor Machinery Technical Guides",
      "numberOfItems": latestGuides.length,
      "itemListElement": latestGuides.map((post, idx) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "name": post.title,
        "url": `https://krishigears.com/blog/${post.slug}`
      }))
    },
    {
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
          "name": "Engineering & Service Hub",
          "item": "https://krishigears.com/blog"
        }
      ]
    }
  ]
};

export default function RoutePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
      <Page />
    </>
  );
}
