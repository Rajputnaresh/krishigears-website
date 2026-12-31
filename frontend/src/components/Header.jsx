"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown, ChevronRight, Globe, Sun, Moon, ShoppingCart, ExternalLink, ShieldCheck } from "lucide-react";
import { useTranslation } from "react-i18next";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import WhatsAppLeadModal from "@/components/WhatsAppLeadModal";
import { LOGO_URL, COMPANY, CATEGORIES } from "@/data/catalog";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { trackPhoneClick } from "@/lib/analytics";

const NAV = [
  { to: "/", labelKey: "nav.home" },
  { to: "/products", labelKey: "nav.products", fallback: "Products" },
  { to: "/products/category/power-weeder-spare-parts", labelKey: "nav.spareParts", fallback: "Spare Parts" },
  { to: "/dealer-network", labelKey: "nav.dealerNetwork" },
  { to: "/locations", labelKey: "nav.locations", fallback: "Locations" },
  { to: "/glossary", labelKey: "nav.glossary", fallback: "Specs" },
  { to: "/blog", labelKey: "nav.blog" },
  { to: "/warranty-and-support", labelKey: "nav.warranty" },
  { to: "/contact", labelKey: "nav.contactUs" },
];

export default function Header() {
  const { t, i18n } = useTranslation();
  const location = { pathname: usePathname(), search: "" };
  const [open, setOpen] = useState(false);
  const [sunlight, setSunlight] = useState(true);

  useEffect(() => {
    const htmlIsSunlight = document.documentElement.classList.contains("sunlight");
    const savedDark = localStorage.getItem("kg_dark_mode") === "true" || localStorage.getItem("kg_sunlight_mode") === "false";
    const resolvedSun = savedDark ? false : htmlIsSunlight || localStorage.getItem("kg_sunlight_mode") !== "false";
    if (resolvedSun) {
      document.documentElement.classList.add("sunlight");
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.remove("sunlight");
      document.documentElement.classList.add("dark");
    }
    setSunlight(resolvedSun);

    const savedLng = localStorage.getItem("i18nextLng");
    const match = document.cookie.match(/googtrans=\/en\/([a-z]{2})/i);
    const activeLng = (match && match[1]) || savedLng;

    if (activeLng && ['en', 'hi', 'mr'].includes(activeLng) && i18n.language !== activeLng) {
      i18n.changeLanguage(activeLng);
    }
  }, [i18n]);

  const toggleSunlight = () => {
    const next = !sunlight;
    setSunlight(next);
    if (next) {
      document.documentElement.classList.add("sunlight");
      document.documentElement.classList.remove("dark");
      localStorage.setItem("kg_sunlight_mode", "true");
      localStorage.setItem("kg_dark_mode", "false");
    } else {
      document.documentElement.classList.remove("sunlight");
      document.documentElement.classList.add("dark");
      localStorage.setItem("kg_sunlight_mode", "false");
      localStorage.setItem("kg_dark_mode", "true");
    }
  };

  const switchLanguage = (langCode) => {
    i18n.changeLanguage(langCode);
    try {
      localStorage.setItem("i18nextLng", langCode);
      
      // Synchronize with Google Translate engine for whole-page & blog translation
      const googleSelect = document.querySelector(".goog-te-combo");
      if (googleSelect) {
        googleSelect.value = langCode;
        googleSelect.dispatchEvent(new Event("change"));
      } else {
        // Set Google Translate cookie directly (/en/hi or /en/mr)
        const pair = langCode === "en" ? "/en/en" : `/en/${langCode}`;
        document.cookie = `googtrans=${pair}; path=/;`;
        document.cookie = `googtrans=${pair}; path=/; domain=${window.location.hostname}`;
        // Trigger page refresh if combo wasn't loaded yet to activate translation
        window.location.reload();
      }
    } catch {
      // ignore localstorage/cookie errors
    }
  };

  return (
    <header
      data-testid="site-header"
      className="fixed top-0 inset-x-0 z-50 bg-black/80 backdrop-blur-2xl backdrop-saturate-[180%] border-b border-zinc-800/80 transition-colors"
    >
      {/* Global B2B Trust & Utility Bar */}
      <div className="bg-zinc-950 border-b border-zinc-800/80 px-2 sm:px-3 md:px-6 py-1.5 relative flex items-center justify-between gap-1.5 text-xs text-zinc-300 min-h-[44px] max-w-full overflow-x-clip">
        {/* Centered Trust Badges - clean on mobile */}
        <div className="flex items-center gap-2 md:gap-4 min-w-0 text-xs">
          <span className="inline-flex items-center gap-1.5 text-lime-400 font-semibold shrink-0 whitespace-nowrap tabular-nums">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            GSTIN: <span className="font-mono text-zinc-100">{COMPANY.gst}</span>
          </span>
          <span className="text-zinc-700 hidden md:inline">|</span>
          <a
            href="https://farmingtools.in"
            target="_blank"
            rel="noopener noreferrer"
            className="text-lime-400 hover:text-lime-300 hover:underline font-semibold hidden md:inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap"
          >
            <ShoppingCart className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Retail Store: FarmingTools.in</span>
            <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
          </a>
          <span className="text-zinc-700 hidden xl:inline">|</span>
          <span className="text-zinc-300 hidden xl:inline">Spares: availability and dispatch timing confirmed per order</span>
          <span className="text-zinc-700 hidden 2xl:inline">|</span>
          <span className="text-zinc-400 hidden 2xl:inline">Machinery: PAN-India GST dispatch</span>
        </div>

        {/* Right Pinned: Language & Light/Dark Theme Controls */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0 z-10">
          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label="Language Selector"
              className="px-1.5 sm:px-2.5 py-1.5 min-h-[44px] text-xs md:text-sm font-semibold text-zinc-300 hover:text-white flex items-center gap-1 rounded border border-zinc-800 hover:border-zinc-700 bg-zinc-900/60 outline-none focus-visible:ring-2 focus-visible:ring-lime-400 transition cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-lime-400" />
              <span>{i18n.language === "hi" ? "हिं" : i18n.language === "mr" ? "म" : "EN"}</span>
              <ChevronDown className="h-2.5 w-2.5 text-zinc-500" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-zinc-950 border-zinc-800 text-zinc-200 w-40 shadow-2xl z-[60]">
              <div className="px-2 py-1.5 text-xs uppercase font-bold text-zinc-400 tracking-wider">
                Language / भाषा
              </div>
              <DropdownMenuItem onClick={() => switchLanguage('en')} className="cursor-pointer flex justify-between text-xs">
                <span>English</span>
                <span className="text-zinc-500">EN</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => switchLanguage('hi')} className="cursor-pointer flex justify-between text-xs">
                <span>हिंदी</span>
                <span className="text-zinc-500">हिं</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => switchLanguage('mr')} className="cursor-pointer flex justify-between text-xs">
                <span>मराठी</span>
                <span className="text-zinc-500">म</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Theme Toggle: Light / Dark Mode Button */}
          <button
            type="button"
            onClick={toggleSunlight}
            aria-pressed={sunlight}
            title={sunlight ? "Switch to Dark Mode" : "Switch to Light Mode"}
            aria-label={sunlight ? "Light mode active. Switch to Dark Mode" : "Dark mode active. Switch to Light Mode"}
            className={`px-2 sm:px-2.5 py-1.5 min-h-[44px] min-w-[44px] text-xs font-semibold rounded flex items-center justify-center gap-1.5 transition border cursor-pointer ${
              sunlight
                ? "bg-amber-100 text-amber-950 border-amber-300 shadow-sm"
                : "bg-zinc-900/60 text-zinc-200 border-zinc-800 hover:border-zinc-700 hover:text-white"
            }`}
          >
            {sunlight ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                <span className="hidden sm:inline font-bold text-amber-950">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-zinc-300" aria-hidden="true" />
                <span className="hidden sm:inline font-bold text-zinc-200">Dark</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-3 sm:px-4 md:px-8 h-14 md:h-[72px] flex items-center justify-between gap-2 sm:gap-4 max-w-full overflow-x-clip">
        {/* Logo */}
        <Link href="/" data-testid="header-logo-link" className="flex items-center gap-2.5 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded-md">
          <img src={LOGO_URL} alt="KrishiGears" width={44} height={44} className="h-9 w-9 md:h-11 md:w-11 rounded-full ring-1 ring-lime-500/40 group-hover:ring-lime-400 transition" />
          <div className="leading-tight">
            <div className="font-display font-black text-base md:text-lg tracking-tight text-white">
              KRISHI<span className="text-lime-500">GEARS</span>
            </div>
            <div className="text-xs tracking-[0.2em] text-zinc-400 uppercase hidden sm:block">Farming Tools</div>
          </div>
        </Link>

        {/* Desktop nav — strictly single-line whitespace-nowrap */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 whitespace-nowrap">
          <Link
            href="/"
            data-testid="nav-home"
            className="px-2 xl:px-3 py-2 text-sm font-medium transition text-zinc-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded-md"
          >
            {t('nav.home', 'Home')}
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger
              data-testid="nav-products-trigger"
              className="px-2 xl:px-3 py-2 text-sm font-medium text-zinc-300 hover:text-white flex items-center gap-1 outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded-md"
            >
              <span>{t('nav.products', 'Products')}</span>
              <ChevronDown className="h-3.5 w-3.5 text-lime-400" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-zinc-950/95 backdrop-blur-2xl backdrop-saturate-[180%] border-zinc-800/90 w-72 max-h-[70vh] overflow-y-auto text-zinc-200 shadow-2xl z-[60]">
              <DropdownMenuItem asChild>
                <Link href="/products" className="font-bold text-lime-400 hover:text-lime-300 cursor-pointer" data-testid="nav-all-products">
                  All Products →
                </Link>
              </DropdownMenuItem>
              <div className="h-px bg-zinc-800 my-1" />
              {CATEGORIES.map((c) => (
                <DropdownMenuItem key={c.slug} asChild>
                  <Link
                    href={`/products/category/${c.slug}`}
                    data-testid={`nav-cat-${c.slug}`}
                    className="text-sm text-zinc-300 hover:text-lime-400 cursor-pointer"
                  >
                    {c.name}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Link
            href="/products/category/power-weeder-spare-parts"
            data-testid="nav-spare-parts"
            className="px-2 xl:px-2.5 py-2 text-sm font-semibold transition text-lime-400 hover:text-lime-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded-md"
          >
            Spare Parts
          </Link>

          <Link
            href="/dealer-network"
            data-testid="nav-dealers"
            className="px-2 xl:px-2.5 py-2 text-sm font-medium transition text-zinc-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded-md"
          >
            Dealers
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger
              data-testid="nav-resources-trigger"
              className="px-2 xl:px-2.5 py-2 text-sm font-medium text-zinc-300 hover:text-white flex items-center gap-1 outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded-md cursor-pointer"
            >
              <span>Resources</span>
              <ChevronDown className="h-3.5 w-3.5 text-lime-400" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-zinc-950/95 backdrop-blur-2xl backdrop-saturate-[180%] border-zinc-800/90 w-64 text-zinc-200 shadow-2xl z-[60]">
              <DropdownMenuItem asChild>
                <Link href="/compare" data-testid="nav-compare" className="text-sm text-zinc-300 hover:text-lime-400 cursor-pointer flex flex-col items-start py-2">
                  <span className="font-semibold text-white">Compare Machinery (2026)</span>
                  <span className="text-xs text-zinc-400">Side-by-side specs &amp; engine-code compatibility</span>
                </Link>
              </DropdownMenuItem>
              <div className="h-px bg-zinc-800/80 my-1" />
              <DropdownMenuItem asChild>
                <Link href="/locations" data-testid="nav-locations" className="text-sm text-zinc-300 hover:text-lime-400 cursor-pointer flex flex-col items-start py-2">
                  <span className="font-semibold text-white">740 District Directory</span>
                  <span className="text-xs text-zinc-400">All-India delivery & regional hubs</span>
                </Link>
              </DropdownMenuItem>
              <div className="h-px bg-zinc-800/80 my-1" />
              <DropdownMenuItem asChild>
                <Link href="/blog" data-testid="nav-blog" className="text-sm text-zinc-300 hover:text-lime-400 cursor-pointer flex flex-col items-start py-2">
                  <span className="font-semibold text-white">Knowledge Hub</span>
                  <span className="text-xs text-zinc-400">Troubleshooting & field service</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/glossary" data-testid="nav-glossary" className="text-sm text-zinc-300 hover:text-lime-400 cursor-pointer flex flex-col items-start py-2">
                  <span className="font-semibold text-white">Technical Glossary</span>
                  <span className="text-xs text-zinc-400">Machinery specs, PTO &amp; subsidy terms</span>
                </Link>
              </DropdownMenuItem>
              <div className="h-px bg-zinc-800/80 my-1" />
              <DropdownMenuItem asChild>
                <Link href="/warranty-and-support" data-testid="nav-warranty" className="text-sm text-zinc-300 hover:text-lime-400 cursor-pointer flex flex-col items-start py-2">
                  <span className="font-semibold text-white">Warranty & Support</span>
                  <span className="text-xs text-zinc-400">Claims registration & parts support</span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link
            href="/about"
            data-testid="nav-about"
            className="px-3 py-2 text-sm font-medium transition text-zinc-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded-md"
          >
            About
          </Link>

          <Link
            href="/contact"
            data-testid="nav-contact"
            className="px-3 py-2 text-sm font-medium transition text-zinc-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded-md"
          >
            Contact
          </Link>
        </nav>

        {/* Desktop Actions — strictly single-line, uniform height (h-10) */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0 whitespace-nowrap">
          {/* Direct Link to B2C Retail Storefront (already in top utility bar; show here at 2xl+ to prevent clipping at 1024-1440px) */}
          <a
            href="https://farmingtools.in"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="nav-farmingtools-store"
            className="hidden 2xl:flex h-10 px-3 items-center gap-1.5 text-xs font-bold text-sky-400 border border-sky-500/40 bg-sky-500/10 hover:bg-sky-500/20 hover:text-sky-300 rounded-md transition"
            title="FarmingTools.in — Official Farmer B2C Retail Storefront"
          >
            <ShoppingCart className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>FarmingTools.in</span>
            <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
          </a>

          {/* Direct Phone Dial (h-10; hide below 2xl to prevent Become-a-Dealer clipping at 1024-1440px) */}
          <a
            href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
            onClick={() => trackPhoneClick("header_desktop")}
            className="hidden 2xl:flex h-10 px-3 items-center gap-1.5 text-xs font-semibold text-zinc-300 hover:text-white transition rounded-md border border-zinc-800 hover:border-zinc-700 bg-zinc-950/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
            title="Direct Machinery Support Desk"
          >
            <Phone className="h-3.5 w-3.5 text-lime-400 shrink-0" />
            <span className="font-mono">{COMPANY.phone}</span>
          </a>

          {/* WhatsApp RFQ Quote (h-10) with committed preflight intake */}
          <WhatsAppLeadModal
            source="header_desktop"
            defaultProduct="Machinery Wholesale Quote"
            trigger={
              <button
                type="button"
                aria-label="WhatsApp Quick Quote"
                className="h-10 px-3.5 text-zinc-200 hover:text-white font-semibold text-xs rounded-md border border-zinc-700/80 bg-zinc-900/90 hover:bg-zinc-800 transition inline-flex items-center gap-2 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 active:scale-95 cursor-pointer"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366] shrink-0" />
                <span>WhatsApp Quote</span>
              </button>
            }
          />

          {/* Become a Dealer (h-10 Primary CTA) */}
          <Link
            href="/become-a-dealer"
            data-testid="header-become-dealer-btn"
            className="h-10 px-4 bg-lime-500 hover:bg-lime-400 text-black font-extrabold text-xs rounded-md transition inline-flex items-center justify-center gap-1.5 shadow-lg shadow-lime-500/20 active:scale-95 border border-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Become a Dealer</span>
          </Link>
        </div>

        {/* Mobile */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button data-testid="mobile-menu-trigger" aria-label="Open menu" className="lg:hidden p-3 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded-md">
              <Menu className="h-6 w-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-zinc-950 border-zinc-800 text-white w-[85vw] sm:w-96 p-0 overflow-y-auto">
            <div className="p-5 border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={LOGO_URL} alt="KrishiGears" width={40} height={40} className="h-10 w-10 rounded-full ring-1 ring-lime-500/40" />
                <div className="font-display font-black text-white">KRISHI<span className="text-lime-500">GEARS</span></div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setOpen(false)}
                  data-testid="mobile-menu-close"
                  aria-label="Close menu"
                  className="min-h-[44px] min-w-[44px] p-2.5 flex items-center justify-center text-zinc-400 hover:text-white rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
                >
                  <X className="h-5 w-5"/>
                </button>
              </div>
            </div>
            <nav className="p-5 flex flex-col gap-1">
              {/* FarmingTools Retail Storefront Callout */}
              <div className="p-3.5 mb-2 rounded-lg bg-sky-500/10 border border-sky-500/30 text-xs">
                <div className="font-bold text-sky-400 flex items-center justify-between">
                  <span>Farmer Retail Storefront</span>
                  <span className="text-xs uppercase font-mono px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300">B2C Retail</span>
                </div>
                <p className="text-zinc-300 text-xs mt-1.5 leading-relaxed">
                  Individual farmers &amp; consumers can purchase agricultural machines &amp; spare parts directly online.
                </p>
                <a
                  href="https://farmingtools.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1 text-lime-400 font-bold hover:underline"
                >
                  Visit FarmingTools.in Store ↗
                </a>
              </div>

              {/* Primary Navigation Links */}
              <div className="flex flex-col">
                {NAV.map((item) => (
                  <Link
                    key={item.to}
                    href={item.to}
                    data-testid={`m-nav-${item.labelKey.split('.')[1].toLowerCase().replace(/\s+/g, "-").replace(/&/g, "and")}`}
                    onClick={() => setOpen(false)}
                    className={`px-3 py-3 text-base font-medium border-b border-zinc-900 flex items-center justify-between ${location.pathname === item.to ? "text-lime-400 font-bold" : "text-zinc-200 hover:text-white"}`}
                  >
                    <span>{t(item.labelKey, item.fallback || item.labelKey)}</span>
                    <ChevronRight className="h-4 w-4 text-zinc-600" />
                  </Link>
                ))}
              </div>

              {/* Machinery Categories Quick Nav for Mobile Dealers */}
              <div className="py-4 border-b border-zinc-900">
                <div className="text-sm font-bold text-lime-400 uppercase tracking-wider mb-2.5">
                  Machinery Catalog
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/products"
                    onClick={() => setOpen(false)}
                    className="p-2.5 bg-zinc-900/80 border border-zinc-800 rounded text-xs font-semibold text-lime-400 hover:text-lime-300"
                  >
                    All Products →
                  </Link>
                  <Link
                    href="/compare"
                    onClick={() => setOpen(false)}
                    data-testid="m-nav-compare"
                    className="p-2.5 bg-zinc-900/80 border border-lime-500/30 rounded text-xs font-semibold text-lime-300 hover:text-lime-200"
                  >
                    Compare 2026 →
                  </Link>
                  {CATEGORIES.slice(0, 7).map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/products/category/${cat.slug}`}
                      onClick={() => setOpen(false)}
                      className="p-2.5 bg-zinc-900/60 border border-zinc-800/80 rounded text-xs font-medium text-zinc-300 hover:text-lime-400 truncate"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Mobile Actions: Become a Dealer & Direct Call */}
              <div className="mt-4 flex flex-col gap-2.5">
                <Link
                  href="/become-a-dealer"
                  onClick={() => setOpen(false)}
                  data-testid="m-nav-become-dealer"
                  className="w-full min-h-[48px] px-5 py-3 bg-lime-500 hover:bg-lime-400 text-black font-extrabold text-sm text-center rounded-md shadow-md shadow-lime-500/20 active:scale-98 transition flex items-center justify-center border border-lime-400"
                >
                  Become a Dealer
                </Link>

                <a
                  href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
                  onClick={() => trackPhoneClick("header_mobile")}
                  data-testid="m-nav-call"
                  className="w-full min-h-[48px] px-5 py-3 border border-zinc-800 bg-zinc-950 text-center rounded-md text-zinc-300 hover:text-white hover:border-zinc-700 font-semibold text-xs flex items-center justify-center gap-2 transition"
                >
                  <Phone className="h-4 w-4 text-lime-400" />
                  <span className="font-mono">{COMPANY.phone} (Support Desk)</span>
                </a>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
