"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, ShieldCheck, ShoppingCart, ExternalLink } from "lucide-react";
import { LOGO_URL, COMPANY, CATEGORIES } from "@/data/catalog";
import { useTranslation } from "react-i18next";

function FacebookIcon(props) {
  return (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon(props) {
  return (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function YoutubeIcon(props) {
  return (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function TwitterIcon(props) {
  return (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer data-testid="site-footer" className="bg-surface-darkest border-t border-zinc-800 mt-12 text-zinc-300">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Brand */}
        <div className="md:col-span-4">
          <div className="flex items-center gap-3">
            <img src={LOGO_URL} alt="KrishiGears" width={56} height={56} className="h-14 w-14 rounded-full ring-1 ring-lime-500/40" />
            <div>
              <div className="font-display font-black text-xl text-white">KRISHI<span className="text-lime-500">GEARS</span></div>
              <div className="text-sm tracking-[0.25em] text-zinc-400 uppercase">Farming Tools</div>
            </div>
          </div>
          <p className="mt-4 text-zinc-300 leading-relaxed text-sm text-pretty max-w-[60ch]">
            {t('footer.description', 'B2B agricultural machinery brand for dealer networks, distributor partners, institutional procurement, generic engine-code spares and service-backed supply across India.')}
          </p>
          <p className="mt-2 text-zinc-400 text-xs leading-relaxed text-pretty max-w-[60ch]">
            KrishiGears is the B2B machinery division of <strong>{COMPANY.legalName}</strong>. Retail farmer orders ship via{" "}
            <a href="https://farmingtools.in" target="_blank" rel="noopener noreferrer" className="text-lime-400 font-semibold hover:underline whitespace-nowrap">FarmingTools.in</a>.
          </p>
          <div className="mt-6 flex gap-3">
          {[
            { Icon: FacebookIcon, label: "KrishiGears Official Facebook Page", href: "https://www.facebook.com/profile.php?id=61591148578908" },
            { Icon: InstagramIcon, label: "KrishiGears Instagram Machinery Showcase", href: "https://www.instagram.com/krishigears" },
            { Icon: YoutubeIcon, label: "KrishiGears YouTube Demonstration Channel", href: "https://www.youtube.com/@krishigears" },
            { Icon: TwitterIcon, label: "KrishiGears X Updates", href: "https://x.com/krishigears" },
          ].map(({ Icon: I, label, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="h-9 w-9 grid place-items-center border border-zinc-700 rounded-md hover:border-lime-500 hover:text-lime-400 text-zinc-300 transition">
              <I className="h-4 w-4" />
            </a>
          ))}
          <a href="https://www.threads.com/@krishigears" target="_blank" rel="noopener noreferrer" aria-label="KrishiGears Threads" className="h-9 px-3 inline-flex items-center border border-zinc-700 rounded-md hover:border-lime-500 hover:text-lime-400 text-zinc-300 text-xs font-semibold transition">Threads</a>
          <a href="https://www.pinterest.com/krishigears" target="_blank" rel="noopener noreferrer" aria-label="KrishiGears Pinterest" className="h-9 px-3 inline-flex items-center border border-zinc-700 rounded-md hover:border-lime-500 hover:text-lime-400 text-zinc-300 text-xs font-semibold transition">Pinterest</a>
          <a href="https://www.linkedin.com/in/krishigears-hamesha-786a7a411/" target="_blank" rel="noopener noreferrer" aria-label="KrishiGears LinkedIn" className="h-9 px-3 inline-flex items-center border border-zinc-700 rounded-md hover:border-lime-500 hover:text-lime-400 text-zinc-300 text-xs font-semibold transition">LinkedIn</a>
          </div>
        </div>

        {/* Categories */}
        <div className="md:col-span-3">
          <div className="font-display font-bold text-sm tracking-wider uppercase text-white mb-4">
            {t('footer.categories', 'Categories')}
          </div>
          <ul className="space-y-2 text-sm text-zinc-400">
            {CATEGORIES.slice(0, 9).map((c) => (
              <li key={c.slug}>
                <Link href={`/products/category/${c.slug}`} className="hover:text-lime-400 transition">{c.name}</Link>
              </li>
            ))}
            <li>
              <Link href="/products" className="text-lime-400 font-bold hover:text-lime-300 transition">
                {t('footer.viewAll', 'View all categories →')}
              </Link>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-2">
          <div className="font-display font-bold text-sm tracking-wider uppercase text-white mb-4">
            {t('footer.quickLinks', 'KrishiGears')}
          </div>
          <ul className="space-y-2 text-sm text-zinc-400">
            <li><Link href="/about" className="hover:text-lime-400 transition">{t('nav.aboutUs', 'About Us')}</Link></li>
            <li><Link href="/locations" className="hover:text-lime-400 transition">{t('nav.locations', 'Locations Directory')}</Link></li>
            <li><Link href="/dealer-network" className="hover:text-lime-400 transition">{t('nav.dealerNetwork', 'Dealer Network')}</Link></li>
            <li><Link href="/become-a-dealer" className="hover:text-lime-400 transition">{t('nav.becomeDealer', 'Become a Dealer')}</Link></li>
            <li><Link href="/bulk-order" className="hover:text-lime-400 transition">{t('nav.bulkOrder', 'Bulk Order')}</Link></li>
            <li><Link href="/warranty-and-support" className="hover:text-lime-400 transition">{t('nav.warranty', 'Warranty')}</Link></li>
            <li><Link href="/brochures" className="hover:text-lime-400 transition">Product Brochures (PDF)</Link></li>
            <li><Link href="/glossary" className="hover:text-lime-400 transition">Technical Glossary</Link></li>
            <li><Link href="/dealer/rajasthan" className="hover:text-lime-400 transition">State Dealerships</Link></li>
            <li><Link href="/blog" className="hover:text-lime-400 transition">{t('nav.blog', 'Blog')}</Link></li>
            <li><Link href="/contact" className="hover:text-lime-400 transition">{t('nav.contactUs', 'Contact Us')}</Link></li>
            <li className="pt-2 border-t border-zinc-800">
              <a
                href="https://farmingtools.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lime-400 hover:text-lime-300 font-semibold transition inline-flex items-center gap-1.5 text-xs"
              >
                <ShoppingCart className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Farmer Retail Store (COD)</span>
                <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        {/* Contact info */}
        <div className="md:col-span-3">
          <div className="font-display font-bold text-sm tracking-wider uppercase text-white mb-4">
            {t('footer.contact', 'Contact')}
          </div>
          <ul className="space-y-3 text-sm text-zinc-300">
            <li className="flex items-start gap-3">
              <MapPin className="h-4 w-4 mt-0.5 text-lime-500 shrink-0" />
              <div>
                <span>{COMPANY.address}</span>
                <div className="mt-1">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=26.8538,75.7196+(KrishiGears+Jaipur+HQ)"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-lime-400 hover:underline inline-flex items-center gap-1"
                  >
                    View on Google Maps →
                  </a>
                </div>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-lime-500 shrink-0" />
              <a href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`} className="hover:text-lime-400">{COMPANY.phone}</a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="h-4 w-4 mt-0.5 text-lime-500 shrink-0" />
              <div className="flex flex-col gap-1 text-xs text-zinc-300">
                <div>
                  <span className="text-zinc-400">Sales:</span>{" "}
                  <a href={`mailto:${COMPANY.email}`} className="hover:text-lime-400 font-medium">{COMPANY.email}</a>
                </div>
                <div>
                  <span className="text-zinc-400">Dealers:</span>{" "}
                  <a href={`mailto:${COMPANY.dealers}`} className="hover:text-lime-400 font-medium">{COMPANY.dealers}</a>
                </div>
                <div>
                  <span className="text-zinc-400">Support:</span>{" "}
                  <a href={`mailto:${COMPANY.support}`} className="hover:text-lime-400 font-medium">{COMPANY.support}</a>
                </div>
                <div>
                  <span className="text-zinc-400">Billing:</span>{" "}
                  <a href={`mailto:${COMPANY.billing}`} className="hover:text-lime-400 font-medium">{COMPANY.billing}</a>
                </div>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <ShieldCheck className="h-4 w-4 mt-0.5 text-lime-500 shrink-0" />
              <div>
                <div>GSTIN: <span className="text-zinc-200 font-mono text-sm">{COMPANY.gst}</span></div>
                <div className="mt-0.5 text-xs text-zinc-400">CIN: <span className="text-zinc-300 font-mono">{COMPANY.cin}</span></div>
                <div className="mt-1">
                  <a
                    href="https://services.gst.gov.in/services/searchtp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-zinc-400 hover:text-lime-400 transition"
                  >
                    Verify on GST Portal ↗
                  </a>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* B2B supply links */}
      <div className="border-t border-zinc-800">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-6 grid md:grid-cols-2 gap-8">
          <div>
            <div className="text-sm tracking-[0.25em] uppercase text-zinc-400 mb-3">
              {t('footer.b2bSupply', 'B2B Supply Programs')}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-zinc-400">
              <Link href="/power-weeders-in-india" className="hover:text-lime-400">Power Weeder Dealer Network</Link>
              <a href="https://farmingtools.in/pages/portable-trenchers" target="_blank" rel="noopener noreferrer" className="hover:text-lime-400">Portable Trencher Price &amp; Specs (2026)</a>
              <a href="https://farmingtools.in/pages/honda-power-weeder-price-india-2026" target="_blank" rel="noopener noreferrer" className="hover:text-lime-400">Honda Power Weeder Price &amp; Genuine Check (2026)</a>
              <a href="https://farmingtools.in/blogs/krishigears-farming-knowledge-hub/honda-fj500-price-specs-2026" target="_blank" rel="noopener noreferrer" className="hover:text-lime-400">Honda FJ500 Price &amp; Specs (2026)</a>
              <Link href="/power-weeder-spare-parts-in-india" className="hover:text-lime-400">Power Weeder Spare Parts Supply</Link>
              <Link href="/spare-parts/168f-170f-gx35-fitment-guide" className="hover:text-lime-400">168F / 170F / GX35 Fitment Guide</Link>
              <Link href="/compare" className="hover:text-lime-400">KrishiGears Brand &amp; Model Comparison</Link>
              <Link href="/products/category/commercial-contractor-fleet" className="hover:text-lime-400">Chain Trenchers, Earthing Rigs &amp; Dehydrators</Link>
            </div>
          </div>
          <div>
            <div className="text-sm tracking-[0.25em] uppercase text-zinc-400 mb-3">
              {t('footer.topStates', 'Top Dealer States')}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-zinc-400">
              <Link href="/dealer/maharashtra" className="hover:text-lime-400">Maharashtra</Link>
              <Link href="/dealer/karnataka" className="hover:text-lime-400">Karnataka</Link>
              <Link href="/dealer/tamil-nadu" className="hover:text-lime-400">Tamil Nadu</Link>
              <Link href="/dealer/gujarat" className="hover:text-lime-400">Gujarat</Link>
              <Link href="/dealer/madhya-pradesh" className="hover:text-lime-400">Madhya Pradesh</Link>
              <Link href="/dealer/uttar-pradesh" className="hover:text-lime-400">Uttar Pradesh</Link>
              <Link href="/dealer/rajasthan" className="hover:text-lime-400">Rajasthan</Link>
              <Link href="/dealer/bihar" className="hover:text-lime-400">Bihar</Link>
              <Link href="/dealer-network" className="hover:text-lime-400 font-bold">
                {t('footer.viewAllStates', 'View All States →')}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Corporate Entity & Operating Brands Disclosure (Razorpay / Compliance) */}
      <div className="border-t border-zinc-800 bg-zinc-950/70 py-4 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto text-xs text-zinc-400 leading-relaxed flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          <div className="max-w-[72ch] text-pretty">
            <span className="font-semibold text-zinc-200">Corporate Identity &amp; Operating Brands:</span>{" "}
            <strong>{COMPANY.legalName}</strong> (CIN: {COMPANY.cin} · GSTIN: {COMPANY.gst}) owns and operates <strong>KrishiGears</strong> (B2B Machinery, Dealerships &amp; Generic Spares) and <strong>FarmingTools.in</strong> (Direct-to-Farmer Retail). All invoices, Razorpay payments, and warranties are issued under {COMPANY.legalName}.
          </div>
          <div className="shrink-0 font-mono text-xs text-zinc-300 border border-zinc-800 px-2.5 py-1 rounded bg-zinc-900">
            Razorpay Merchant Verified
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-800">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-sm text-zinc-400">© {new Date().getFullYear()} {COMPANY.legalName}. {t('footer.allRights', 'All rights reserved.')}</div>
          <nav aria-label="Legal & Policies" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-400">
            <Link href="/privacy-policy" className="hover:text-lime-400 underline underline-offset-4">Privacy</Link>
            <Link href="/terms-and-conditions" className="hover:text-lime-400 underline underline-offset-4">Terms &amp; Conditions</Link>
            <Link href="/refund-policy" className="hover:text-lime-400 underline underline-offset-4">Refund Policy</Link>
            <Link href="/cancellation-policy" className="hover:text-lime-400 underline underline-offset-4">Cancellation Policy</Link>
            <Link href="/data-deletion" className="hover:text-lime-400 underline underline-offset-4">Data Deletion</Link>
            <a href="https://farmingtools.in" target="_blank" rel="noopener noreferrer" className="text-lime-400 hover:text-lime-300 font-semibold underline underline-offset-4">FarmingTools.in (Retail Store) ↗</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
