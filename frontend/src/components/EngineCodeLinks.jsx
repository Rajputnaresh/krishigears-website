import Link from "next/link";
import { ENGINE_CODE_PAGES } from "@/data/engineCodePages";

export default function EngineCodeLinks({ activeSlug = "" }) {
  return (
    <nav
      aria-label="Browse generic engine-code spare parts hubs"
      className="flex flex-wrap items-center gap-2"
    >
      {ENGINE_CODE_PAGES.map((item) => {
        const isActive = item.slug === activeSlug;
        return (
          <Link
            key={item.slug}
            href={`/spare-parts/${item.slug}`}
            aria-current={isActive ? "page" : undefined}
            className={
              isActive
                ? "min-h-[44px] inline-flex items-center rounded-xl border border-emerald-700 bg-emerald-700 px-3.5 text-xs font-extrabold !text-white whitespace-nowrap"
                : "min-h-[44px] inline-flex items-center rounded-xl border border-zinc-700 bg-zinc-900 px-3.5 text-xs font-bold text-zinc-200 hover:border-lime-500 hover:text-lime-400 transition whitespace-nowrap"
            }
          >
            {item.shortLabel}
          </Link>
        );
      })}
      <Link
        href="/spare-parts/168f-170f-gx35-fitment-guide"
        className="min-h-[44px] inline-flex items-center rounded-xl border border-zinc-700 px-3.5 text-xs font-bold text-zinc-300 hover:border-lime-500 hover:text-lime-400 transition whitespace-nowrap"
      >
        Fitment Guide
      </Link>
    </nav>
  );
}
