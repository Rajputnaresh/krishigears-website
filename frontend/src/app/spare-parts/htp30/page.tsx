import type { Metadata } from "next";
import EngineCodeLanding from "@/components/EngineCodeLanding";
import { ENGINE_CODE_MAP } from "@/data/engineCodePages";
import { clampTitle, clampDescription } from "@/lib/seo-metadata";

const spec = ENGINE_CODE_MAP["htp30"];
const title = clampTitle(spec.title, 45);
const description = clampDescription(spec.metaDescription, 155);
const canonical = `https://krishigears.com/spare-parts/${spec.slug}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: {
    title: `${title} | KrishiGears`,
    description,
    url: canonical,
    siteName: "KrishiGears",
    images: [{ url: "/images/products/weeder.webp", width: 800, height: 600, alt: spec.h1 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | KrishiGears`,
    description,
    images: ["/images/products/weeder.webp"],
  },
};

export default function EngineHTP30Page() {
  return <EngineCodeLanding slug="htp30" />;
}
