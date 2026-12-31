const fs = require('fs');
const path = require('path');

const locs = require('./frontend/src/data/locations.json');
const equipmentEnquiries = require('./frontend/src/data/equipmentEnquiries.json');
const productBrochures = require('./frontend/src/data/productBrochures.json');
const SITE_URL = 'https://krishigears.com';

const rangeBrochureFiles = [
  'krishigears-complete-catalog-2026.pdf',
  'kg-tr15d-portable-chain-trencher.pdf',
  'food-dehydrators-range.pdf',
  'krishigears-food-dehydrator-cookbook-2026.pdf',
  'power-weeders-centre-rotary-range.pdf',
  'vardhman-crop-reapers.pdf',
  'x1-diesel-back-rotary-weeders.pdf',
  'x1-brush-cutters.pdf',
  'earth-augers-and-land-tools.pdf',
  'x1-chainsaws-and-tea-harvesters.pdf',
  'x1-wood-chippers-and-chaff-cutters.pdf',
  'material-handling-equipment.pdf',
  'x1-sprayers-and-htp-pumps.pdf',
  'x1-water-pumps-and-pressure-washers.pdf',
  'food-processing-machinery-kg-fp.pdf',
];

// Sole sitemap generator: npm prebuild and the legacy Python entrypoint use this file.
const staticRoutes = [
  { path: '', prio: '1.0', freq: 'daily' },
  { path: '/about', prio: '0.8', freq: 'monthly' },
  { path: '/dealer-network', prio: '0.9', freq: 'weekly' },
  { path: '/become-a-dealer', prio: '0.9', freq: 'weekly' },
  { path: '/bulk-order', prio: '0.9', freq: 'weekly' },
  { path: '/agricultural-drones', prio: '0.85', freq: 'weekly' },
  { path: '/products', prio: '0.9', freq: 'weekly' },
  { path: '/locations', prio: '0.8', freq: 'weekly' },
  { path: '/warranty-and-support', prio: '0.8', freq: 'monthly' },
  { path: '/brochures', prio: '0.85', freq: 'monthly' },
  { path: '/blog', prio: '0.8', freq: 'weekly' },
  { path: '/glossary', prio: '0.85', freq: 'weekly' },
  { path: '/contact', prio: '0.8', freq: 'monthly' },
  { path: '/service', prio: '0.85', freq: 'weekly' },
  { path: '/service/power-weeder-repair-service-in-jaipur', prio: '0.8', freq: 'weekly' },
  { path: '/spare-parts', prio: '0.95', freq: 'daily' },
  { path: '/spare-parts/168f-170f-gx35-fitment-guide', prio: '0.9', freq: 'weekly' },
  { path: '/spare-parts/186f', prio: '0.9', freq: 'weekly' },
  { path: '/spare-parts/170f', prio: '0.9', freq: 'weekly' },
  { path: '/spare-parts/gx35', prio: '0.9', freq: 'weekly' },
  { path: '/spare-parts/52cc', prio: '0.9', freq: 'weekly' },
  { path: '/spare-parts/63cc', prio: '0.9', freq: 'weekly' },
  { path: '/spare-parts/htp30', prio: '0.9', freq: 'weekly' },
  { path: '/compare', prio: '0.9', freq: 'weekly' },
  { path: '/compare/balwaan-power-weeder-alternative', prio: '0.9', freq: 'weekly' },
  { path: '/compare/neptune-power-sprayer-alternative', prio: '0.9', freq: 'weekly' },
  { path: '/compare/balwaan-earth-auger-alternative', prio: '0.9', freq: 'weekly' },
  { path: '/compare/balwaan-brush-cutter-alternative', prio: '0.9', freq: 'weekly' },
  { path: '/compare/kisankraft-power-weeder-alternative', prio: '0.9', freq: 'weekly' },
  { path: '/compare/neptune-tiller-brush-cutter-alternative', prio: '0.9', freq: 'weekly' },
  { path: '/compare/commercial-dehydrator-vs-solar-dryer', prio: '0.9', freq: 'weekly' },
  { path: '/compare/chain-trencher-vs-jcb-manual-digging', prio: '0.9', freq: 'weekly' },
  { path: '/power-weeder-spare-parts-in-india', prio: '0.9', freq: 'weekly' },
  { path: '/power-weeders-in-india', prio: '0.9', freq: 'weekly' }
];

