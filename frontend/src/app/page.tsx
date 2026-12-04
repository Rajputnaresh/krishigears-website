"use client";

import CompetitorComparison from "@/components/CompetitorComparison";
import FarmerUtilityEngine from "@/components/FarmerUtilityEngine";
import KGReelsSection from "@/components/KGReelsSection";


import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck, Truck, BadgeCheck, Wrench, Shield, Zap, Headphones,
  Handshake, ArrowRight, MapPin, Star, Quote, Play, ChevronRight, Search, X, FileText,
  Store, Tractor, Building2, CheckCircle2
} from "lucide-react";
import { CATEGORIES, COMPANY, HERO_BG, INDIA_MAP, ABSTRACT_TERRAIN, FARMER_FIELD, TESTIMONIALS, TRUST_BADGES, FARMINGTOOLS_URL, PRODUCTS } from "@/data/catalog";
import locationsData from "@/data/locations.json";
import ProductCard from "@/components/ProductCard";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import EnquiryDialog from "@/components/EnquiryDialog";
import WhatsAppLeadModal from "@/components/WhatsAppLeadModal";
import { useEffect, useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { apiClient, formatApiError } from "@/lib/api";
import { trackWhatsAppClick } from "@/lib/analytics";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";

const ICONS: Record<string, any> = { 
  "shield-check": ShieldCheck, 
  truck: Truck, 
  "badge-check": BadgeCheck, 
  wrench: Wrench, 
  shield: Shield, 
  zap: Zap, 
  headphones: Headphones, 
  handshake: Handshake 
};

export default function Home() {
  const { t } = useTranslation();
  const featured = CATEGORIES.filter((c) => c.featured);
  const [featuredProducts, setFeaturedProducts] = useState<any[]>(PRODUCTS.slice(0, 6));

  useEffect(() => {
    Promise.all([
      apiClient.get("/products?featured=true"),
      apiClient.get("/products"),
    ])
      .then(([feat, all]) => {
        const featList = Array.isArray(feat.data) ? feat.data : [];
        const allList = Array.isArray(all.data) ? all.data : [];
        if (featList.length > 0 || allList.length > 0) {
          const ids = new Set(featList.map((p: any) => p.slug));
          const fillers = allList.filter((p: any) => !ids.has(p.slug));
          setFeaturedProducts([...featList, ...fillers].slice(0, 6));
        }
      })
      .catch(() => {
        setFeaturedProducts(PRODUCTS.slice(0, 6));
      });
  }, []);

  const [videos, setVideos] = useState<any[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);

  useEffect(() => {
    apiClient.get("/videos").then((r) => setVideos(Array.isArray(r.data) ? r.data : [])).catch(() => setVideos([]));
    apiClient.get("/reviews").then((r) => setReviews(Array.isArray(r.data) ? r.data : [])).catch(() => setReviews([]));
  }, []);

  return (
    <div className="bg-background text-foreground pb-24 md:pb-12">
      {/* ========== HERO ========== */}
      <section data-testid="hero-section" className="relative min-h-[88vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={HERO_BG}
            alt="KrishiGears Farm Machinery"
            fetchPriority="high"
            decoding="async"
            width={1280}
            height={896}
            className="w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black"></div>
          <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30"></div>
        </div>

        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 py-10 sm:py-16 lg:py-24 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-8 animate-fade-up">
            <div className="inline-flex items-center gap-2 border border-lime-500/40 bg-lime-500/10 px-2.5 py-1 sm:px-3 sm:py-1.5 text-sm sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] uppercase text-lime-400 font-bold rounded-sm">
              <span className="h-1.5 w-1.5 bg-lime-500 rounded-full animate-pulse"></span> {t('hero.badge', 'Premium Agricultural Machinery · GST Registered')}
            </div>
            <h1 className="kg-h1 mt-4 sm:mt-6 text-balance text-zinc-50">
              <span className="block text-lime-400 text-lg sm:text-2xl font-bold tracking-tight mb-2">
                B2B Farm Machinery &amp; Genuine Spares Wholesale India
              </span>
              {t('hero.titleLine1', 'For the')}{' '}
              <span className="text-lime-400">{t('hero.farmers', 'Farmers,')}</span><br/>
              {t('hero.titleLine2', 'With the')}{' '}
              <span className="text-lime-400">{t('hero.farmer', 'Farmer,')}</span><br/>
              {t('hero.titleLine3', 'To the')}{' '}
              <span className="text-lime-400">{t('hero.farmer2', 'Farmer.')}</span>
              <span className="block text-zinc-200 mt-1 sm:mt-2 text-xl sm:text-3xl lg:text-4xl tracking-[0.2em] sm:tracking-[0.25em]">{t('hero.hamesha', 'HAMESHA.')}</span>
            </h1>
            <h2 className="sr-only">B2B Agricultural Machinery Supply, Dealer Network & OEM Distribution in India</h2>
            <p className="mt-4 sm:mt-6 text-zinc-100 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed font-normal">
              {t('hero.subtitle', 'सीधे फैक्ट्री से कृषि मशीनरी और स्पेयर पार्ट्स सप्लाई। Direct factory dispatch for dealers, FPOs, contractors, and machinery showrooms across India.')}
            </p>
            {/* Prioritized CTA Hierarchy: 1 Primary High-Contrast Action + 1 Secondary Action */}
            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <WhatsAppLeadModal
                source="homepage_hero_primary"
                defaultProduct="Agricultural Machinery Wholesale Quote"
                trigger={
                  <button
                    type="button"
                    data-testid="hero-primary-whatsapp-btn"
                    className="group inline-flex items-center justify-center gap-3 bg-lime-500 hover:bg-lime-400 text-black font-extrabold px-8 py-4 min-h-[52px] rounded-md transition shadow-xl active:scale-95 text-base border-2 border-lime-400 cursor-pointer"
                  >
                    <WhatsAppIcon className="h-5 w-5 text-black fill-black" />
                    <span>{t('hero.whatsappCta', 'WhatsApp Wholesale Quote')}</span>
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition" />
                  </button>
                }
              />
              <Link
                href="/become-a-dealer"
                data-testid="hero-dealer-btn"
                className="inline-flex items-center justify-center gap-2 text-zinc-100 hover:text-lime-400 text-sm font-semibold transition border border-zinc-700 bg-zinc-900/90 hover:border-lime-500/60 px-6 py-4 min-h-[52px] rounded-md shadow-md"
              >
                {t('hero.dealerCta', 'Become a Dealer')}
              </Link>
            </div>

            {/* Clear retail handoff note */}
            <div className="mt-5 sm:mt-6 inline-flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm text-zinc-300 bg-zinc-950/90 border border-emerald-500/30 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl shadow-lg">
              <span className="text-zinc-300 font-medium">{t('hero.retailPrompt', '1 मशीन व्यक्तिगत किसान के लिए? (Retail for 1 Machine):')}</span>
              <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[11px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Official GST Invoice • Model-Verified Specs • Order Per Sale
              </span>
              <a
                href={FARMINGTOOLS_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="hero-buy-online"
                className="text-emerald-400 hover:text-emerald-300 font-bold inline-flex items-center gap-1 underline underline-offset-4 min-h-[44px] py-2 px-1"
              >
                {t('hero.retailLink', 'FarmingTools.in पर खरीदें')} <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Quick stats - High contrast sunlight ready */}
            <div className="mt-8 sm:mt-12 md:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl">
              {[
                { v: "15%–25%", l: "Machine Margin", sub: "Up to 35% on Spares · MOQ 2" },
                { v: "PAN India", l: "Tracked Dispatch", sub: "Procured Per Confirmed Order" },
                { v: "2 Units", l: "Zero Dead-Stock MOQ", sub: "On-Demand Factory Order" },
                { v: "GST 5%/18%", l: "ITC & DBT Ready", sub: "HSN & Serial Plate Docs" },
              ].map((s) => (
                <div key={s.l} className="rounded border border-zinc-800 bg-zinc-950/60 px-2.5 py-2 sm:px-3.5 sm:py-2.5">
                  <div className="font-display font-black text-xl sm:text-2xl text-zinc-50">{s.v}</div>
                  <div className="text-xs uppercase tracking-wider text-lime-400 font-bold mt-0.5">{s.l}</div>
                  <div className="text-[11px] text-zinc-400 font-normal">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom marquee */}
        <div className="hidden sm:block absolute bottom-0 left-0 right-0 border-t border-zinc-800 bg-black/80 backdrop-blur-md py-3 overflow-hidden">
          <div className="flex gap-12 whitespace-nowrap animate-marquee hover:[animation-play-state:paused]">
            {TRUST_BADGES.map((b, i) => {
              const Icon = ICONS[b.icon] || ShieldCheck;
              return (
                <div key={`marquee-${i}-${b.icon}`} className="flex items-center gap-2 text-zinc-200 text-sm">
                  <Icon className="h-4 w-4 text-lime-500"/> <span className="tracking-wider uppercase text-sm font-semibold">{b.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CompetitorComparison />

      {/* ========== ECOSYSTEM COMMERCIAL PROGRAMS (Dealers, CHCs, FPOs) ========== */}
      <section data-testid="ecosystem-solutions" className="kg-section bg-gradient-to-b from-zinc-950 via-zinc-900/60 to-zinc-950 border-y border-zinc-800">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="kg-eyebrow">Targeted Commercial Programs</div>
            <h2 className="kg-h2 mt-3 text-zinc-100">
              Engineered for <span className="text-lime-500">Agri-Business Profitability.</span>
            </h2>
            <p className="text-zinc-400 mt-4 text-sm sm:text-base leading-relaxed">
              Whether you run a regional machinery showroom, operate a Custom Hiring Center, or manage an FPO, KrishiGears eliminates working capital lock-in and field downtime.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* 1. Machinery Showrooms & Agri Dealers */}
            <div className="border border-zinc-800 hover:border-lime-500/50 bg-zinc-900/60 p-7 rounded-xl flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-lime-500/5">
              <div>
                <div className="w-12 h-12 rounded-lg bg-lime-500/10 border border-lime-500/30 flex items-center justify-center text-lime-400 mb-5">
                  <Store className="h-6 w-6" />
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-lime-400">For Machinery Dealers</div>
                <h3 className="text-xl font-bold text-white mt-1">15%–25% Direct Machine Margins (Up to 35% on Spares) with Zero Dead-Stock</h3>
                <p className="text-zinc-400 text-sm mt-3 leading-relaxed">
                  Break free from 8% legacy distributor quotas. Order in micro-batches from just 2 units on demand and protect your working capital.
                </p>
                <ul className="mt-5 space-y-2.5 text-xs text-zinc-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-lime-400 shrink-0 mt-0.5" />
                    <span><strong>Protected territory:</strong> Exclusive dealer reservation per block/tehsil.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-lime-400 shrink-0 mt-0.5" />
                    <span><strong>Spares Support:</strong> Model-matched components procured per verified order.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-lime-400 shrink-0 mt-0.5" />
                    <span><strong>In-Crate Parts:</strong> Free starter consumables kit included with every machine.</span>
                  </li>
                </ul>
              </div>
              <div className="mt-7 pt-5 border-t border-zinc-800">
                <Link
                  href="/become-a-dealer"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] py-2.5 px-4 bg-lime-500 hover:bg-lime-400 text-black font-bold text-xs uppercase tracking-wider rounded-md transition"
                >
                  Apply For Dealership <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* 2. Custom Hiring Centers (CHCs) */}
            <div className="border border-zinc-800 hover:border-lime-500/50 bg-zinc-900/60 p-7 rounded-xl flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-lime-500/5">
              <div>
                <div className="w-12 h-12 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-5">
                  <Tractor className="h-6 w-6" />
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-emerald-400">For Custom Hiring Centers</div>
                <h3 className="text-xl font-bold text-white mt-1">Heavy-Duty Commercial Fleet Reliability</h3>
                <p className="text-zinc-400 text-sm mt-3 leading-relaxed">
                  Commercial operators require equipment that works 12+ hours daily during peak sowing. Built with Italian-spec gears and high-torque diesel engines.
                </p>
                <ul className="mt-5 space-y-2.5 text-xs text-zinc-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>10 HP Dual-PTO:</strong> Simultaneous tilling and multi-implement power.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Zero-Downtime Guarantee:</strong> Spares air-couriered within 24h during peak season.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Fleet Pricing:</strong> Tiered discounts for 3+ unit commercial setups.</span>
                  </li>
                </ul>
              </div>
              <div className="mt-7 pt-5 border-t border-zinc-800">
                <WhatsAppLeadModal
                  source="chc_fleet_quote"
                  defaultProduct="10 HP Commercial Tiller CHC Fleet"
                  trigger={
                    <button
                      type="button"
                      className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] py-2.5 px-4 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-bold text-xs uppercase tracking-wider rounded-md border border-zinc-700 hover:border-emerald-500/40 transition cursor-pointer"
                    >
                      <WhatsAppIcon className="h-4 w-4 fill-current" />
                      Request CHC Fleet Quote
                    </button>
                  }
                />
              </div>
            </div>

            {/* 3. FPOs & Agricultural Cooperatives */}
            <div className="border border-zinc-800 hover:border-lime-500/50 bg-zinc-900/60 p-7 rounded-xl flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-lime-500/5">
              <div>
                <div className="w-12 h-12 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-5">
                  <Building2 className="h-6 w-6" />
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-amber-400">For FPOs & Cooperatives</div>
                <h3 className="text-xl font-bold text-white mt-1">100% DBT & SMAM Subsidy Ready Procurement</h3>
                <p className="text-zinc-400 text-sm mt-3 leading-relaxed">
                  Streamlined documentation for Farmer Producer Organizations. Direct factory billing with full GST credit and tested machinery specifications.
                </p>
                <ul className="mt-5 space-y-2.5 text-xs text-zinc-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong>Direct Factory Invoicing:</strong> Clean GST invoices with test certs for DBT subsidy.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong>Farmer Training Modules:</strong> Video tutorials and field operation manuals provided.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong>Equipment &amp; Attachment Enquiries:</strong> Confirm the model, compatibility and availability of required attachments in your quotation.</span>
                  </li>
                </ul>
              </div>
              <div className="mt-7 pt-5 border-t border-zinc-800">
                <WhatsAppLeadModal
                  source="fpo_subsidy_invoicing"
                  defaultProduct="FPO / SMAM Subsidy Approved Machinery"
                  trigger={
                    <button
                      type="button"
                      className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] py-2.5 px-4 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-bold text-xs uppercase tracking-wider rounded-md border border-zinc-700 hover:border-amber-500/40 transition cursor-pointer"
                    >
                      <WhatsAppIcon className="h-4 w-4 fill-current" />
                      FPO Subsidy Invoicing
                    </button>
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <FarmerUtilityEngine />

      {/* ========== CATEGORY GRID (Bento) ========== */}
      <section data-testid="categories-section" className="kg-section">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <div className="kg-eyebrow">{t('categories.eyebrow', 'Our Range')}</div>
              <h2 className="kg-h2 mt-3 text-zinc-100">
                {t('categories.title', 'Built for every')} <span className="text-lime-500">{t('categories.titleHighlight', 'Indian farm.')}</span>
              </h2>
            </div>
            <Link href="/products" data-testid="all-products-link" className="text-sm text-lime-400 hover:text-lime-300 inline-flex items-center gap-1 font-bold min-h-[44px] py-2 px-2.5 rounded-md">
              {t('categories.viewAll', 'View all products')} <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Bento grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4">
            {/* Featured large cards */}
            {featured.map((c, idx) => {
              const Icon = c.icon;
              const big = idx === 0;
              return (
                <motion.div
                  key={c.slug}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ type: "spring", stiffness: 400, damping: 28 }}
                  className={big ? "md:col-span-7 md:row-span-2 flex" : "md:col-span-5 flex"}
                >
                  <Link
                    href={`/products/category/${c.slug}`}
                    data-testid={`cat-card-${c.slug}`}
                    className={`relative w-full group overflow-hidden border border-zinc-700/80 bg-surface hover:border-lime-500/60 transition-colors duration-300 rounded-xl shadow-lg hover:shadow-2xl flex flex-col justify-between ${big ? "min-h-[360px] sm:min-h-[480px]" : "min-h-[200px] sm:min-h-[230px]"}`}
                  >
                    <Image
                      src={c.image}
                      alt={c.name}
                      width={big ? 800 : 600}
                      height={big ? 500 : 300}
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:opacity-55 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black via-black/80 to-transparent"></div>
                    <div className="relative h-full p-5 sm:p-7 flex flex-col justify-between">
                      <div className="h-10 w-10 sm:h-12 sm:w-12 grid place-items-center bg-lime-500/10 border border-lime-500/40 text-lime-500 rounded-lg">
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                      </div>
                      <div>
                        <div className="text-sm sm:text-sm tracking-[0.2em] sm:tracking-[0.25em] uppercase text-lime-400 font-bold">Category</div>
                        <h3 className="font-display font-black text-xl sm:text-2xl md:text-3xl mt-1.5 sm:mt-2 text-zinc-50">{c.name}</h3>
                        <p className="text-zinc-200 text-sm sm:text-sm mt-1.5 sm:mt-2 max-w-md leading-relaxed">{c.short}</p>
                        <div className="mt-3.5 sm:mt-5 inline-flex items-center gap-2.5 sm:gap-2 text-sm sm:text-sm font-bold text-zinc-100 group-hover:text-lime-400 transition">
                          {t('categories.browseRange', 'Browse Range')} <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}

            {/* Rest as compact tiles */}
            {CATEGORIES.filter((c) => !c.featured).map((c) => {
              const Icon = c.icon;
              return (
                <motion.div
                  key={c.slug}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 28 }}
                  className="md:col-span-3 flex"
                >
                  <Link
                    href={`/products/category/${c.slug}`}
                    data-testid={`cat-tile-${c.slug}`}
                    className="w-full p-4 sm:p-5 border border-zinc-700/80 bg-surface-dark hover:bg-surface hover:border-lime-500/40 transition-colors rounded-xl flex flex-col justify-between shadow-md"
                  >
                    <Icon className="h-5 w-5 text-lime-500 mb-2 sm:mb-3" />
                    <div className="font-display font-bold text-sm sm:text-base leading-tight text-zinc-100">{c.name}</div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========== TRUST SIGNALS BAR ========== */}
      <section className="bg-surface border-y border-zinc-800 py-6 sm:py-8">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
          <div className="flex flex-col items-center text-center gap-2 sm:gap-3 p-2">
            <ShieldCheck className="h-6 w-6 sm:h-8 sm:w-8 text-lime-500" />
            <div>
              <div className="font-bold text-sm sm:text-sm text-zinc-100">Model-Verified</div>
              <div className="text-sm sm:text-sm text-zinc-300 uppercase tracking-wider font-semibold">{t('trust.tested', 'Quality Assured')}</div>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-2 sm:gap-3 p-2">
            <Truck className="h-6 w-6 sm:h-8 sm:w-8 text-lime-500" />
            <div>
              <div className="font-bold text-sm sm:text-sm text-zinc-100">PAN India Delivery</div>
              <div className="text-sm sm:text-sm text-zinc-300 uppercase tracking-wider font-semibold">{t('trust.delivery', 'Fast Logistics')}</div>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-2 sm:gap-3 p-2">
            <BadgeCheck className="h-6 w-6 sm:h-8 sm:w-8 text-lime-500" />
            <div>
              <div className="font-bold text-sm sm:text-sm text-zinc-100">Genuine OEM</div>
              <div className="text-sm sm:text-sm text-zinc-300 uppercase tracking-wider font-semibold">{t('trust.spares', 'Original Spares')}</div>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-2 sm:gap-3 p-2">
            <Headphones className="h-6 w-6 sm:h-8 sm:w-8 text-lime-500" />
            <div>
              <div className="font-bold text-sm sm:text-sm text-zinc-100">24x7 Support</div>
              <div className="text-sm sm:text-sm text-zinc-300 uppercase tracking-wider font-semibold">{t('trust.support', 'Expert Help')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FEATURED PRODUCTS ========== */}
      <section data-testid="featured-products-section" className="kg-section bg-surface-darker border-y border-zinc-900">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <div className="kg-eyebrow">{t('products.eyebrow', 'Products We Supply')}</div>
              <h2 className="kg-h2 mt-3 text-zinc-100">{t('products.title', 'Featured B2B equipment.')}</h2>
              <p className="text-zinc-400 text-sm mt-2 max-w-2xl">
                Explore KrishiGears catalogue models for dealer and institutional enquiries. Confirm the supplied brand, availability, wholesale pricing and dispatch in your quotation.
              </p>
            </div>
            <Link
              href="/products"
              className="text-xs font-bold text-lime-400 hover:text-lime-300 inline-flex items-center gap-1.5 border border-zinc-800 hover:border-lime-500/40 bg-zinc-900/60 px-4 py-2.5 rounded-lg transition"
            >
              Browse Complete Catalog ({PRODUCTS.length} Models) <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5">
            {featuredProducts.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ========== COMMERCIAL CONTRACTOR & CHC FLEET SPOTLIGHT ========== */}
      <section data-testid="commercial-contractor-section" className="kg-section bg-surface-dark border-y border-zinc-800">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-400 border border-amber-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
                <Zap className="h-3.5 w-3.5 text-amber-400" /> Commercial Contracting Heavyweights &bull; 2026 Fleet
              </div>
              <h2 className="kg-h2 mt-2 text-zinc-100">
                Heavy-Duty Equipment for <span className="text-lime-500">Contractors, Solar &amp; Sugarcane</span>.
              </h2>
              <p className="text-zinc-400 text-sm mt-2 max-w-2xl">
                High-margin, high-torque machinery engineered for Custom Hiring Centers (CHCs), agricultural contractors, and solar infrastructure. Direct wholesale dispatch with full GST input tax credit.
              </p>
            </div>
            <a
              href="https://farmingtools.in/blogs/krishigears-farming-knowledge-hub/commercial-contractors-guide-trenchers-solar-earthing-augers-back-rotary-weeders-2026-fleet-blueprint"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-amber-400 hover:text-amber-300 inline-flex items-center gap-1.5 border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 px-4 py-2.5 rounded-lg transition min-h-[44px]"
            >
              Read Commercial Contractor Fleet Guide &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1: 15 HP Portable Trencher */}
            <div className="kg-card kg-contractor-card rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_32px_-8px_rgba(163,230,53,0.12)]">
              <div>
                <div className="relative h-48 bg-zinc-950/70 rounded-xl overflow-hidden mb-5 border border-zinc-800 flex items-center justify-center p-3 kg-contractor-img-box">
                  <img
                    src="https://cdn.shopify.com/s/files/1/0776/7028/5470/files/krishigears-kg-tr15d-commercial-chain-trencher_4040a923-087f-4085-9c46-e2600abc0ff6.jpg?v=1795271962"
                    alt="KrishiGears Portable Chain Trencher"
                    className="max-h-full max-w-full object-contain"
                  />
                  <span className="absolute top-3 left-3 bg-amber-400 text-zinc-950 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm">
                    15 HP &bull; 60 M/Hr
                  </span>
                </div>
                <h3 className="text-lg font-bold text-zinc-100 mb-1">KrishiGears TR15D 15 HP Chain Trencher</h3>
                <p className="text-xs text-zinc-400 mb-4">Drip sub-main pipes, electrical conduits &amp; fiber optic laying</p>
                <ul className="text-xs text-zinc-300 space-y-2.5 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-lime-400 shrink-0" />
                    <span><strong>15 HP Powertrain:</strong> 420cc heavy-duty 4-stroke commercial engine</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-lime-400 shrink-0" />
                    <span><strong>Excavation:</strong> 60 meters/hr in hardpan &bull; 600mm max depth</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-lime-400 shrink-0" />
                    <span><strong>Chain Teeth:</strong> 27 Tungsten carbide rock &amp; clay cutters</span>
                  </li>
                </ul>
              </div>
              <div className="pt-4 border-t border-zinc-800 flex flex-col gap-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] text-zinc-400 font-medium">Direct Retail / B2B Price</span>
                  <span className="text-base font-black text-lime-400 font-mono tabular-nums">₹3,50,000 <span className="text-[10px] text-zinc-400 font-normal">incl. GST</span></span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href="https://farmingtools.in/products/krishigears-kg-tr15d-commercial-chain-trencher"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 bg-lime-400 hover:bg-lime-300 text-zinc-950 text-xs font-bold rounded-lg transition min-h-[44px] inline-flex items-center justify-center text-center shadow-sm"
                  >
                    Buy Direct &rarr;
                  </a>
                  <a
                    href="https://wa.me/916006078815?text=Hi%20KrishiGears%2C%20I%20need%20a%20dealer/contractor%20quotation%20for%20the%20Portable%20Chain%20Trencher."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 border border-zinc-700 hover:border-lime-500/50 text-zinc-200 hover:text-white bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold rounded-lg transition min-h-[44px] inline-flex items-center justify-center gap-1 text-center"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 text-lime-400 shrink-0" /> Quote
                  </a>
                </div>
              </div>
            </div>

            {/* Card 2: 7 HP Deep Earthing Auger Rig (20-Ft Depth) */}
            <div className="kg-card kg-contractor-card rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_32px_-8px_rgba(163,230,53,0.12)]">
              <div>
                <div className="relative h-48 bg-zinc-950/70 rounded-xl overflow-hidden mb-5 border border-zinc-800 flex items-center justify-center p-3 kg-contractor-img-box">
                  <img
                    src="https://cdn.shopify.com/s/files/1/0776/7028/5470/files/krishigears-kg-eea700-deep-earthing-auger_bd4e258d-7a81-4fd7-9aa4-42a959d60850.jpg?v=1795271982"
                    alt="KrishiGears 7 HP Deep Earthing Auger Rig"
                    className="max-h-full max-w-full object-contain"
                  />
                  <span className="absolute top-3 left-3 bg-emerald-400 text-zinc-950 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm">
                    7 HP &bull; 20-Ft Rig
                  </span>
                </div>
                <h3 className="text-lg font-bold text-zinc-100 mb-1">KrishiGears KG-EEA700 7 HP Deep Earthing Rig</h3>
                <p className="text-xs text-zinc-400 mb-4">Solar power chemical earthing pits, substations &amp; deep vertical boring</p>
                <ul className="text-xs text-zinc-300 space-y-2.5 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-lime-400 shrink-0" />
                    <span><strong>7 HP Powertrain:</strong> 212cc 4-stroke commercial OHV petrol engine</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-lime-400 shrink-0" />
                    <span><strong>Boring Depth:</strong> 20 Feet (6m) with modular 5-ft quick-lock shafts</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-lime-400 shrink-0" />
                    <span><strong>Chassis:</strong> 6-Ft high-stability wheeled trolley structure</span>
                  </li>
                </ul>
              </div>
              <div className="pt-4 border-t border-zinc-800 flex flex-col gap-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] text-zinc-400 font-medium">Direct Retail / B2B Price</span>
                  <span className="text-base font-black text-lime-400 font-mono tabular-nums">₹48,500 <span className="text-[10px] text-zinc-400 font-normal">incl. GST</span></span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href="https://farmingtools.in/products/krishigears-kg-eea700-deep-earthing-auger"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 bg-lime-400 hover:bg-lime-300 text-zinc-950 text-xs font-bold rounded-lg transition min-h-[44px] inline-flex items-center justify-center text-center shadow-sm"
                  >
                    Buy Direct &rarr;
                  </a>
                  <a
                    href="https://wa.me/916006078815?text=Hi%20KrishiGears%2C%20I%20need%20a%20quotation%20for%20the%20KG-EEA700%207HP%20Deep%20Earthing%20Auger%20Rig."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 border border-zinc-700 hover:border-lime-500/50 text-zinc-200 hover:text-white bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold rounded-lg transition min-h-[44px] inline-flex items-center justify-center gap-1 text-center"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 text-lime-400 shrink-0" /> Quote
                  </a>
                </div>
              </div>
            </div>

            {/* Card 3: 120-180 HP Tractor-Mounted Chain Trencher */}
            <div className="kg-card kg-contractor-card rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_32px_-8px_rgba(163,230,53,0.12)]">
              <div>
                <div className="relative h-48 bg-zinc-950/70 rounded-xl overflow-hidden mb-5 border border-zinc-800 flex items-center justify-center p-3 kg-contractor-img-box">
                  <img
                    src="https://cdn.shopify.com/s/files/1/0776/7028/5470/files/krishigears-kg-tt200-tractor-chain-trencher_801ae1ef-f140-4815-b271-3b36374a83de.jpg?v=1795271972"
                    alt="KrishiGears Heavy Tractor-Mounted Chain Trencher"
                    className="max-h-full max-w-full object-contain"
                  />
                  <span className="absolute top-3 left-3 bg-amber-500 text-zinc-950 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm">
                    120-180 HP PTO &bull; 2000mm
                  </span>
                </div>
                <h3 className="text-lg font-bold text-zinc-100 mb-1">KrishiGears KG-TT200 Tractor Chain Trencher</h3>
                <p className="text-xs text-zinc-400 mb-4">Civil drainage, canals, high-voltage cabling &amp; water pipeline works</p>
                <ul className="text-xs text-zinc-300 space-y-2.5 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-lime-400 shrink-0" />
                    <span><strong>Tractor Drive:</strong> 120–180 HP PTO with Creeper Gearbox</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-lime-400 shrink-0" />
                    <span><strong>Capacity:</strong> 2,000mm max depth &bull; up to 800mm trench width</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-lime-400 shrink-0" />
                    <span><strong>Excavation:</strong> 150–300 meters/hr with dual screw spoil augers</span>
                  </li>
                </ul>
              </div>
              <div className="pt-4 border-t border-zinc-800 flex flex-col gap-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] text-zinc-400 font-medium">Direct Retail / B2B Price</span>
                  <span className="text-base font-black text-lime-400 font-mono tabular-nums">₹4,00,000 <span className="text-[10px] text-zinc-400 font-normal">incl. GST</span></span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href="https://farmingtools.in/products/krishigears-kg-tt200-tractor-chain-trencher"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 bg-lime-400 hover:bg-lime-300 text-zinc-950 text-xs font-bold rounded-lg transition min-h-[44px] inline-flex items-center justify-center text-center shadow-sm"
                  >
                    Buy Direct &rarr;
                  </a>
                  <a
                    href="https://wa.me/916006078815?text=Hi%20KrishiGears%2C%20I%20need%20a%20tender/contractor%20quotation%20for%20the%20KG-TT200%20Tractor%20Chain%20Trencher."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 border border-zinc-700 hover:border-lime-500/50 text-zinc-200 hover:text-white bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold rounded-lg transition min-h-[44px] inline-flex items-center justify-center gap-1 text-center"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 text-lime-400 shrink-0" /> Quote
                  </a>
                </div>
              </div>
            </div>

            {/* Card 4: 16-Tray Commercial Stainless Food Dehydrator */}
            <div className="kg-card kg-contractor-card rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_32px_-8px_rgba(163,230,53,0.12)]">
              <div>
                <div className="relative h-48 bg-zinc-950/70 rounded-xl overflow-hidden mb-5 border border-zinc-800 flex items-center justify-center p-3 kg-contractor-img-box">
                  <img
                    src="https://cdn.shopify.com/s/files/1/0776/7028/5470/files/krishigears-kg-fd16-commercial-tray-dehydrator_34943ccf-a967-4ec8-9cf3-960be9b3e704.jpg?v=1795271992"
                    alt="KrishiGears 16-Tray Commercial Food Dehydrator"
                    className="max-h-full max-w-full object-contain"
                  />
                  <span className="absolute top-3 left-3 bg-rose-400 text-zinc-950 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm">
                    16-Tray SUS304 &bull; 1500W
                  </span>
                </div>
                <h3 className="text-lg font-bold text-zinc-100 mb-1">KrishiGears KG-FD16 16-Tray Food Dehydrator</h3>
                <p className="text-xs text-zinc-400 mb-4">Onion/garlic flakes, spices, herbs, fruits &amp; agribusiness processing</p>
                <ul className="text-xs text-zinc-300 space-y-2.5 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-lime-400 shrink-0" />
                    <span><strong>SUS304 Stainless:</strong> 16 food-grade trays (400x380mm) with inspection glass</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-lime-400 shrink-0" />
                    <span><strong>Convection:</strong> 1500W dual horizontal fans &bull; 0 tray rotation required</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-lime-400 shrink-0" />
                    <span><strong>Control:</strong> 30°C–90°C digital PID thermostat with 24-hr timer</span>
                  </li>
                </ul>
              </div>
              <div className="pt-4 border-t border-zinc-800 flex flex-col gap-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] text-zinc-400 font-medium">12 / 24 / 48-Tray Range</span>
                  <span className="text-base font-black text-lime-400 font-mono tabular-nums">From ₹26,000 <span className="text-[10px] text-zinc-400 font-normal">incl. GST</span></span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href="https://farmingtools.in/products/krishigears-kg-fd16-commercial-food-dehydrator"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 bg-lime-400 hover:bg-lime-300 text-zinc-950 text-xs font-bold rounded-lg transition min-h-[44px] inline-flex items-center justify-center text-center shadow-sm"
                  >
                    Buy Direct &rarr;
                  </a>
                  <a
                    href="https://wa.me/916006078815?text=Hi%20KrishiGears%2C%20I%20need%20a%20commercial%20quote%20for%20the%2016-Tray%20Stainless%20Steel%20Food%20Dehydrator."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 border border-zinc-700 hover:border-lime-500/50 text-zinc-200 hover:text-white bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold rounded-lg transition min-h-[44px] inline-flex items-center justify-center gap-1 text-center"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 text-lime-400 shrink-0" /> Quote
                  </a>
                </div>
              </div>
            </div>

            {/* Card 5: 10 HP Back Rotary Diesel Weeder */}
            <div className="kg-card kg-contractor-card rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_32px_-8px_rgba(163,230,53,0.12)]">
              <div>
                <div className="relative h-48 bg-zinc-950/70 rounded-xl overflow-hidden mb-5 border border-zinc-800 flex items-center justify-center p-3 kg-contractor-img-box">
                  <img
                    src="https://cdn.shopify.com/s/files/1/0776/7028/5470/files/krishigears-kg-186-back-rotary-diesel-weeder_03b24545-a526-4527-90d7-2469e5bcb23a.jpg?v=1795339908"
                    alt="KrishiGears KG-186 Back Rotary Diesel Weeder"
                    className="max-h-full max-w-full object-contain"
                  />
                  <span className="absolute top-3 left-3 bg-sky-400 text-zinc-950 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm">
                    10 HP Diesel &bull; Sugarcane King
                  </span>
                </div>
                <h3 className="text-lg font-bold text-zinc-100 mb-1">KrishiGears KG-186 10 HP Back Rotary Diesel Weeder</h3>
                <p className="text-xs text-zinc-400 mb-4">Sugarcane, cotton &amp; orchard inter-row weeding without root damage</p>
                <ul className="text-xs text-zinc-300 space-y-2.5 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-lime-400 shrink-0" />
                    <span><strong>10 HP Diesel:</strong> 460cc direct-injection 186F heavy-torque engine</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-lime-400 shrink-0" />
                    <span><strong>Rear Rotary PTO:</strong> 0% wheel slipping &bull; zero machine leaping</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-lime-400 shrink-0" />
                    <span><strong>Output:</strong> 2.5–3.0 Acres/day commercial capacity</span>
                  </li>
                </ul>
              </div>
              <div className="pt-4 border-t border-zinc-800 flex flex-col gap-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] text-zinc-400 font-medium">Direct Retail / B2B Price</span>
                  <span className="text-base font-black text-lime-400 font-mono tabular-nums">₹74,900 <span className="text-[10px] text-zinc-400 font-normal">incl. GST</span></span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href="https://farmingtools.in/products/krishigears-kg-186-back-rotary-diesel-weeder"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 bg-lime-400 hover:bg-lime-300 text-zinc-950 text-xs font-bold rounded-lg transition min-h-[44px] inline-flex items-center justify-center text-center shadow-sm"
                  >
                    Buy Direct &rarr;
                  </a>
                  <a
                    href="https://wa.me/916006078815?text=Hi%20KrishiGears%2C%20I%20want%20a%20B2B%20dealership%20quote%20for%20the%2010HP%20Back%20Rotary%20Diesel%20Weeder."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 border border-zinc-700 hover:border-lime-500/50 text-zinc-200 hover:text-white bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold rounded-lg transition min-h-[44px] inline-flex items-center justify-center gap-1 text-center"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 text-lime-400 shrink-0" /> Quote
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== ABOUT KRISHIGEARS ========== */}
      <section data-testid="about-section" className="kg-section">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div className="aspect-[4/5] overflow-hidden border border-zinc-800 relative">
              <img src={FARMER_FIELD} alt="Indian farmer" width={640} height={800} loading="lazy" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent"></div>
            </div>
            <div className="absolute -bottom-6 -right-6 hidden md:block bg-lime-500 text-black dark:text-black p-6 max-w-xs lime-glow">
              <div className="font-display font-black text-4xl">500+</div>
              <div className="text-sm font-bold uppercase tracking-wider mt-1">Active Dealer Network</div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="kg-eyebrow">{t('about.eyebrow', 'About KrishiGears')}</div>
            <h2 className="kg-h2 mt-3 text-balance text-zinc-100">
              {t('about.title', 'Built by farmers.')} <span className="text-lime-500">{t('about.titleHighlight', 'For farmers.')}</span>
            </h2>
            <p className="text-zinc-200 mt-6 leading-relaxed">
              {t('about.p1', "KrishiGears is India's trusted B2B agricultural machinery brand for dealers, distributors, FPOs, contractors, institutions and OEM partners. Our range is built for rugged field use and backed by genuine warranty support.")}
            </p>
            <p className="text-zinc-200 mt-4 leading-relaxed">
              {t('about.p2', 'We support serious procurement with GST invoicing, bulk dispatch coordination, genuine spare parts and dealer enablement. Retail orders are fulfilled through FarmingTools.in.')}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { v: "GST", l: t('about.gst', 'Registered Business') },
                { v: "PAN India", l: t('about.deliverySupport', 'Delivery & Support') },
                { v: "Verified", l: t('about.testedEquipment', 'Model Specifications') },
                { v: "Genuine", l: t('about.sparesOnly', 'Spare Parts Only') },
              ].map((b) => (
                <div key={b.l} className="border border-zinc-700/80 p-4 bg-surface-dark">
                  <div className="text-lime-400 font-display font-black text-lg">{b.v}</div>
                  <div className="text-sm uppercase tracking-wider text-zinc-200 mt-1 font-semibold">{b.l}</div>
                </div>
              ))}
            </div>
            <Link href="/about" data-testid="about-learn-more" className="mt-8 inline-flex items-center gap-2 text-lime-400 font-bold hover:gap-3 transition-all">
              {t('about.learnMore', 'Learn more about us')} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========== DISTRICT DEALER & SERVICE LOCATOR ========== */}
      <DistrictLocator />

      {/* ========== KG REELS 360 PRODUCT WALKAROUNDS ========== */}
      <KGReelsSection />

      {/* ========== VIDEO GALLERY ========== */}
      <VideoGallery videos={videos} />

      {/* ========== TESTIMONIALS ========== */}
      <TestimonialsSection reviews={reviews} />

      {/* ========== DEALER OPPORTUNITY ========== */}
      <section data-testid="dealer-cta-section" className="kg-section relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={INDIA_MAP} alt="" width={1400} height={800} loading="lazy" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
        </div>
        <div className="max-w-[1400px] mx-auto relative grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="kg-eyebrow">{t('dealerCta.eyebrow', 'Dealer Opportunity')}</div>
            <h2 className="kg-h2 mt-3 text-balance text-zinc-100">
              {t('dealerCta.title', 'Become a KrishiGears dealer')} <span className="text-lime-500">{t('dealerCta.titleHighlight', 'in your district.')}</span>
            </h2>
            <p className="text-zinc-200 mt-6 max-w-xl leading-relaxed">
              {t('dealerCta.subtitle', "Strong margins, dedicated dealer support, fast dispatch and authorized warranty — partner with India's most trusted agricultural machinery distributor and grow with us.")}
            </p>
            <ul className="mt-6 space-y-2.5">
              {[
                t('dealerCta.benefit1', 'Attractive dealer margins'),
                t('dealerCta.benefit2', 'Co-branded marketing support'),
                t('dealerCta.benefit3', 'Free dealer training'),
                t('dealerCta.benefit4', 'Priority spare parts supply')
              ].map((b) => (
                <li key={b} className="flex items-center gap-3 text-zinc-100 text-sm font-medium">
                  <div className="h-1.5 w-1.5 bg-lime-500 rounded-full"></div>{b}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/become-a-dealer" data-testid="dealer-cta-apply" className="bg-lime-500 hover:bg-lime-400 text-black dark:text-black font-bold px-7 py-4 rounded-md transition inline-flex items-center gap-2">
                {t('dealerCta.applyBtn', 'Apply as Dealer')} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/dealer-network" data-testid="dealer-cta-network" className="border border-zinc-600 hover:border-lime-500 hover:text-lime-400 text-zinc-100 px-7 py-4 font-bold rounded-md transition inline-flex items-center gap-2">
                {t('dealerCta.networkBtn', 'View Network')}
              </Link>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="grid grid-cols-2 gap-4">
              {[
                { v: "Pan-India", l: "Enquiry Coverage" }, { v: "B2B", l: "OEM & Wholesale" }, { v: "168F–186F", l: "Verified Spares" }, { v: "GST", l: "Compliant Invoicing" },
              ].map((s) => (
                <div key={s.l} className="border border-lime-500/30 bg-black/80 backdrop-blur p-6">
                  <div className="font-display font-black text-4xl text-lime-400">{s.v}</div>
                  <div className="text-sm uppercase tracking-[0.15em] text-zinc-300 mt-2 font-semibold">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== 2026 TECHNICAL GUIDES & COMPARISON HUB ========== */}
      <section className="kg-section border-t border-zinc-900 bg-zinc-950/60">
        <div className="max-w-[1400px] mx-auto space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="kg-eyebrow">Engineering &amp; Buyer Resources</div>
              <h2 className="kg-h2 mt-2 text-zinc-100">
                2026 Machinery <span className="text-lime-500">Comparison &amp; Technical Guides.</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-bold">
              <Link href="/compare" className="px-4 py-2 rounded-md bg-lime-500 text-black hover:bg-lime-400">
                Compare KrishiGears Models →
              </Link>
              <Link href="/glossary" className="px-4 py-2 rounded-md border border-zinc-700 text-zinc-200 hover:border-lime-500">
                Machinery Glossary →
              </Link>
              <Link href="/products/category/commercial-contractor-fleet" className="px-4 py-2 rounded-md border border-zinc-700 text-zinc-200 hover:border-lime-500">
                Contractor Fleet →
              </Link>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { href: "/blog/grass-cutter-machine-brush-cutter-price-india-2026-guide", title: "Grass & Brush Cutter Price Guide", desc: "KG-GX35 4-stroke vs KG-BC520 2-stroke & 80T blade fitment" },
              { href: "/blog/high-pressure-washer-machine-commercial-car-tractor-wash-guide-india", title: "High Pressure Washer Guide", desc: "1550W–2800W induction washers for tractors, dairy & car wash" },
              { href: "/blog/petrol-chainsaw-lakdi-katne-ki-machine-india-buyers-guide-2026", title: "Petrol Chainsaw Buyers Guide", desc: "54.5cc–72cc lakdi katne ki machine & 18\"–24\" bar sizing" },
              { href: "/blog/thermal-fogging-machine-mosquito-poultry-agriculture-guide-india", title: "Thermal Fogging Machine Guide", desc: "Pulse-jet KG-FG180 vs cold ULV for mosquito & poultry control" },
              { href: "/blog/portable-chain-trencher-india-kg-tr15d-solar-drip-cabling-guide", title: "Portable Chain Trencher (KG-TR15D)", desc: "455cc OHV diesel, 100–250mm × 1200mm solar & drip cabling" },
              { href: "/blog/power-weeder-subsidy-west-bengal-matir-katha-wbfms-2026", title: "WB Matir Katha & SMAM Subsidy", desc: "WBFMS 2026 power weeder subsidy & 5% GST invoice checklist" },
            ].map((g) => (
              <Link key={g.href} href={g.href} className="border border-zinc-800 rounded-xl p-4 bg-zinc-900/40 hover:border-lime-500/60 transition block space-y-1">
                <div className="font-bold text-white text-sm">{g.title} →</div>
                <p className="text-xs text-zinc-400">{g.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CONTACT FORM ========== */}
      <ContactStrip />
    </div>
  );
}

function ContactStrip() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", category: "Power Weeders", message: "" });
  const update = (k: string) => (e: any) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const submit = async (e: any) => {
    e.preventDefault();
    setErrorMsg(null);
    const cleanPhone = form.phone.replace(/\D/g, "");
    if (!form.name.trim()) {
      toast.error("Please enter your name");
      return;
    }
    if (cleanPhone.length < 10) {
      toast.error("Please enter a valid 10-digit mobile number");
      return;
    }
    setLoading(true);
    try {
      await apiClient.post("/leads/contact", {
        name: form.name,
        phone: form.phone,
        subject: `Quick Inquiry: ${form.category}`,
        message: form.message.trim() || `Inquiry for ${form.category}`
      });
      toast.success("Inquiry received! Our team will call or WhatsApp you shortly.");
      setForm({ name: "", phone: "", category: "Power Weeders", message: "" });
    } catch (err) {
      setErrorMsg(formatApiError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section data-testid="home-contact-section" className="kg-section bg-surface-darker border-t border-zinc-800">
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="kg-eyebrow">{t('contact.eyebrow', 'Quick Inquiry & WhatsApp Quote')}</div>
          <h2 className="kg-h2 mt-3 text-balance text-zinc-100">
            {t('contact.title', 'Get pricing & specs')} <span className="text-lime-500">{t('contact.titleHighlight', 'on WhatsApp.')}</span>
          </h2>
          <p className="text-zinc-200 mt-6 leading-relaxed max-w-md text-base">
            {t('contact.subtitle', 'Looking for wholesale supply, dealership rates, or machine fitment details? Enter your details for a quick quote within minutes.')}
          </p>
          <div className="mt-8 space-y-4">
            <div className="flex items-start gap-4">
              <MapPin className="h-5 w-5 text-lime-500 mt-0.5 shrink-0" />
              <div>
                <div className="text-sm uppercase tracking-wider text-zinc-300 font-semibold">{t('contact.headOffice', 'Head Office · PAN India Supply')}</div>
                <div className="text-sm text-zinc-100 mt-0.5">{COMPANY.address}</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Headphones className="h-5 w-5 text-lime-500 mt-0.5 shrink-0" />
              <div>
                <div className="text-sm uppercase tracking-wider text-zinc-300 font-semibold">{t('contact.desk', 'Instant Phone / WhatsApp Desk')}</div>
                <div className="text-sm text-zinc-100 mt-0.5">{COMPANY.phone}</div>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={submit} className="border border-zinc-700 bg-surface-dark p-6 md:p-8 space-y-4 rounded-xl shadow-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <Label htmlFor="contact-name" className="text-sm uppercase tracking-wider text-zinc-200 font-semibold">{t('contact.nameLabel', 'Your Name*')}</Label>
              <Input id="contact-name" name="name" placeholder={t('contact.namePlaceholder', 'e.g. Ramesh Patel')} required minLength={2} data-testid="home-contact-name" value={form.name} onChange={update("name")} className="bg-zinc-950 border-zinc-700 text-zinc-100 mt-1.5" />
            </div>
            <div>
              <Label htmlFor="contact-phone" className="text-sm uppercase tracking-wider text-zinc-200 font-semibold">{t('contact.phoneLabel', 'Mobile Number (WhatsApp)*')}</Label>
              <Input id="contact-phone" type="tel" name="phone" placeholder={t('contact.phonePlaceholder', '10-digit number')} required pattern="[0-9\+\-\s]{10,15}" data-testid="home-contact-phone" value={form.phone} onChange={update("phone")} className="bg-zinc-950 border-zinc-700 text-zinc-100 mt-1.5" />
            </div>
          </div>

          <div>
            <Label htmlFor="contact-category" className="text-sm uppercase tracking-wider text-zinc-200 font-semibold">{t('contact.categoryLabel', 'Machinery / Parts Needed')}</Label>
            <select
              id="contact-category"
              value={form.category}
              onChange={update("category")}
              className="w-full mt-1.5 px-3 py-2.5 bg-zinc-950 border border-zinc-700 rounded-md text-sm text-zinc-100 focus:outline-none focus:border-lime-500"
            >
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.name} className="bg-zinc-950 text-zinc-100">{c.name}</option>
              ))}
            </select>
          </div>

          <div>
            <Label htmlFor="contact-message" className="text-sm uppercase tracking-wider text-zinc-200 font-semibold">{t('contact.messageLabel', 'District / Details (Optional)')}</Label>
            <Textarea id="contact-message" name="message" placeholder={t('contact.messagePlaceholder', 'e.g. Need 5 units in Kolhapur, Maharashtra')} data-testid="home-contact-message" rows={2} value={form.message} onChange={update("message")} className="bg-zinc-950 border-zinc-700 text-zinc-100 mt-1.5" />
          </div>

          {errorMsg && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-md flex items-center justify-between text-sm">
              <span>{errorMsg}</span>
              <button type="button" onClick={submit} className="font-bold underline">Retry</button>
            </div>
          )}

          <div className="space-y-2 pt-1">
            <button
              type="submit"
              disabled={loading}
              data-testid="home-contact-submit"
              className="w-full min-h-[48px] bg-lime-500 hover:bg-lime-400 text-black font-bold py-3 rounded-md transition shadow-lg  disabled:opacity-50 text-sm tracking-wide active:scale-[0.99]"
            >
              {loading ? t('contact.submitting', 'Sending...') : t('contact.submitBtn', 'Request Price & Specs')}
            </button>
            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-zinc-800"></div>
              <span className="flex-shrink mx-3 text-sm uppercase font-bold text-zinc-400 tracking-wider">{t('contact.orWhatsapp', 'Or on WhatsApp')}</span>
              <div className="flex-grow border-t border-zinc-800"></div>
            </div>
            <WhatsAppLeadModal
              source="contact_strip_quick"
              defaultProduct="Machinery & Spare Parts Wholesale"
              trigger={
                <button
                  type="button"
                  aria-label="1-Tap WhatsApp Quotation Desk"
                  className="w-full min-h-[48px] border border-zinc-700 bg-zinc-900/90 hover:border-[#25D366] text-[#25D366] hover:bg-[#25D366]/10 font-bold py-3 rounded-md transition flex items-center justify-center gap-2 text-sm tracking-wide cursor-pointer active:scale-95"
                >
                  <WhatsAppIcon className="h-4 w-4" /> {t('contact.whatsappDirect', '1-Tap WhatsApp Quotation Desk')}
                </button>
              }
            />
          </div>
        </form>
      </div>
    </section>
  );
}

function getYoutubeEmbed(url: string) {
  if (!url) return null;
  const m = url.match(/(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/);
  return m ? `https://www.youtube.com/embed/${m[1]}` : null;
}

function VideoGallery({ videos }: { videos: any[] }) {
  if (!videos || videos.length === 0) return null;
  return (
    <section data-testid="video-section" className="kg-section">
      <div className="max-w-[1400px] mx-auto">
        <div className="kg-eyebrow">In Action</div>
        <h2 className="kg-h2 mt-3 text-zinc-100">Watch our equipment <span className="text-lime-500">at work.</span></h2>
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-2 gap-5">
          {videos.slice(0, 6).map((v) => <VideoCard key={v.id} video={v} />)}
        </div>
      </div>
    </section>
  );
}

function DistrictLocator() {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedState, setSelectedState] = useState<string>("All");

  const locationEntries = useMemo(() => {
    return Object.entries(locationsData as Record<string, any>);
  }, []);

  const states = useMemo(() => {
    const s = new Set<string>();
    locationEntries.forEach(([_, data]) => {
      if (data.state && data.state !== "Pan-India") s.add(data.state);
    });
    return Array.from(s).sort();
  }, [locationEntries]);

  const filteredDistricts = useMemo(() => {
    const q = searchTerm.toLowerCase().trim();
    return locationEntries.filter(([districtName, data]) => {
      const matchState = selectedState === "All" || data.state === selectedState;
      if (!matchState) return false;
      if (!q) return data.major_district;
      return (
        districtName.toLowerCase().includes(q) ||
        (data.state && data.state.toLowerCase().includes(q)) ||
        (data.key_crops && data.key_crops.some((c: string) => c.toLowerCase().includes(q)))
      );
    }).slice(0, 8);
  }, [locationEntries, searchTerm, selectedState]);

  return (
    <section data-testid="district-locator-section" className="kg-section bg-surface-dark border-t border-zinc-800">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="kg-eyebrow">{t('locator.eyebrow', 'Availability & Network')}</div>
            <h2 className="kg-h2 mt-3 text-zinc-100">
              {t('locator.title', 'Find Machinery & Dealers')} <span className="text-lime-500">{t('locator.titleHighlight', 'in your District.')}</span>
            </h2>
            <p className="text-zinc-300 text-sm mt-2 max-w-xl">
              {t('locator.subtitle', 'Check localized equipment fitment, crops supported, and fast delivery timelines for your farming hub.')}
            </p>
          </div>
          <div className="flex flex-wrap sm:flex-nowrap gap-3 w-full md:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                placeholder={t('locator.searchPlaceholder', 'Search district or crop...')}
                aria-label={t('locator.searchPlaceholder', 'Search district or crop...')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-zinc-950 border border-zinc-700 rounded-md text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-lime-500"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-100"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <select
              value={selectedState}
              aria-label="Filter by State or Zone"
              onChange={(e) => setSelectedState(e.target.value)}
              className="px-4 py-2.5 bg-zinc-950 border border-zinc-700 hover:border-lime-500/50 rounded-md text-sm font-semibold text-zinc-100 focus:outline-none focus:border-lime-500 transition-colors"
            >
              <option value="All">{t('locator.allStates', 'All India States')}</option>
              <optgroup label="Active B2B Agri Zones">
                {states.map((st) => (
                  <option key={st} value={st} className="bg-zinc-950 text-zinc-100">
                    {st}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>
        </div>

        {/* Active filtered results indicator pill */}
        {(searchTerm || selectedState !== "All") && (
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-semibold px-3 py-1 rounded-full bg-lime-500/10 border border-lime-500/30 text-lime-400">
              Showing {filteredDistricts.length} active hubs
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredDistricts.map(([districtName, data]) => {
            const districtSlug = districtName
              .toLowerCase()
              .replace(/&amp;/g, 'and')
              .replace(/&/g, 'and')
              .replace(/ /g, '-')
              .replace(/[()]/g, '')
              .replace(/-+/g, '-');
            return (
              <motion.div
                key={districtName}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.985 }}
                transition={{ type: "spring", stiffness: 400, damping: 28 }}
                className="p-5 border border-zinc-800 bg-surface hover:border-lime-500/50 rounded-xl flex flex-col justify-between shadow-md hover:shadow-xl transition-colors duration-250 group"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold uppercase tracking-wider text-lime-400">
                      {data.state}
                    </span>
                    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-sm font-semibold bg-lime-500/10 text-lime-400 border border-lime-500/20">
                      {t('locator.activeHub', 'Active Hub')}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-zinc-100 mt-2 group-hover:text-lime-400 transition-colors">
                    {districtName}
                  </h3>
                  <div className="mt-2 text-sm text-zinc-300 line-clamp-2">
                    {data.farming_profile || data.soil_type}
                  </div>
                  {data.key_crops && (
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {data.key_crops.slice(0, 3).map((crop: string) => (
                        <span
                          key={crop}
                          className="px-2 py-0.5 text-sm font-medium bg-zinc-900 border border-zinc-700 text-zinc-200 rounded"
                        >
                          {crop}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t border-zinc-800/80 flex items-center justify-between">
                  <Link
                    href={`/power-weeders-in-${districtSlug}`}
                    className="text-sm font-bold text-lime-400 hover:text-lime-300 inline-flex items-center gap-1 active:scale-95 transition-transform"
                  >
                    {t('locator.viewMachinery', 'View Machinery')} <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/dealer/${data.state ? data.state.toLowerCase().replace(/ /g, "-") : "all"}`}
                    className="text-sm font-semibold text-zinc-300 hover:text-lime-400 transition-colors"
                  >
                    {t('locator.dealerInfo', 'Dealer Info →')}
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {filteredDistricts.length === 0 && (
          <div className="text-center py-12 border border-zinc-800 rounded-lg bg-zinc-950">
            <p className="text-zinc-300 text-sm">{t('locator.noResults', 'No districts matched your search. KrishiGears delivers PAN India.')}</p>
            <Link
              href="/dealer-network"
              className="mt-3 inline-block text-sm text-lime-400 font-bold hover:underline"
            >
              {t('locator.exploreStates', 'Explore Full State Dealer Directory →')}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

function VideoCard({ video }: { video: any }) {
  const youtubeEmbed = getYoutubeEmbed(video.url);
  const [playing, setPlaying] = useState(false);

  if (youtubeEmbed && playing) {
    return (
      <div className="relative aspect-video overflow-hidden border border-zinc-800 bg-black rounded-lg">
        <button
          onClick={() => setPlaying(false)}
          className="absolute top-2 right-2 z-10 p-2.5 bg-black/80 hover:bg-black text-zinc-200 hover:text-white rounded-full border border-zinc-700 transition"
          aria-label="Close video"
        >
          <X className="h-4 w-4" />
        </button>
        <iframe
          src={`${youtubeEmbed}?autoplay=1`}
          title={video.title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        />
      </div>
    );
  }

  const thumb = video.thumbnail || (youtubeEmbed ? `https://img.youtube.com/vi/${youtubeEmbed.split("/embed/")[1]}/hqdefault.jpg` : "");
  const onClick = (e: any) => {
    if (youtubeEmbed) { e.preventDefault(); setPlaying(true); }
  };

  const videoJsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "name": video.title,
    "description": `${video.title} - KrishiGears agricultural machinery demonstration.`,
    "thumbnailUrl": [thumb || "https://krishigears.com/images/products/weeder.webp"],
    "uploadDate": "2026-01-15T08:00:00+05:30",
    "contentUrl": video.url,
    "embedUrl": youtubeEmbed || video.url
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
      />
      <a
        href={video.url}
        target={youtubeEmbed ? "_self" : "_blank"}
        rel="noreferrer"
        onClick={onClick}
        data-testid={`home-video-${video.id}`}
        className="relative aspect-video overflow-hidden border border-zinc-700 group cursor-pointer block bg-zinc-900 rounded-lg"
      >
        {thumb && <img src={thumb} alt={video.title} width={480} height={270} loading="lazy" className="w-full h-full object-cover opacity-75 group-hover:opacity-90 transition"/>}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"/>
        <div className="absolute inset-0 grid place-items-center">
          <div className="h-16 w-16 grid place-items-center bg-lime-500 text-black dark:text-black rounded-full group-hover:scale-110 transition shadow-lg ">
            <Play className="h-6 w-6 fill-black ml-1" />
          </div>
        </div>
        <div className="absolute bottom-3 left-3 right-3">
          <div className="text-sm tracking-[0.25em] uppercase text-lime-400 font-bold">{video.source}</div>
          <div className="text-zinc-50 font-bold text-sm leading-tight mt-1 line-clamp-2">{video.title}</div>
        </div>
      </a>
    </>
  );
}

function TestimonialsSection({ reviews }: { reviews: any[] }) {
  const list = reviews && reviews.length > 0 ? reviews : TESTIMONIALS;
  return (
    <section data-testid="testimonials-section" className="kg-section bg-surface-darker border-y border-zinc-900">
      <div className="max-w-[1400px] mx-auto">
        <div className="kg-eyebrow">Voices from the field</div>
        <h2 className="kg-h2 mt-3 max-w-2xl text-zinc-100">What our <span className="text-lime-500">farmers & dealers</span> say.</h2>
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {list.slice(0, 8).map((t: any, i: number) => (
            <div key={t.id || `t-${i}`} data-testid={`testimonial-${i}`} className="kg-card p-6 border-zinc-700">
              {t.photo_url && (
                <div className="h-14 w-14 overflow-hidden border border-zinc-700 mb-4 bg-white rounded-full">
                  <img src={t.photo_url} alt={t.name} width={56} height={56} loading="lazy" className="w-full h-full object-cover"/>
                </div>
              )}
              {!t.photo_url && <Quote className="h-6 w-6 text-lime-400 mb-4" />}
              <p className="text-zinc-200 text-sm leading-relaxed">{t.text}</p>
              <div className="mt-5 flex items-center gap-1">
                {Array.from({ length: t.rating || 5 }).map((_, j) => (
                  <Star key={`star-${j}`} className="h-3.5 w-3.5 fill-lime-400 text-lime-400" />
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-zinc-700">
                <div className="font-bold text-sm text-zinc-100">{t.name}</div>
                <div className="text-sm text-zinc-300 font-medium">{[t.role, t.location].filter(Boolean).join(" · ")}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
