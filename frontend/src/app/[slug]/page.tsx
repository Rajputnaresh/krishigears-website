import { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const revalidate = 86400;
import locationsData from '@/data/locations.json';
import { STATE_SUBSIDIES, CROP_GUIDES, DEFAULT_CROP_GUIDE, DEFAULT_SUBSIDY } from '@/data/enrichment';
import { COMPANY, PRODUCTS, farmingtoolsCategoryUrl } from '@/data/catalog';
import { clampTitle, clampDescription } from '@/lib/seo-metadata';
import Link from 'next/link';
import { 
  Tractor, Wrench, Scissors, Drill, ShieldCheck, MapPin, 
  Phone, ArrowRight, CheckCircle2, ChevronRight, Truck, FileText,
  Trees, Wheat, Cog
} from 'lucide-react';

// Define the valid categories
const CATEGORIES: Record<string, { name: string; singular: string; icon: any; desc: string }> = {
  'power-weeders': {
    name: 'Power Weeders',
    singular: 'Power Weeder',
    icon: Tractor,
    desc: 'Heavy-duty 7HP & 9HP petrol/diesel intercultivators engineered for inter-row weeding and deep rotary soil aeration.'
  },
  'power-weeder-spare-parts': {
    name: 'Power Weeder Spare Parts',
    singular: 'Power Weeder Spare Part',
    icon: Wrench,
    desc: 'OEM fitment-tested carburetors, recoil starters, cultivator blades, clutch cables, and gearbox oil seals.'
  },
  'brush-cutters': {
    name: 'Brush Cutters',
    singular: 'Brush Cutter',
    icon: Scissors,
    desc: 'High-RPM 2-stroke & 4-stroke crop harvesters with paddy crop collector attachments and 80T carbide blades.'
  },
  'lawn-mowers': {
    name: 'Lawn Mowers',
    singular: 'Lawn Mower',
    icon: Trees,
    desc: 'Commercial petrol, electric, and ride-on grass mowers for farm estates, orchards, and turf maintenance.'
  },
  'crop-reapers': {
    name: 'Crop Reapers',
    singular: 'Crop Reaper',
    icon: Wheat,
    desc: 'Baffle crop reapers and multi-crop harvesters engineered for paddy, wheat, soybean, and fodder harvesting.'
  },
  'farm-machinery': {
    name: 'Farm Machinery',
    singular: 'Farm Machinery',
    icon: Cog,
    desc: 'Chaff cutters, post hole diggers, water pumps, chainsaws, and heavy agricultural equipment for modern farming.'
  },
  'earth-augers': {
    name: 'Earth Augers',
    singular: 'Earth Auger',
    icon: Drill,
    desc: 'Heavy-reduction torque post hole diggers for horticulture plantations, solar panel piling, and farm fencing.'
  }
};

type DistrictData = {
  state: string;
  key_crops: string[];
  soil_type: string;
  farming_profile: string;
  major_district: boolean;
};

const locations = locationsData as Record<string, DistrictData>;

const toLocationSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/&amp;/g, 'and')
    .replace(/&/g, 'and')
    .replace(/ /g, '-')
    .replace(/[()]/g, '')
    .replace(/-+/g, '-');

// Pre-render core commercial machinery geo-pages at build time to stay strictly
// within AWS Amplify 220MB deployment artifact limits.
// All other equipment categories and regional districts render on-demand via ISR and are cached at CloudFront edge.
const PRE_RENDER_GEO_CATEGORIES = ['power-weeders', 'power-weeder-spare-parts'];

const PAN_INDIA_LOCATION: DistrictData = {
  state: 'Pan-India',
  key_crops: ['Cotton', 'Sugarcane', 'Paddy', 'Wheat', 'Soybean'],
  soil_type: 'Alluvial, black cotton, red, and loamy soils',
  farming_profile: 'Pan-India commercial agricultural machinery supply and OEM spare parts distribution network',
  major_district: true,
};

