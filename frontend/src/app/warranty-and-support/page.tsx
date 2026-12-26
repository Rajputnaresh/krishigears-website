import { Metadata } from 'next';
import Page from "@/pages_temp/Warranty.jsx";
import { WARRANTY_FAQS } from "@/lib/product-specifications.mjs";

export const metadata: Metadata = {
  title: "Warranty, Returns, Cancellation & Transit Policy | KrishiGears",
  description: "KrishiGears India 1-year farm machinery service warranty, non-refundable token cancellation terms, 48-hour transit damage part replacement, and claim steps.",
  alternates: {
    canonical: "https://krishigears.com/warranty-and-support",
  },
  openGraph: {
    title: "Warranty, Returns, Cancellation & Transit Policy | KrishiGears",
    description: "1-year service warranty (free remote video diagnosis & repair labour; OEM-approved core defect parts back-to-back), non-refundable token on change of mind, and 48-hour transit damage video claims.",
    url: "https://krishigears.com/warranty-and-support",
    siteName: "KrishiGears",
    images: [{ url: "/images/products/weeder.webp", width: 800, height: 600, alt: "KrishiGears Warranty, Cancellation & Transit Policy" }],
  },
};

const warrantyBreadcrumbsJsonLd = {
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
      "name": "Warranty & Support",
      "item": "https://krishigears.com/warranty-and-support"
    }
  ]
};

const warrantyFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": (WARRANTY_FAQS as Array<{ question: string; answer: string }>).map((faq) => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
};

export default function RoutePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(warrantyBreadcrumbsJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(warrantyFaqJsonLd) }}
      />
      <Page />
    </>
  );
}
