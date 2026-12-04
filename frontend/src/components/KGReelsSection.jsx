"use client";
import React from "react";
import Link from "next/link";
import { Play, ExternalLink, MessageSquare } from "lucide-react";
import { KG_REELS } from "@/data/kgReels";

export default function KGReelsSection() {
  if (!KG_REELS || KG_REELS.length === 0) return null;

  return (
    <section data-testid="kg-reels-section" className="kg-section bg-zinc-950/60 border-y border-zinc-900 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs tracking-[0.25em] uppercase text-lime-400 font-bold">
              KRISHIGEARS 360° PRODUCT WALKAROUNDS
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
              KG Reels — Verified Hindi Spec Demos ({KG_REELS.length})
            </h2>
          </div>
          <a
            href="https://farmingtools.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-lime-400 border border-lime-500/30 bg-lime-500/10 hover:bg-lime-500/20 px-4 py-2 rounded-full transition"
          >
            Retail Store: FarmingTools.in <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory">
          {KG_REELS.map((reel) => (
            <article
              key={reel.stem}
              className="flex-none w-[260px] sm:w-[280px] snap-start bg-zinc-900/80 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[9/16] bg-black">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={reel.thumb_url || undefined}
                  src={reel.cdn_url}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-lime-400">
                    {reel.model}
                  </div>
                  <h3 className="text-sm font-bold text-white mt-0.5 line-clamp-2">
                    {reel.subtitle}
                  </h3>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={`/contact?product=${encodeURIComponent(reel.model)}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-lime-500 hover:bg-lime-400 text-black font-bold text-xs py-2 px-2.5 rounded-lg transition"
                  >
                    <MessageSquare className="h-3.5 w-3.5" /> Bulk Quote
                  </Link>
                  <a
                    href={`https://farmingtools.in/products/${reel.shopify_handle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1 border border-zinc-700 hover:border-lime-500/60 text-zinc-200 font-bold text-xs py-2 px-2.5 rounded-lg transition"
                  >
                    <Play className="h-3 w-3" /> Retail
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