function resolveLocation(locationSlug: string): { locationName: string; locationData: DistrictData } | null {
  if (locationSlug === 'india') {
    return { locationName: 'India', locationData: PAN_INDIA_LOCATION };
  }
  const locationName = Object.keys(locations).find(
    k => toLocationSlug(k) === locationSlug
  );
  if (!locationName) return null;
  return { locationName, locationData: locations[locationName] };
}

// Generate static params for ISR
export async function generateStaticParams() {
  const params: { slug: string }[] = [];

  PRE_RENDER_GEO_CATEGORIES.forEach(categorySlug => {
    params.push({ slug: `${categorySlug}-in-india` });
  });

  Object.entries(locations).forEach(([locationName, data]) => {
    if (data.major_district) {
      const locationSlug = toLocationSlug(locationName);
      PRE_RENDER_GEO_CATEGORIES.forEach(categorySlug => {
        params.push({ slug: `${categorySlug}-in-${locationSlug}` });
      });
    }
  });
  
  return params;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  
  const match = slug.match(/^(.*?)-in-(.*?)$/);
  if (!match) return {};
  
  const categorySlug = match[1];
  const locationSlug = match[2];
  
  const category = CATEGORIES[categorySlug];
  if (!category) return {};

  const resolved = resolveLocation(locationSlug);
  if (!resolved) return {};

  const { locationName, locationData } = resolved;

  const isSpareParts = categorySlug === 'power-weeder-spare-parts';
  const isIndia = locationName === 'India';
  const fullTitle = isSpareParts
    ? (isIndia ? 'Power Weeder Spare Parts in India' : `Power Weeder Spares in ${locationName}`)
    : (isIndia ? `${category.singular} in India - KrishiGears Wholesale Supply` : `${category.singular} in ${locationName}, ${locationData.state}`);
  const pageTitle = clampTitle(fullTitle, 44);

  const rawDesc = isSpareParts
    ? (isIndia
        ? `Factory wholesale OEM power weeder spare parts across India. Carburetors, recoil starters, gearboxes & blades procured per order from vetted component suppliers.`
        : `Factory wholesale OEM power weeder spare parts in ${locationName}, ${locationData.state}. Carburetors, recoil starters & gearbox components procured per order.`)
    : (isIndia
        ? `Pan-India B2B supply of KrishiGears ${category.name}. Heavy-duty commercial farm machinery engineered for Indian soils with SMAM subsidy guidance.`
        : `B2B supply of KrishiGears ${category.name} in ${locationName}. Spec-matched for ${locationData.soil_type} and ${locationData.key_crops.slice(0, 2).join(', ')} with DBT subsidy guidance.`);
  const pageDesc = clampDescription(rawDesc, 155);

  return {
    title: pageTitle,
    description: pageDesc,
    keywords: isSpareParts ? [
      `power weeder spare parts wholesale ${locationName}`,
      `power weeder spare parts price list ${locationName}`,
      `krishigears spare parts ${locationData.state}`
    ] : undefined,
    alternates: {
      canonical: `https://krishigears.com/${slug}`,
    },
    openGraph: {
      title: pageTitle,
      description: pageDesc,
      url: `https://krishigears.com/${slug}`,
      siteName: 'KrishiGears',
      images: [
        {
          url: '/images/products/weeder.webp',
          width: 800,
          height: 600,
          alt: fullTitle,
        },
      ],
    },
  };
}

