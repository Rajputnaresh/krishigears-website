import { POWER_WEEDER_FAQS, CATEGORY_FAQS } from "@/lib/product-specifications.mjs";
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { clampTitle, clampDescription } from "@/lib/seo-metadata";
import Page from "@/pages_temp/CategoryPage.jsx";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { brochuresForEnquiry } from "@/data/brochures";
import equipmentEnquiries from "@/data/equipmentEnquiries.json";
import Link from "next/link";


export async function generateStaticParams() {
  return [...CATEGORIES, ...equipmentEnquiries].map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({

  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const enquiry = equipmentEnquiries.find((entry) => entry.slug === slug);
  if (enquiry) {
    return {
      title: clampTitle(enquiry.title, 45),
      description: clampDescription(enquiry.description, 155),
      alternates: { canonical: `https://krishigears.com/products/category/${slug}` },
    };
  }
  const category = CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    return {
      title: "Category Not Found",
      robots: { index: false, follow: false },
    };
  }

  const isSpareParts = slug === "power-weeder-spare-parts";
  // No brand inside the title: the layout template appends " | KrishiGears",
  // so embedding it here produced "… | KrishiGears | KrishiGears".
  const rawTitle = isSpareParts
    ? "Power Weeder Spares Wholesale & Price List"
    : slug === "commercial-contractor-fleet"
    ? "Chain Trenchers, Earthing Rigs & Dehydrators"
    : slug === "earth-augers"
    ? "Earth Augers & 20-Ft Solar Earthing Rigs B2B"
    : `${category.name} B2B Price & Dealership`;
  const title = clampTitle(rawTitle, 45);
  const rawDescription = slug === "power-weeders"
    ? "Compare power weeder engine, HP, displacement, transmission and tilling dimensions. Supplier-confirmed quotations for dealer and bulk orders across India."
    : slug === "commercial-contractor-fleet"
    ? "KrishiGears contractor fleet: KG-TR15D 15 HP portable chain trencher (₹3,50,000), KG-EEA700 20-ft earthing rig & stainless steel commercial dehydrators."
    : isSpareParts
    ? "Search 1,746 universal generic power weeder, brush cutter & tiller spare parts (1,447 verified photos, 6 kits). Quote-only B2B procurement, GST billed."
    : `B2B supply of KrishiGears ${category.name} for Indian dealers, FPOs & contractors. Model-verified specs, GST invoicing & dealer margin support on quotation.`;
  const description = clampDescription(rawDescription, 155);

  return {
    title,
    description,
    keywords: isSpareParts ? [
      "power weeder spare parts wholesale",
      "power weeder spare parts suppliers",
      "power tiller spare parts price list pdf",
      "agricultural machinery spare parts suppliers",
      "power weeder attachments wholesale",
      "brush cutter spare parts wholesale"
    ] : undefined,
    alternates: {
      canonical: `https://krishigears.com/products/category/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://krishigears.com/products/category/${slug}`,
      siteName: "KrishiGears",
      images: [
        {
          url: category.image || "/images/products/weeder.webp",
          width: 1200,
          height: 630,
          alt: category.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [category.image || "/images/products/weeder.webp"],
    },
  };
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const enquiry = equipmentEnquiries.find((entry) => entry.slug === slug);
  if (enquiry) {
    const enquiryBreadcrumbJsonLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://krishigears.com" },
        { "@type": "ListItem", "position": 2, "name": "Products", "item": "https://krishigears.com/products" },
        { "@type": "ListItem", "position": 3, "name": enquiry.name, "item": `https://krishigears.com/products/category/${slug}` },
      ],
    };
    const enquiryFaqJsonLd = enquiry.faqs?.length
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": enquiry.faqs.map(({ question, answer }) => ({
            "@type": "Question",
            "name": question,
            "acceptedAnswer": { "@type": "Answer", "text": answer },
          })),
        }
      : null;

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(enquiryBreadcrumbJsonLd).replace(/</g, "\\u003c") }}
        />
        {enquiryFaqJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(enquiryFaqJsonLd).replace(/</g, "\\u003c") }}
          />
        )}
        <main className="mx-auto max-w-4xl space-y-10 px-5 py-16">
        <header className="space-y-4">
          <Link href="/products" className="underline">Equipment catalogue</Link>
          <h1 className="text-4xl font-bold">{enquiry.name}</h1>
          <p className="font-semibold">{enquiry.audience}</p>
          <p>{enquiry.intro}</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/bulk-order" className="inline-flex min-h-11 items-center rounded bg-emerald-700 px-5 font-semibold text-white">Request a quote</Link>
            {brochuresForEnquiry(slug).map((b) => (
              <a
                key={b.slug}
                href={b.file}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded border border-emerald-700 px-5 font-semibold text-emerald-700 hover:bg-emerald-50"
              >
                Download Verified Brochure (PDF · {b.sizeKb} KB)
              </a>
            ))}
          </div>
        </header>
        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">{enquiry.contextTitle}</h2>
          <p>{enquiry.context}</p>
          <dl className="space-y-3">
            {enquiry.checklist.map(({ label, detail }) => (
              <div key={label}><dt className="font-semibold">{label}</dt><dd>{detail}</dd></div>
            ))}
          </dl>
        </section>
        {enquiry.examples.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-2xl font-semibold">Supplier catalogue references</h2>
            <ul className="space-y-3">
              {enquiry.examples.map(({ name, attributes, source }) => (
                <li key={name}><a className="font-semibold underline" href={source}>{name}</a><p>{attributes}</p></li>
              ))}
            </ul>
            <p>{enquiry.exampleNote}</p>
          </section>
        )}
        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">{enquiry.safetyTitle}</h2>
          <p>{enquiry.safety}</p>
          <ul className="space-y-2">
            {enquiry.sources.map(({ label, url }) => (
              <li key={url}><a className="underline" href={url}>{label}</a></li>
            ))}
          </ul>
        </section>
        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">Common questions</h2>
          {enquiry.faqs.map(({ question, answer }) => (
            <details key={question} className="rounded border p-4">
              <summary className="cursor-pointer font-semibold">{question}</summary>
              <p className="mt-2">{answer}</p>
            </details>
          ))}
          <p>{enquiry.request}</p>
          <Link href={enquiry.relatedHref} className="underline">{enquiry.relatedTitle}</Link>
          <p>{enquiry.relatedNote}</p>
        </section>
      </main>
      </>
    );
  }
  const category = CATEGORIES.find((c) => c.slug === slug);

  // Only two categories exist in the catalog. Without this, an unknown slug
  // rendered a "Category not found" page that still returned 200, which reads
  // to a crawler as a real page with very little content.
  if (!category) notFound();

  const items = PRODUCTS.filter((p) => p.category === slug);

  const categoryJsonLd = category ? {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": `${category.name} - KrishiGears B2B`,
    "description": `Commercial supply catalog for ${category.name}.`,
    "url": `https://krishigears.com/products/category/${slug}`,
    "mainEntity": {
      "@type": "ItemList",
      "numberOfItems": items.length,
      "itemListElement": items.map((prod, idx) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "name": prod.name,
        "url": `https://krishigears.com/products/${prod.slug}`,
        "image": prod.images?.[0] ? (prod.images[0].startsWith("http") ? prod.images[0] : `https://krishigears.com${prod.images[0]}`) : "https://krishigears.com/images/products/weeder.webp",
      }))
    }
  } : null;

  const categoryFaqList = slug === "power-weeders" ? POWER_WEEDER_FAQS : (CATEGORY_FAQS as Record<string, Array<{ question: string; answer: string }>>)[slug] || [];
  const faqJsonLd = categoryFaqList.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": categoryFaqList.map(({ question, answer }) => ({
      "@type": "Question",
      "name": question,
      "acceptedAnswer": { "@type": "Answer", "text": answer },
    })),
  } : null;

  const categoryBreadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://krishigears.com" },
      { "@type": "ListItem", "position": 2, "name": "Products", "item": "https://krishigears.com/products" },
      { "@type": "ListItem", "position": 3, "name": category.name, "item": `https://krishigears.com/products/category/${slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(categoryBreadcrumbJsonLd).replace(/</g, "\\u003c") }}
      />
      {categoryJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(categoryJsonLd).replace(/</g, "\\u003c") }}
        />
      )}
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
        />
      )}
      <Page />
    </>
  );
}

