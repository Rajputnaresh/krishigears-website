// Generic engine-code spare parts hubs (brand-first generic compatibility policy).
// Zero wholesale/cost pricing; B2C retail estimates live on farmingtools.in.

export const ENGINE_CODE_PAGES = [
  {
    slug: "186f",
    code: "186F",
    familyLabel: "173F / 178F / 186F Diesel Weeder",
    shortLabel: "186F Diesel",
    title: "186F Diesel Weeder Spare Parts",
    h1: "186F / 178F / 173F Diesel Weeder Spare Parts",
    metaDescription:
      "Search 211 diesel weeder engine spares across 173F, 178F and 186F families. Verified clean photos, assembly diagrams, maintenance kits and B2B RFQ desk.",
    summary:
      "Universal aftermarket engine and chassis spares grouped across the air-cooled diesel power weeder family (173F, 178F and 186F). Always match crankcase, injector nozzle and crankshaft spline against your old part before ordering.",
    diagramModel: "KG-186-BR",
    retailQuery: "186F",
    directoryQuery: "diesel",
    compatibleModels: ["KG-186-BR", "KG-188D", "KG-1350"],
    sectionIndices: [2],
    engineCodes: ["186F", "178F", "173F"],
    nameRegex: "\\b(186F?A?|178F?A?|173F?A?)\\b",
    kits: [
      {
        sku: "KG-KIT-186-50HR",
        ivl: "50-Hr",
        title: "186F Diesel Weeder — 50-Hr Service Kit",
        items: "Air filter element, valve oil seal, recoil handle, gasket",
      },
      {
        sku: "KG-KIT-186-OVERHAUL",
        ivl: "100-Hr / Overhaul",
        title: "186F Diesel Weeder — Overhaul Kit",
        items: "186FA fuel injector, recoil starter, air element, gasket, piston ring",
      },
    ],
    specs: [
      { check: "Engine Cooling & Fuel", value: "Air-cooled 4-stroke single-cylinder direct-injection diesel (173F / 178F / 186F)" },
      { check: "Before Ordering Crank / Piston", value: "Confirm engine plate stamp (173F vs 178F vs 186FA) — bore and gudgeon pin differ across families" },
      { check: "Fuel Injection Check", value: "Share nozzle code, plunger diameter and high-pressure pipe flange photo" },
      { check: "PTO / Gearbox Fitment", value: "Verify output shaft spline count, oil seal OD/ID/width (mm) and clutch housing pattern" },
    ],
    faqs: [
      {
        q: "Are 173F, 178F and 186F diesel weeder parts interchangeable?",
        a: "No — only select chassis, cable and filter items overlap. Pistons, rings, injectors, cylinder heads and crankcases vary by displacement (173F vs 178F vs 186FA). Send your engine nameplate and part measurement on WhatsApp before confirming an order.",
      },
      {
        q: "Are these genuine OEM parts from a third-party tractor brand?",
        a: "No. KrishiGears supplies universal and aftermarket spares strictly under generic engine-code identity (173F / 178F / 186F). We never mislabel universal spares as another company's OEM part.",
      },
      {
        q: "Where can I check single-piece retail prices?",
        a: "This B2B page is quote-only for dealers, workshops, FPOs and bulk orders. Single-unit farmer retail estimates are listed on FarmingTools.in.",
      },
    ],
  },
  {
    slug: "170f",
    code: "170F",
    familyLabel: "170F / 168F Petrol Engine",
    shortLabel: "170F Petrol",
    title: "170F & 168F Petrol Engine Spares",
    h1: "170F / 168F Petrol Weeder & Pump Spare Parts",
    metaDescription:
      "121 generic 170F and 168F petrol engine spares for weeders and water pumps: carburetors, recoil starters, spark plugs, gaskets and 50-hr service kits.",
    summary:
      "Generic OHV petrol engine spares spanning 168F and 170F power weeders, tillers and water pumps. Verify carburetor throttle linkage, shaft keyway/taper and recoil bolt pattern on your existing engine.",
    diagramModel: "KG-7500",
    retailQuery: "170F",
    directoryQuery: "170F",
    compatibleModels: ["KG-7500", "KG-750", "KG-WP30"],
    sectionIndices: [7],
    engineCodes: ["170F", "168F"],
    nameRegex: "\\b(170F|168F)\\b",
    kits: [
      {
        sku: "KG-KIT-170-50HR",
        ivl: "50-Hr",
        title: "170F Petrol Weeder — 50-Hr Service Kit",
        items: "Oil-bath air element, spark plug, gasket, crankcase seal, rope",
      },
    ],
    specs: [
      { check: "Engine Platform", value: "Air-cooled 4-stroke OHV petrol (168F 196cc / 170F 212cc family)" },
      { check: "Carburetor Verification", value: "Confirm manual choke vs lever type, bolt spacing (center-to-center mm) and fuel sediment bowl" },
      { check: "Recoil Starter", value: "Check pawl type (metal flat vs round pin) and 6-bolt fan-cover diameter" },
      { check: "Water Pump vs Weeder PTO", value: "Keyway straight shaft, tapered shaft or threaded impeller shaft — verify before dispatch" },
    ],
    faqs: [
      {
        q: "Does a 170F carburetor fit a 168F petrol engine?",
        a: "Many 168F and 170F carburetors share mounting studs, but jet sizing, choke lever geometry and governor linkage vary between weeders and water pumps. Send a clear top and flange photo for verification.",
      },
      {
        q: "What is inside the KG-KIT-170-50HR service kit?",
        a: "It bundles an oil-bath air element, spark plug, gasket, crankcase seal and recoil rope for routine 50-hour maintenance on 170F petrol weeders.",
      },
      {
        q: "How does KrishiGears confirm wholesale pricing and freight?",
        a: "Submit the part codes from this table via WhatsApp RFQ with your 6-digit pincode and quantity. We confirm live availability, GST invoice terms, freight and dispatch lead time on your written quotation.",
      },
    ],
  },
  {
    slug: "gx35",
    code: "GX35",
    familyLabel: "GX35 / GX50 4-Stroke Brush Cutter",
    shortLabel: "GX35 4-Stroke",
    title: "GX35 & GX50 Brush Cutter Spares",
    h1: "GX35 / GX50 4-Stroke Brush Cutter Spare Parts",
    metaDescription:
      "Generic compatible GX35 and GX50 4-stroke brush cutter spares: recoil starters, handles, carburetors, clutches and 26mm/28mm shaft fittings.",
    summary:
      "Universal aftermarket spare parts compatible with GX35 and GX50 4-stroke sidepack/backpack brush cutters. Confirm shaft outer diameter (26mm vs 28mm) and inner spline tooth count (7T vs 9T) before ordering.",
    diagramModel: "KG-GX35",
    retailQuery: "GX35",
    directoryQuery: "GX35",
    compatibleModels: ["KG-GX35", "KG-GX50"],
    sectionIndices: [],
    engineCodes: ["GX35", "GX50", "GX160"],
    nameRegex: "\\bGX\\s*-?\\s*(35|50|160)\\b",
    kits: [],
    specs: [
      { check: "Engine Architecture", value: "4-stroke OHC / petrol brush cutter class (GX35 / GX50 generic compatible)" },
      { check: "Outer Tube Diameter", value: "Measure aluminum boom tube OD with caliper (26mm or 28mm)" },
      { check: "Drive Shaft Splines", value: "Count inner steel shaft teeth (commonly 9T; some imported booms use 7T or square)" },
      { check: "Throttle & Clutch Housing", value: "Confirm right-handle switch plug pins and 4-bolt clutch drum spacing" },
    ],
    faqs: [
      {
        q: "Are these generic GX35 spares Honda factory OEM?",
        a: "No — parts listed on this directory are universal aftermarket replacements indexed by GX35 / GX50 dimensional compatibility. For genuine Honda-powered complete machines, check our product specifications page.",
      },
      {
        q: "How do I choose between a 26mm and 28mm gear case?",
        a: "Wrap a caliper or ruler around the aluminum boom pipe just above the gearbox clamp and count teeth on the removed drive rod. Matching both OD (26mm or 28mm) and spline count (9T/7T) prevents fitment failure.",
      },
      {
        q: "Can workshops order mixed GX35 and 52cc parts in one carton?",
        a: "Yes — KrishiGears accepts mixed-carton B2B RFQ lists combining GX35, GX50 and 52cc brush cutter consumables on one GST invoice.",
      },
    ],
  },
  {
    slug: "52cc",
    code: "52cc",
    familyLabel: "52cc / 43cc 2-Stroke Brush Cutter",
    shortLabel: "52cc 2-Stroke",
    title: "52cc Brush Cutter Spare Parts",
    h1: "52cc 2-Stroke Brush Cutter Spare Parts & Shafts",
    metaDescription:
      "Over 200 generic 52cc brush cutter spare parts: 28mm 9T gear cases, clutches, recoil starters, carburetors, trimmers and 80T TCT blades for B2B supply.",
    summary:
      "High-velocity wear spares for 2-stroke brush cutters including 26mm/28mm gear heads, clutch shoes, easy-start recoils, primer bulbs, tap-and-go spools and 80T TCT harvesting blades.",
    diagramModel: "KG-BC520",
    retailQuery: "52cc",
    directoryQuery: "brush",
    compatibleModels: ["KG-BC520"],
    sectionIndices: [1],
    engineCodes: ["TU26"],
    excludeEngineCodes: ["GX35", "GX50", "GX160"],
    excludeNameRegex: "\\bGX\\s*-?\\s*(35|50|160)\\b",
    kits: [
      {
        sku: "KG-KIT-BC520-SERVICE",
        ivl: "Seasonal",
        title: "52cc Brush Cutter — Seasonal Kit",
        items: "Air filter complete, easy recoil starter, primer bulb, 80T TCT blade",
      },
    ],
    specs: [
      { check: "Shaft Tube & Spline", value: "Commonly 28mm 9T heavy duty or 26mm 9T standard — verify before ordering gear case/connector" },
      { check: "Clutch & Drum", value: "Match 2-shoe vs 3-shoe spring clutch OD and 9T/7T bell housing" },
      { check: "Recoil Starter", value: "Standard single-spring vs easy-start dual-spring starter — pawls must match flywheel cup" },
      { check: "Blade Bore", value: "Standard 25.4mm (1-inch) arbor bore for 3T, 40T and 80T TCT crop blades" },
    ],
    faqs: [
      {
        q: "Does an 80T TCT blade fit both 52cc and GX35 brush cutters?",
        a: "Yes when the gearbox arbor flange is 25.4mm (1 inch) and the nut/washer guard set is tightened cleanly. Verify flange shoulder diameter before field operation.",
      },
      {
        q: "What is the minimum order for dealers and workshops?",
        a: "We quote mixed-carton wholesale RFQs with no forced single-SKU case lock. Share your exact part codes and quantities on WhatsApp for GST quotation.",
      },
      {
        q: "How do I avoid ordering the wrong recoil starter?",
        a: "Count the 4 mounting screw centers and photograph the back of the starter showing metal/nylon pawls and engagement teeth.",
      },
    ],
  },
  {
    slug: "63cc",
    code: "63cc",
    familyLabel: "63cc Earth Auger & Mini Tiller",
    shortLabel: "63cc Auger",
    title: "63cc Earth Auger & Tiller Spares",
    h1: "63cc Earth Auger & Mini Tiller Spare Parts",
    metaDescription:
      "75 generic 63cc earth auger and mini tiller spares: recoil starters, gearboxes, carburetors, clutches, needle bearings, bits and 20mm clevis pins.",
    summary:
      "Universal replacement parts covering 63cc 2-stroke earth augers, vertical earthing rigs and mini tillers, including gearboxes, crankcases, clevis pin sets, bit couplings and carburetors.",
    diagramModel: "KG-EA63",
    retailQuery: "63cc",
    directoryQuery: "auger",
    compatibleModels: ["KG-EA63", "KG-EA70", "KG-EEA700"],
    sectionIndices: [12, 16],
    engineCodes: [],
    nameRegex: "\\b63\\s*CC\\b",
    kits: [
      {
        sku: "KG-KIT-EA63-SERVICE",
        ivl: "Seasonal",
        title: "63cc Earth Auger — Seasonal Kit",
        items: "63cc recoil starter, carburetor, clutch, needle bearing",
      },
    ],
    specs: [
      { check: "Output Pin Shaft", value: "Verify 20mm round auger shaft with clevis/lock pin hole spacing before ordering bits or pins" },
      { check: "Gearbox Type", value: "Earth auger planetary/reduction boxes vary (Type 1 vs Type 2) — send housing bolt photo" },
      { check: "Clutch & Bearing", value: "Confirm clutch diameter (mm), spring layout and drive-shaft needle bearing ID" },
      { check: "Bit Blades & Pilots", value: "Match single-spiral vs double-spiral flighting diameter (4\", 6\", 8\", 10\", 12\")" },
    ],
    faqs: [
      {
        q: "Are KG-EA63 and KG-EA70 auger bits interchangeable?",
        a: "Bits and clevis pin sets fit across models that share the same 20mm output shaft bore and pin hole offset. Verify shaft diameter and pin distance before ordering.",
      },
      {
        q: "Why are Type 1 and Type 2 gearboxes listed separately?",
        a: "Different factory batches use distinct mounting flanges and internal gear ratios. Sending a bottom-plate photo prevents wrong gearbox dispatches.",
      },
      {
        q: "Where can contractors order single-piece auger spares online?",
        a: "Single-unit retail prices are published on FarmingTools.in, while multi-unit EPC, fencing and nursery contractor RFQs are quoted directly on WhatsApp.",
      },
    ],
  },
  {
    slug: "htp30",
    code: "HTP30",
    familyLabel: "HTP 22 / 30 / 50 Sprayer Pump",
    shortLabel: "HTP 30 Pump",
    title: "HTP 30 Sprayer Pump Spare Parts",
    h1: "HTP 22 / 30 / 50 Power Sprayer Pump Spare Parts",
    metaDescription:
      "61 generic HTP power sprayer pump spares: piston seals, gland washers, control valves, valve assemblies, oil glasses and overhaul seal kits for B2B desks.",
    summary:
      "Triplex plunger pump wear parts covering HTP 22, 30, 50 and 80 series agricultural power sprayers — valve assemblies, brass gland washers, oil seals, regulator valves and overhaul kits.",
    diagramModel: "KG-PSK30",
    retailQuery: "HTP",
    directoryQuery: "HTP",
    compatibleModels: ["KG-PSK30"],
    sectionIndices: [8],
    engineCodes: [],
    nameRegex: "\\bHTP\\b",
    kits: [
      {
        sku: "KG-KIT-HTP30-OVERHAUL",
        ivl: "Overhaul",
        title: "30mm HTP Sprayer — Seal & Valve Kit",
        items: "Valve assy, washer, piston/crank oil seals, grease ring, oil glass",
      },
    ],
    specs: [
      { check: "Plunger Size", value: "Measure stainless plunger OD with caliper (22mm vs 30mm vs 50mm/80mm) — seals are size-specific" },
      { check: "Control / Relief Valve", value: "Check inlet/return thread size and bypass hose barb diameter" },
      { check: "Valve Seat & Spring", value: "Replace suction and delivery valve assemblies in matched sets to hold steady bar pressure" },
      { check: "Crankcase Oil Glass", value: "Confirm sight-glass thread pitch and drain oil if milky before restarting" },
    ],
    faqs: [
      {
        q: "Do 22HTP seals fit an HTP 30 sprayer pump?",
        a: "No. Gland washers, grease rings, V-packings and ceramic/steel plungers are sized specifically to 22mm, 30mm or 50mm/80mm pump heads.",
      },
      {
        q: "What causes sudden pressure drop in an HTP 30 pump?",
        a: "Most pressure loss comes from worn suction/delivery valve seats, torn gland washers, air leaks on the intake line or a sticking bypass regulator valve.",
      },
      {
        q: "Can orchard FPOs buy overhaul kits in bulk?",
        a: "Yes — request a wholesale GST quotation for KG-KIT-HTP30-OVERHAUL or mixed HTP/spray-gun cartons via WhatsApp with your pincode.",
      },
    ],
  },
];

export const ENGINE_CODE_MAP = Object.fromEntries(
  ENGINE_CODE_PAGES.map((p) => [p.slug, p])
);

export function filterEngineRows(spec, rows) {
  const incRe = spec.nameRegex ? new RegExp(spec.nameRegex, "i") : null;
  const excRe = spec.excludeNameRegex ? new RegExp(spec.excludeNameRegex, "i") : null;
  const secSet = new Set(spec.sectionIndices || []);
  const engSet = new Set(spec.engineCodes || []);
  const excEngSet = new Set(spec.excludeEngineCodes || []);

  return (rows || []).filter((r) => {
    const name = String(r.n || "");
    const ec = r.e && r.e.engine_code ? String(r.e.engine_code) : "";
    if (excEngSet.has(ec)) return false;
    if (excRe && excRe.test(name)) return false;
    if (secSet.has(r.g)) return true;
    if (ec && engSet.has(ec)) return true;
    if (incRe && incRe.test(name)) return true;
    return false;
  });
}
