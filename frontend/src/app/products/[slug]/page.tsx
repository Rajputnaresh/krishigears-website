import { productSpecifications, getProductGSTRate } from "@/lib/product-specifications.mjs";
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PRODUCTS, CATEGORIES } from '@/data/catalog';
import Page from "@/pages_temp/ProductDetail.jsx";
import { clampTitle, clampDescription } from "@/lib/seo-metadata";

export const dynamicParams = true;
export const revalidate = 86400;

export async function generateStaticParams() {
  // Slugs verified against PRODUCTS in src/data/catalog.js (GAP-041). Unknown slugs are dropped below.
  const flagship = ['kg-7500', 'kg-186-backrotary', 'kg-186br', 'kg-eea700-earthing-auger', 'kg-tr15d-trencher', 'kg-gx35lt'];
  return flagship
    .filter((slug) => PRODUCTS.some((p) => p.slug === slug))
    .map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  const primaryImage = product.images?.[0]
    ? product.images[0].startsWith('http')
      ? product.images[0]
      : `https://krishigears.com${product.images[0]}`
    : 'https://krishigears.com/images/products/weeder.webp';

  const gstRate = getProductGSTRate(product);
  const compactBase = (p: typeof product) => {
    const clean = p.name.replace(/^KrishiGears\s+/i, '').replace(/\bModel\s*-\s*/gi, '').replace(/\bModel\s+/gi, '');
    return clampTitle(clean.length <= 34 ? `${clean} Wholesale` : clean, 44);
  };
  let title = compactBase(product);
  const colliding = PRODUCTS.filter((other) => compactBase(other) === title);
  if (colliding.length > 1) {
    const modelStr = String(product.model || '').trim();
    const specParens = product.name.match(/\([^)]+\)/)?.[0]?.replace(/[()]/g, '') || '';
    const slugCode = product.slug.split('-').slice(-1)[0].toUpperCase();
    const withoutSlugTag = modelStr && !title.includes(modelStr)
      ? clampTitle(`${title.slice(0, Math.max(12, 44 - modelStr.length - 1))} ${modelStr}`, 45)
      : specParens && !title.includes(specParens)
      ? clampTitle(`${title.slice(0, Math.max(12, 44 - specParens.length - 1))} ${specParens}`, 45)
      : title;
    const stillColliding = colliding.filter((other) => {
      const m2 = String(other.model || '').trim();
      const s2 = other.name.match(/\([^)]+\)/)?.[0]?.replace(/[()]/g, '') || '';
      const t2 = compactBase(other);
      const o2 = m2 && !t2.includes(m2)
        ? clampTitle(`${t2.slice(0, Math.max(12, 44 - m2.length - 1))} ${m2}`, 45)
        : s2 && !t2.includes(s2)
        ? clampTitle(`${t2.slice(0, Math.max(12, 44 - s2.length - 1))} ${s2}`, 45)
        : t2;
      return o2 === withoutSlugTag;
    });
    title = stillColliding.length > 1
      ? clampTitle(`${withoutSlugTag.slice(0, 44 - slugCode.length - 3)} [${slugCode}]`, 45)
      : withoutSlugTag;
  }
  const hasDescCollision = colliding.length > 1 && colliding.some((other) => other.slug !== product.slug && String(other.model || '') === String(product.model || ''));
  const modelLabel = hasDescCollision ? `${product.model || product.slug} (${product.slug.toUpperCase()})` : (product.model || product.slug);
  const description = clampDescription(`${product.name} (${modelLabel}). ${gstRate}% GST wholesale quote, specs & tracked PAN-India dispatch.`, 155);

  return {
    title,
    description,
    alternates: {
      canonical: `https://krishigears.com/products/${product.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://krishigears.com/products/${product.slug}`,
      siteName: 'KrishiGears',
      images: [
        {
          url: primaryImage,
          width: 1200,
          height: 630,
          alt: product.name,
        },
      ],
      locale: 'en_IN',
      type: 'website',
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const rawPrice = Number((product as any).price);
  const hasValidPrice = Number.isFinite(rawPrice) && rawPrice > 0;
  const productJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "@id": `https://krishigears.com/products/${product.slug}#product`,
    "url": `https://krishigears.com/products/${product.slug}`,
    "additionalProperty": productSpecifications(product),
    "image": product.images?.[0] ? (product.images[0].startsWith("http") ? product.images[0] : `https://krishigears.com${product.images[0]}`) : "https://krishigears.com/images/products/weeder.webp",
    "description": `${product.name} catalogue specifications. Model: ${product.model || product.slug}. Commercial farm machinery and genuine spare parts supplied with official GST invoicing across India.`,
    "sku": product.model || product.slug,
    "mpn": product.model || product.slug,
    "brand": {
      "@type": "Brand",
      "name": product.brand || "KrishiGears"
    },
    "category": product.category || "Agricultural Machinery",
  };

  if (hasValidPrice) {
    productJsonLd.offers = {
      "@type": "Offer",
      "url": `https://krishigears.com/products/${product.slug}`,
      "priceCurrency": "INR",
      "price": rawPrice,
      "priceValidUntil": "2027-12-31",
      "validFrom": "2026-01-01",
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition",
      "seller": {
        "@type": "Organization",
        "name": "KrishiGears",
        "url": "https://krishigears.com"
      },
      "shippingDetails": {
        "@type": "OfferShippingDetails",
        "shippingRate": {
          "@type": "MonetaryAmount",
          "value": "0",
          "currency": "INR"
        },
        "shippingDestination": {
          "@type": "DefinedRegion",
          "addressCountry": "IN"
        },
        "deliveryTime": {
          "@type": "ShippingDeliveryTime",
          "handlingTime": {
            "@type": "QuantitativeValue",
            "minValue": 1,
            "maxValue": 3,
            "unitCode": "DAY"
          },
          "transitTime": {
            "@type": "QuantitativeValue",
            "minValue": 3,
            "maxValue": 7,
            "unitCode": "DAY"
          }
        }
      },
      "hasMerchantReturnPolicy": {
        "@type": "MerchantReturnPolicy",
        "applicableCountry": "IN",
        "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
        "merchantReturnDays": 7,
        "returnMethod": "https://schema.org/ReturnByMail",
        "returnFees": "https://schema.org/FreeReturn"
      }
    };
  }

  const matchedCat = CATEGORIES.find((c) => c.slug === product.category);
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://krishigears.com" },
      { "@type": "ListItem", "position": 2, "name": "Products", "item": "https://krishigears.com/products" },
      ...(matchedCat ? [{ "@type": "ListItem", "position": 3, "name": matchedCat.name, "item": `https://krishigears.com/products/category/${matchedCat.slug}` }] : []),
      { "@type": "ListItem", "position": matchedCat ? 4 : 3, "name": product.name, "item": `https://krishigears.com/products/${product.slug}` },
    ],
  };

  const HERO_REEL_MAP: Record<string, { src: string; poster: string; title: string; duration: string }> = {
    "kg-186-backrotary": {
      src: "/videos/kg-186br-back-rotary-hindi-eleven.mp4",
      poster: "/videos/kg-186br-back-rotary-hindi-eleven-poster.jpg",
      title: "KrishiGears KG-186-BR 10 HP Diesel Back Rotary Weeder (Hindi)",
      duration: "PT32S",
    },
    "x1-186br-backrotary": {
      src: "/videos/kg-186br-back-rotary-hindi-eleven.mp4",
      poster: "/videos/kg-186br-back-rotary-hindi-eleven-poster.jpg",
      title: "10 HP Diesel Back Rotary Weeder Overview (Hindi)",
      duration: "PT32S",
    },
    "kg-eea700-earthing-auger": {
      src: "/videos/kg-eea700-earthing-auger-hindi-eleven.mp4",
      poster: "/videos/kg-eea700-earthing-auger-hindi-eleven-poster.jpg",
      title: "KrishiGears KG-EEA700 Deep Earthing Auger Rig (Hindi)",
      duration: "PT33S",
    },
    "kg-fd16-dehydrator": {
      src: "/videos/kg-fd16-food-dehydrator-hindi-eleven.mp4",
      poster: "/videos/kg-fd16-food-dehydrator-hindi-eleven-poster.jpg",
      title: "KrishiGears Stainless Steel Food Dehydrator Range (Hindi)",
      duration: "PT35S",
    },
    "kg-fd16-std-dehydrator": {
      src: "/videos/kg-fd16-food-dehydrator-hindi-eleven.mp4",
      poster: "/videos/kg-fd16-food-dehydrator-hindi-eleven-poster.jpg",
      title: "KrishiGears Stainless Steel Food Dehydrator Range (Hindi)",
      duration: "PT35S",
    },
    "vardhman-2fd": {
      src: "/videos/vardhman-power-reaper-hindi-eleven.mp4",
      poster: "/videos/vardhman-power-reaper-hindi-eleven-poster.jpg",
      title: "Self-Propelled Multi-Crop Power Reaper Overview (Hindi)",
      duration: "PT30S",
    },
    "vardhman-2fp": {
      src: "/videos/vardhman-power-reaper-hindi-eleven.mp4",
      poster: "/videos/vardhman-power-reaper-hindi-eleven-poster.jpg",
      title: "Self-Propelled Multi-Crop Power Reaper Overview (Hindi)",
      duration: "PT30S",
    },
    "vardhman-2fpc": {
      src: "/videos/vardhman-power-reaper-hindi-eleven.mp4",
      poster: "/videos/vardhman-power-reaper-hindi-eleven-poster.jpg",
      title: "Self-Propelled Multi-Crop Power Reaper Overview (Hindi)",
      duration: "PT30S",
    },
    "vardhman-3fd": {
      src: "/videos/vardhman-power-reaper-hindi-eleven.mp4",
      poster: "/videos/vardhman-power-reaper-hindi-eleven-poster.jpg",
      title: "Self-Propelled Multi-Crop Power Reaper Overview (Hindi)",
      duration: "PT30S",
    },
  };
  const heroReel = HERO_REEL_MAP[slug] || null;

  const rawVideo = String((product as any).video || "");
  const isMp4 = /\.mp4(\?|$)/i.test(rawVideo);
  const ytMatch = rawVideo.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
  const ytId = ytMatch ? ytMatch[1] : null;
  const videoJsonLd = heroReel
    ? {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        "name": heroReel.title,
        "description": `${product.name} Hindi product overview reel by KrishiGears.`,
        "thumbnailUrl": [`https://krishigears.com${heroReel.poster}`],
        "uploadDate": "2026-12-30T00:00:00+05:30",
        "duration": heroReel.duration,
        "contentUrl": `https://krishigears.com${heroReel.src}`,
        "publisher": { "@id": "https://krishigears.com/#organization" },
      }
    : ytId
    ? {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        "name": `${product.name} Field Operation Demo`,
        "description": `${product.name} (${product.model || product.slug}) machinery operation and demonstration video by KrishiGears.`,
        "thumbnailUrl": [`https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`],
        "uploadDate": "2026-11-22T00:00:00+05:30",
        "contentUrl": `https://www.youtube.com/watch?v=${ytId}`,
        "embedUrl": `https://www.youtube.com/embed/${ytId}`,
        "publisher": { "@id": "https://krishigears.com/#organization" },
      }
    : isMp4
    ? {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        "name": `${product.name} — 360° Specification Walkaround`,
        "description": `${product.name} (${product.model || product.slug}) 360-degree studio specification walkaround in Hindi by KrishiGears.`,
        "thumbnailUrl": [product.images?.[0]?.startsWith("http") ? product.images[0] : `https://krishigears.com${product.images?.[0] || "/images/logo.png"}`],
        "uploadDate": "2026-12-04T00:00:00+05:30",
        "contentUrl": rawVideo,
        "publisher": { "@id": "https://krishigears.com/#organization" },
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
      />
      {videoJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd).replace(/</g, "\\u003c") }}
        />
      )}
      <Page key={slug} />
      {heroReel && (
        <section className="mx-auto max-w-5xl px-4 py-8">
          <div className="flex flex-col items-center gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 md:flex-row">
            <div className="w-full max-w-[260px] shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-sm">
              <video
                controls
                preload="none"
                playsInline
                poster={heroReel.poster}
                src={heroReel.src}
                className="aspect-[9/16] w-full object-cover"
              />
            </div>
            <div className="space-y-2 text-left">
              <span className="inline-block rounded-full border border-green-200 bg-green-50 px-3 py-0.5 text-xs font-semibold text-green-800">
                Hindi Quick Overview
              </span>
              <h2 className="text-xl font-bold text-slate-900">{heroReel.title}</h2>
              <p className="text-sm text-slate-600">
                Watch a crisp vertical walkthrough covering field use cases, GST billing, 1-Year Standard Service Warranty (branded machines), and pan-India dispatch support.
              </p>
              <a
                href={`https://wa.me/916006078815?text=${encodeURIComponent(`Hi KrishiGears, please share the official quote & spec sheet for ${product.name}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-xl bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
              >
                Ask for Quote on WhatsApp
              </a>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