export default async function LocationCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  const match = slug.match(/^(.*?)-in-(.*?)$/);
  if (!match) notFound();
  
  const categorySlug = match[1];
  const locationSlug = match[2];
  
  const category = CATEGORIES[categorySlug];
  if (!category) notFound();

  const isSpareParts = categorySlug === 'power-weeder-spare-parts';

  const resolved = resolveLocation(locationSlug);
  if (!resolved) notFound();

  const { locationName, locationData: data } = resolved;
  const subsidyData = STATE_SUBSIDIES[data.state] || DEFAULT_SUBSIDY;
  
  // Find a matching crop guide
  let matchedCropGuide = DEFAULT_CROP_GUIDE;
  let primaryCrop = data.key_crops[0] || 'various crops';
  for (const crop of data.key_crops) {
    if (CROP_GUIDES[crop]) {
      matchedCropGuide = CROP_GUIDES[crop].guide;
      primaryCrop = crop;
      break;
    }
  }

  const isIndia = locationName === 'India';

  // Find nearby districts in the same state (or major hubs across India)
  const nearbyDistricts = Object.entries(locations)
    .filter(([name, d]) => (isIndia ? d.major_district : d.state === data.state) && name !== locationName)
    .slice(0, 12);

  // Filter catalogue models matching this category for district enquiries.
  const districtProducts = PRODUCTS.filter((p) => p.category === categorySlug).slice(0, 4);

  // Pre-filled WhatsApp message
  const whatsappText = isSpareParts
    ? encodeURIComponent(isIndia
        ? `Hello KrishiGears, I am a machinery repair shop / spare parts retailer in India. Please send the Power Weeder Spare Parts Wholesale Price List & MOQ details.`
        : `Hello KrishiGears, I am a machinery repair shop / spare parts retailer in ${locationName}, ${data.state}. Please send the Power Weeder Spare Parts Wholesale Price List & MOQ details.`)
    : encodeURIComponent(isIndia
        ? `Hello KrishiGears, I am looking for ${category.name} dealer quotation and bulk supply across India. Please share pricing.`
        : `Hello KrishiGears, I am looking for ${category.name} dealer quotation and supply in ${locationName}, ${data.state} for ${primaryCrop} cultivation. Please share pricing.`);
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${COMPANY.whatsapp}&text=${whatsappText}&utm_source=website&utm_medium=whatsapp&utm_campaign=kg_catalog`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `https://krishigears.com/${slug}#service`,
        name: `KrishiGears ${category.name} Supply - ${locationName}`,
        serviceType: 'Agricultural Machinery Wholesale Supply',
        description: isIndia
          ? `B2B supply and dealership coordination of ${category.name} across India.`
          : `B2B supply and dealership coordination of ${category.name} in ${locationName}, ${data.state}.`,
        url: `https://krishigears.com/${slug}`,
        provider: {
          '@type': 'Organization',
          '@id': 'https://krishigears.com/#organization',
          name: 'KrishiGears'
        },
        areaServed: isIndia ? {
          '@type': 'Country',
          name: 'India'
        } : {
          '@type': 'City',
          name: locationName,
          containedInPlace: {
            '@type': 'State',
            name: data.state
          }
        }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `https://krishigears.com/${slug}#breadcrumbs`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://krishigears.com'
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Locations',
            item: 'https://krishigears.com/locations'
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: isIndia ? 'Pan-India' : data.state,
            item: isIndia ? 'https://krishigears.com/dealer-network' : `https://krishigears.com/dealer/${data.state ? toLocationSlug(data.state) : "rajasthan"}`
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: `${category.name} in ${locationName}`,
            item: `https://krishigears.com/${slug}`
          }
        ]
      },
      {
        '@type': 'FAQPage',
        '@id': `https://krishigears.com/${slug}#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: `Where can I buy original KrishiGears machinery and spare parts in ${locationName}?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Genuine equipment and fitment-checked spares are supplied for enquiries in ${locationName}. KrishiGears holds no stock; equipment is procured per sale from verified OEM suppliers and dispatched directly with GST e-way bills.`
            }
          },
          {
            '@type': 'Question',
            name: `What is the dispatch delivery timeframe for ${locationName}?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `KrishiGears coordinates dispatch per confirmed sale. Availability and transit schedules require confirmation prior to order placement; delivery timeframes depend on destination freight transport transit.`
            }
          },
          {
            '@type': 'Question',
            name: `Is financing or subsidy support available for farmers in ${data.state}?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Yes. Eligible farmers can apply through ${subsidyData.portalName}. Our dealer network provides official test compliance certificates and commercial quotations for subsidy approval.`
            }
          }
        ]
      }
    ]
  };

  return (
    <main className="min-h-screen bg-background text-zinc-100 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Breadcrumbs */}
      <div className="bg-surface-dark border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 py-3 text-xs text-zinc-400 flex items-center gap-2 flex-wrap">
          <Link href="/" className="hover:text-lime-500 transition-colors">Home</Link>
          <span>›</span>
          <Link href="/locations" className="hover:text-lime-500 transition-colors">Locations</Link>
          <span>›</span>
          {isIndia ? (
            <Link href="/dealer-network" className="hover:text-lime-500 transition-colors">Pan-India Network</Link>
          ) : (
            <Link href={`/dealer/${data.state.toLowerCase().replace(/ /g, '-')}`} className="hover:text-lime-500 transition-colors">{data.state}</Link>
          )}
          <span>›</span>
          <span className="text-lime-400 font-semibold">{locationName}</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-zinc-950 via-zinc-900 to-background border-b border-zinc-800 py-12 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime-500/10 border border-lime-500/30 text-lime-400 text-xs font-bold uppercase tracking-wider mb-4">
            <MapPin className="h-3.5 w-3.5" /> {data.state} · {isSpareParts ? "Wholesale Spare Parts & OEM Depot" : "Direct Supply & Dealership Hub"}
          </div>

          <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white tracking-tight leading-tight max-w-4xl text-balance">
            {isSpareParts ? (
              <>Power Weeder <span className="text-lime-500">Spare Parts Wholesale</span> in {locationName}</>
            ) : (
              <>{category.singular} Dealers & Supply in <span className="text-lime-500">{locationName}</span></>
            )}
          </h1>

          <p className="text-zinc-300 text-base md:text-lg max-w-3xl leading-relaxed mt-4">
            {isSpareParts ? (
              <>Direct factory wholesale supply of OEM power weeder and power tiller spare parts for repair shops, dealers & retail stockists in {locationName}, {data.state}. Carburetors, recoil starters, Viton oil seals, gearboxes, and HRC 45+ rotary tines procured per verified order from vetted suppliers.</>
            ) : (
              <>Authorized B2B supply of KrishiGears {category.name.toLowerCase()} for commercial dealers, agro-service centers, and farming cooperatives in {locationName}. Spec-optimized for {data.soil_type.toLowerCase()} and local cultivation of {data.key_crops.join(', ')}.</>
            )}
          </p>

          {/* Quick CTA Actions */}
          <div className="mt-8 flex flex-wrap gap-4 items-center">
            <a 
              href={whatsappUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-lime-500 hover:bg-lime-400 text-black font-bold px-6 py-3.5 rounded-lg transition-all shadow-lg shadow-lime-500/20 text-sm inline-flex items-center gap-2"
            >
              {isSpareParts ? "Request Spare Parts Price List PDF" : "Request WhatsApp Quote"}
            </a>
            <Link 
              href="/bulk-order" 
              className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-lime-500/50 text-white font-medium px-6 py-3.5 rounded-lg transition-all text-sm inline-flex items-center gap-2"
            >
              {isSpareParts ? `Order Spares in Bulk for ${locationName}` : `Apply for Dealership in ${locationName}`}
            </Link>
          </div>

          {/* Category Switcher Tabs */}
          <div className="mt-12 pt-8 border-t border-zinc-800/80">
            <div className="text-xs uppercase font-bold tracking-wider text-zinc-400 mb-3">
              Switch Machinery Vertical in {locationName}:
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {Object.entries(CATEGORIES).map(([catKey, catVal]) => {
                const isActive = catKey === categorySlug;
                const Icon = catVal.icon;
                return (
                  <Link
                    key={catKey}
                    href={`/${catKey}-in-${locationSlug}`}
                    className={`p-3.5 rounded-xl border flex items-center gap-3 transition-all ${
                      isActive 
                        ? 'bg-lime-500/15 border-lime-500 text-white font-bold shadow-md shadow-lime-500/10' 
                        : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                    }`}
                  >
                    <Icon className={`h-5 w-5 shrink-0 ${isActive ? 'text-lime-400' : 'text-zinc-500'}`} />
                    <span className="text-xs sm:text-sm truncate">{catVal.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-6 mt-16 space-y-16">
        
        {/* Agronomy & Local Soil Mechanization Matrix */}
        <section className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-7 bg-zinc-950 border border-zinc-800 p-6 md:p-8 rounded-2xl shadow-xl space-y-6">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-semibold tracking-wide uppercase bg-lime-500/10 text-lime-400 border border-lime-500/30">
              District Agricultural Profile
            </div>
            <h2 className="font-display font-bold text-2xl text-white">
              Field Mechanization for {locationName}
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              {locationName} is characterized by {data.farming_profile.toLowerCase()} with predominant <span className="text-lime-400 font-semibold">{data.soil_type.toLowerCase()}</span>. Farmers and contractors in this belt experience specific weed, moisture, and hardpan challenges that require correct implement selection.
            </p>

            <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-2">
              <div className="text-xs uppercase font-bold text-lime-400 tracking-wider">
                Primary Crop Protocol: {primaryCrop}
              </div>
              <p className="text-zinc-300 text-sm leading-relaxed">{matchedCropGuide}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800">
                <div className="text-xs text-zinc-400 font-medium">Major Local Crops</div>
                <div className="text-sm font-bold text-white mt-1 flex flex-wrap gap-1">
                  {data.key_crops.map(c => (
                    <span key={c} className="px-2 py-0.5 bg-zinc-800 rounded text-xs text-zinc-200">{c}</span>
                  ))}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800">
                <div className="text-xs text-zinc-400 font-medium">Predominant Soil</div>
                <div className="text-sm font-bold text-lime-400 mt-1">{data.soil_type}</div>
              </div>
            </div>
          </div>

          {/* Technical Implementation Matrix */}
          <div className="md:col-span-5 bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 p-6 md:p-8 rounded-2xl shadow-xl space-y-5">
            <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-lime-400" /> Recommended Machinery Configuration
            </h3>
            <p className="text-zinc-400 text-xs leading-relaxed">
              Engineering specifications recommended for {locationName}'s soil density:
            </p>
            
            <ul className="space-y-3.5 text-xs sm:text-sm text-zinc-300">
              <li className="flex items-start gap-2.5">
                <div className="h-1.5 w-1.5 rounded-full bg-lime-500 mt-2 shrink-0"></div>
                <div>
                  <strong className="text-white">Engine Requirement:</strong> 7 HP petrol for light inter-row work or 5.5HP/9HP diesel for deep black cotton tilling.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <div className="h-1.5 w-1.5 rounded-full bg-lime-500 mt-2 shrink-0"></div>
                <div>
                  <strong className="text-white">Blade Fitment:</strong> 32-piece curved dryland blades with anti-wrap weed discs for row crops.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <div className="h-1.5 w-1.5 rounded-full bg-lime-500 mt-2 shrink-0"></div>
                <div>
                  <strong className="text-white">Logistics & Delivery:</strong> Express road dispatch from Jaipur to {locationName} transport hubs within 48–72 hours.
                </div>
              </li>
            </ul>

            <div className="pt-4 border-t border-zinc-800">
              <a 
                href={whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 text-lime-400 hover:text-lime-300 border border-zinc-700 rounded-lg text-xs font-bold uppercase tracking-wider text-center block transition-all"
              >
                Inquire Fitment Specs on WhatsApp →
              </a>
            </div>
          </div>
        </section>

        {/* District machinery catalogue */}
        {districtProducts.length > 0 && (
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-semibold tracking-wide uppercase bg-lime-500/10 text-lime-400 border border-lime-500/30">
                  Dispatch by confirmation
                </div>
                <h2 className="font-display font-bold text-2xl text-white mt-2">
                  {category.name} Catalogue for Enquiries in {locationName}
                </h2>
              </div>
              <Link href={`/products/category/${categorySlug}`} className="text-lime-400 hover:text-lime-300 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1">
                Browse Full {category.name} Catalog →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {districtProducts.map((p) => (
                <div key={p.slug} className="group border border-zinc-800 bg-zinc-950/70 hover:border-lime-500/60 transition-all duration-200 rounded-xl overflow-hidden flex flex-col justify-between p-4 shadow-lg">
                  <Link href={`/products/${p.slug}`}>
                    <div className="aspect-[4/3] bg-zinc-900/50 rounded-lg p-3 flex items-center justify-center border border-zinc-800/40 mb-3 overflow-hidden">
                      <img
                        src={p.images?.[0] || "/images/products/weeder.webp"}
                        alt={`${p.name} in ${locationName}`}
                        loading="lazy"
                        className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
                      />
                    </div>
                    <div className="text-[10px] uppercase font-bold tracking-wider text-lime-400 mb-1">{p.brand || "KrishiGears"}</div>
                    <h3 className="font-display font-bold text-sm text-white group-hover:text-lime-400 line-clamp-2 leading-tight">
                      {p.name}
                    </h3>
                    {p.specs?.Power && (
                      <div className="mt-2 text-xs text-zinc-400">Power: <span className="text-zinc-200 font-semibold">{p.specs.Power}</span></div>
                    )}
                  </Link>
                  <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-zinc-400 uppercase">Wholesale B2B</div>
                      <div className="text-sm font-bold text-white">Quotation on request</div>
                    </div>
                    <a
                      href={`https://api.whatsapp.com/send?phone=${COMPANY.whatsapp}&text=${encodeURIComponent(`Hello KrishiGears, I am inquiring about delivery and dealer price for ${p.name} in ${locationName}, ${data.state}.`)}&utm_source=krishigears_web&utm_medium=geo_district_catalog`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-lime-500 hover:bg-lime-400 text-black font-extrabold text-xs rounded transition shadow-md shadow-lime-500/20"
                    >
                      Get Quote
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Individual Farmer Retail Orders & COD Delivery Bridge */}
        <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-r from-emerald-950/80 via-zinc-900 to-zinc-950 border border-emerald-500/40 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wide bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                <span>🌾</span> Direct Retail Farmer Purchase
              </div>
              <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                ₹1,500 Token Booking • Godown Open-Box Inspection Guarantee
              </span>
            </div>
            <h3 className="text-lg sm:text-2xl font-bold text-white tracking-tight">
              Looking to Buy 1 Machine for Your Farm in {locationName}?
            </h3>
            <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed">
              While KrishiGears fulfills commercial dealership lots and bulk FPO tenders, individual farmers can order a single unit directly through our authorized retail storefront <span className="text-emerald-400 font-semibold">FarmingTools.in</span> with complete peace of mind:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs text-zinc-300">
              <div className="flex items-start gap-2 bg-zinc-900/90 border border-zinc-800 p-2.5 rounded-lg">
                <span className="text-emerald-400 font-bold shrink-0 mt-0.5">✓</span>
                <div>
                  <strong className="text-white block font-medium">Flat ₹28,500 All-Inclusive:</strong>
                  <span>GST & transport godown freight included. Zero checkout shock.</span>
                </div>
              </div>
              <div className="flex items-start gap-2 bg-zinc-900/90 border border-zinc-800 p-2.5 rounded-lg">
                <span className="text-emerald-400 font-bold shrink-0 mt-0.5">✓</span>
                <div>
                  <strong className="text-white block font-medium">₹1,500 Token Guarantee:</strong>
                  <span>Pay remaining balance only AFTER opening crate & inspecting at local godown.</span>
                </div>
              </div>
              <div className="flex items-start gap-2 bg-zinc-900/90 border border-zinc-800 p-2.5 rounded-lg">
                <span className="text-emerald-400 font-bold shrink-0 mt-0.5">✓</span>
                <div>
                  <strong className="text-white block font-medium">Free Ridger + Blades:</strong>
                  <span>32-blade rotary tiller + furrow ridger attachment bundled free in the crate.</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 w-full lg:w-auto shrink-0">
            <a
              href={farmingtoolsCategoryUrl(categorySlug)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-all whitespace-nowrap shadow-lg shadow-emerald-950/50"
            >
              Order Retail on FarmingTools.in <ArrowRight className="h-4 w-4" />
            </a>
            <span className="text-[11px] text-zinc-400 text-center lg:text-right">
              Express dispatch to nearest VRL/TCI godown in {locationName}
            </span>
          </div>
        </div>

        {/* State Government Subsidy Scheme Guidance */}
        <section className="bg-zinc-950 border border-zinc-800 p-8 rounded-2xl shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-zinc-800">
            <div>
              <div className="text-xs uppercase font-bold text-lime-400 tracking-wider mb-1">
                Direct Benefit Transfer (DBT) Guidance
              </div>
              <h2 className="font-display font-bold text-2xl text-white">
                Government Subsidies in {data.state}
              </h2>
            </div>
            <span className="text-xs font-mono px-3 py-1 bg-lime-500/10 text-lime-400 border border-lime-500/30 rounded-full w-fit">
              Scheme: {subsidyData.portalName}
            </span>
          </div>

          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800">
              <div className="text-2xl mb-2">🏛️</div>
              <h3 className="font-bold text-white text-sm mb-1">{subsidyData.portalName}</h3>
              <p className="text-zinc-400 text-xs leading-relaxed">{subsidyData.details}</p>
            </div>

            <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800">
              <div className="text-2xl mb-2">📋</div>
              <h3 className="font-bold text-white text-sm mb-1">Required Documentation</h3>
              <p className="text-zinc-400 text-xs leading-relaxed">
                7/12 land extract or RoR record, Aadhaar card, bank passbook, and official KrishiGears GST quotation and model-specific state portal eligibility check.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800">
              <div className="text-2xl mb-2">🤝</div>
              <h3 className="font-bold text-white text-sm mb-1">Dealer Assistance in {locationName}</h3>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Authorized dealers provide complete assistance with portal invoice upload, batch verification, and physical inspection clearance.
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3 text-xs">
            <Link href="/compare" className="px-3.5 py-2 rounded-lg border border-zinc-700 text-lime-400 hover:border-lime-500 font-semibold">
              Compare KrishiGears Models →
            </Link>
            <Link href="/glossary" className="px-3.5 py-2 rounded-lg border border-zinc-700 text-zinc-200 hover:border-lime-500 font-semibold">
              Machinery &amp; SMAM Glossary →
            </Link>
          </div>
        </section>

        {/* B2B Exclusive Dealership / Spares Pitch */}
        <section className="p-8 md:p-10 rounded-2xl bg-gradient-to-r from-lime-500 via-lime-400 to-lime-500 text-black shadow-2xl relative overflow-hidden">
          <div className="relative z-10 max-w-3xl">
            <span className="inline-block px-3 py-1 bg-black text-lime-400 text-xs font-black uppercase tracking-wider rounded-md mb-3">
              {isSpareParts ? "Wholesale Spares Supply & Workshop MOQ" : "Commercial Dealership Opportunity"}
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-black leading-tight">
              {isSpareParts ? (
                <>Stock OEM Spare Parts for Your Workshop in {locationName}</>
              ) : (
                <>Establish the Authorized KrishiGears Showroom in {locationName}</>
              )}
            </h2>
            <p className="text-black/85 text-sm sm:text-base font-medium mt-3 leading-relaxed">
              {isSpareParts ? (
                <>Are you a farm machinery mechanic, service center, or retail spare parts shop in {locationName}? Get direct factory pricing, mixed-carton minimum orders starting from ₹15,000, and verified supplier dispatch coordination with 100% GST input tax credit.</>
              ) : (
                <>We are actively appointing machinery dealers, spare parts retailers, and service stockists in {locationName} and surrounding tehsils. Benefit from wholesale pricing, protected territory margins, and order-per-sale spare parts procurement support.</>
              )}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/bulk-order"
                className="px-6 py-3 bg-black hover:bg-zinc-900 text-lime-400 font-bold text-xs uppercase tracking-wider rounded-lg transition-all"
              >
                {isSpareParts ? "Inquire Bulk Spares MOQ" : `Apply as Dealer in ${locationName}`}
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-white/90 hover:bg-white text-black font-bold text-xs uppercase tracking-wider rounded-lg transition-all"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Localized FAQ Accordion */}
        <section className="bg-zinc-950 border border-zinc-800 p-8 rounded-2xl shadow-xl space-y-6">
          <h2 className="font-display font-bold text-2xl text-white">
            Frequently Asked Questions - {locationName}
          </h2>
          <div className="space-y-4">
            <details className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 cursor-pointer group">
              <summary className="font-bold text-zinc-200 group-hover:text-lime-400 transition-colors list-none flex justify-between items-center text-sm">
                <span>Where can I buy original KrishiGears machinery and spare parts in {locationName}?</span>
                <span className="text-lime-400 font-mono text-lg">+</span>
              </summary>
              <p className="text-zinc-400 text-xs sm:text-sm mt-3 pt-3 border-t border-zinc-800/80 leading-relaxed">
                Genuine equipment and fitment-checked spares are supplied for commercial enquiries in {locationName}. KrishiGears holds no stock; machinery and parts are procured per sale from verified OEM suppliers and dispatched directly with GST e-way bills.
              </p>
            </details>

            <details className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 cursor-pointer group">
              <summary className="font-bold text-zinc-200 group-hover:text-lime-400 transition-colors list-none flex justify-between items-center text-sm">
                <span>What is the dispatch delivery timeframe for {locationName}?</span>
                <span className="text-lime-400 font-mono text-lg">+</span>
              </summary>
              <p className="text-zinc-400 text-xs sm:text-sm mt-3 pt-3 border-t border-zinc-800/80 leading-relaxed">
                KrishiGears coordinates dispatch per confirmed sale. Availability and transit schedules require confirmation prior to order placement; delivery timeframes depend on destination freight transport transit.
              </p>
            </details>

            <details className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 cursor-pointer group">
              <summary className="font-bold text-zinc-200 group-hover:text-lime-400 transition-colors list-none flex justify-between items-center text-sm">
                <span>Is financing or subsidy support available for farmers in {data.state}?</span>
                <span className="text-lime-400 font-mono text-lg">+</span>
              </summary>
              <p className="text-zinc-400 text-xs sm:text-sm mt-3 pt-3 border-t border-zinc-800/80 leading-relaxed">
                Yes. Eligible farmers can apply through {subsidyData.portalName}. Our dealer network provides official test compliance certificates and commercial quotations for subsidy approval.
              </p>
            </details>
          </div>
        </section>

        {/* Cross-Category Sibling Silo Linking */}
        <section className="bg-zinc-950 border border-zinc-800 p-8 rounded-2xl shadow-xl">
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-zinc-800 flex-wrap gap-2">
            <h3 className="font-display font-bold text-lg text-white">
              All Equipment Categories in {locationName}
            </h3>
            {!isIndia && data.state && (
              <Link 
                href={`/dealer/${toLocationSlug(data.state)}`} 
                className="text-xs text-lime-400 hover:underline"
              >
                View {data.state} State Hub →
              </Link>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {Object.entries(CATEGORIES).map(([catKey, catVal]) => {
              const isCurrent = catKey === categorySlug;
              const Icon = catVal.icon;
              return (
                <Link
                  key={catKey}
                  href={`/${catKey}-in-${locationSlug}`}
                  className={`p-4 rounded-xl border flex items-center justify-between transition-all ${
                    isCurrent
                      ? 'bg-lime-500/10 border-lime-500/60 text-lime-400 font-bold'
                      : 'bg-zinc-900/50 hover:bg-zinc-900 border-zinc-800/80 hover:border-lime-500/40 text-zinc-300 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`h-5 w-5 shrink-0 ${isCurrent ? 'text-lime-400' : 'text-zinc-500'}`} />
                    <span className="text-xs sm:text-sm font-medium">{catVal.name}</span>
                  </div>
                  <span className="text-xs text-zinc-500">→</span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Nearby District Internal Silo Linking */}
        <section className="bg-zinc-950 border border-zinc-800 p-8 rounded-2xl shadow-xl">
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-zinc-800">
            <h3 className="font-display font-bold text-lg text-white">
              Explore {category.name} in Neighboring Districts of {data.state}
            </h3>
            <Link href="/locations" className="text-xs text-lime-400 hover:underline">
              View All 740 Districts →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {nearbyDistricts.map(([distName]) => (
              <Link 
                key={distName}
                href={`/${categorySlug}-in-${toLocationSlug(distName)}`}
                className="p-3 rounded-lg bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800/80 hover:border-lime-500/40 text-xs text-zinc-300 hover:text-lime-400 transition-all truncate"
              >
                {category.name} in {distName}
              </Link>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