const { PRODUCTS } = require('./frontend/src/data/catalog.js');
const products = Array.from(new Set(PRODUCTS.map(p => p.slug)));

const categories = [
  'power-weeders',
  'power-weeder-spare-parts',
  'commercial-contractor-fleet',
  'earth-augers',
  'crop-reapers',
  'brush-cutters',
  'lawn-mowers',
  'farm-machinery',
  ...equipmentEnquiries.map(({ slug }) => slug)
];

const states = [
  'andhra-pradesh', 'assam', 'bihar', 'chhattisgarh', 'goa', 'gujarat',
  'haryana', 'himachal-pradesh', 'jharkhand', 'karnataka', 'kerala',
  'madhya-pradesh', 'maharashtra', 'odisha', 'punjab', 'rajasthan',
  'tamil-nadu', 'telangana', 'uttar-pradesh', 'uttarakhand', 'west-bengal'
];

const blogPostsContent = fs.readFileSync(path.join(__dirname, 'frontend/src/data/blogPosts.ts'), 'utf-8');
const blogMatches = [...blogPostsContent.matchAll(/"([a-z0-9\-]+)": \{/g)];
const blogSlugs = Array.from(new Set(blogMatches.map(m => m[1])));

const geoCategories = [
  'power-weeders',
  'power-weeder-spare-parts',
  'brush-cutters',
  'earth-augers'
];

let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

staticRoutes.forEach(r => {
  xml += `  <url><loc>${SITE_URL}${r.path}</loc><changefreq>${r.freq}</changefreq><priority>${r.prio}</priority></url>\n`;
});

products.forEach(p => {
  xml += `  <url><loc>${SITE_URL}/products/${p}</loc><changefreq>weekly</changefreq><priority>0.9</priority></url>\n`;
});

categories.forEach(c => {
  xml += `  <url><loc>${SITE_URL}/products/category/${c}</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>\n`;
});

states.forEach(s => {
  xml += `  <url><loc>${SITE_URL}/dealer/${s}</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>\n`;
});

blogSlugs.forEach(b => {
  xml += `  <url><loc>${SITE_URL}/blog/${b}</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>\n`;
});

let geoCount = 0;
Object.keys(locs).forEach(name => {
  if (name === 'India') return;
  const slug = name
    .toLowerCase()
    .replace(/&amp;/g, 'and')
    .replace(/&/g, 'and')
    .replace(/ /g, '-')
    .replace(/[()]/g, '')
    .replace(/-+/g, '-');
  geoCategories.forEach(cat => {
    xml += `  <url><loc>${SITE_URL}/${cat}-in-${slug}</loc><changefreq>weekly</changefreq><priority>0.7</priority></url>\n`;
    geoCount++;
  });
});

rangeBrochureFiles.forEach(file => {
  xml += `  <url><loc>${SITE_URL}/brochures/${file}</loc><changefreq>monthly</changefreq><priority>0.75</priority></url>\n`;
});

const productBrochureSlugs = Object.keys(productBrochures.sizes_kb || {}).sort();
productBrochureSlugs.forEach(slug => {
  xml += `  <url><loc>${SITE_URL}/brochures/products/${slug}.pdf</loc><changefreq>monthly</changefreq><priority>0.6</priority></url>\n`;
});

xml += '</urlset>\n';

const outPath = path.join(__dirname, 'frontend/public/sitemap.xml');
fs.writeFileSync(outPath, xml);
console.log(`Generated sitemap with ${staticRoutes.length + products.length + categories.length + states.length + blogSlugs.length + geoCount + rangeBrochureFiles.length + productBrochureSlugs.length} URLs to ${outPath}`);
