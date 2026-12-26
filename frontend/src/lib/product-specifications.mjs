// Catalog values only: do not infer transmission or dimensions from model numbers.
export function getProductGSTRate(product) {
  if (!product) return 5;
  if (typeof product.gst === "number") return product.gst;

  const cat = product.category || "";
  const name = (product.name || "").toLowerCase();

  // Agricultural machinery under HSN 8432 / 8433: 5% GST
  if (cat === "power-weeders" || cat === "lawn-mowers" || cat === "crop-reapers") {
    return 5;
  }

  // Handheld mechanical tools with self-contained motor under HSN 8467: 18% GST
  if (cat === "brush-cutters") {
    return 18;
  }

  // Farm machinery: earth augers, chain saws, sprayers (HSN 8467 / 8424): 18% GST
  if (cat === "farm-machinery") {
    return 18;
  }

  // Spare parts: rotary blades / tines (HSN 8432 90) at 5%; engine components (HSN 8409) at 18%
  if (cat === "power-weeder-spare-parts") {
    if (name.includes("blade") || name.includes("tine") || name.includes("rotary")) {
      return 5;
    }
    return 18;
  }

  return 5;
}

export function productSpecifications(product) {
  const specs = { ...product.specs };
  if (!specs["Rotary type"]) {
    const rotary = product.name?.match(/\b(front|back|rear)[ -]rotary\b/i);
    if (rotary) specs["Rotary type"] = `${rotary[1].toLowerCase() === "front" ? "Front" : "Back"} rotary`;
  }
  const labels = { engine: "Engine", fuel: "Fuel", power: "Power", displacement: "Displacement", transmission: "Transmission", "rotary type": "Rotary type", "tilling width": "Tilling Width", "working width": "Working Width", "tilling depth": "Tilling Depth", "working depth": "Working Depth" };
  return Object.entries(specs)
    .filter(([, value]) => value !== null && value !== undefined && String(value).trim() !== "")
    .map(([key, value]) => {
      const name = key.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/_/g, " ");
      return ({
      "@type": "PropertyValue",
      name: labels[name.toLowerCase()] || name,
      value: String(value),
    }); });
}

export const POWER_WEEDER_FAQS = [
  { question: "How should I compare power weeder specifications?", answer: "Compare engine fuel, rated power in HP, displacement in cc, transmission, rotary position, tilling width and tilling depth for the exact model. HP describes engine power; cc describes engine displacement and is not a power rating. Missing specifications need supplier confirmation." },
  { question: "What do tilling width and tilling depth mean?", answer: "Tilling width is the soil-working span in one pass. Tilling depth is how far the tines work below the soil surface. Both depend on the fitted blades, adjustment and soil conditions; confirm the configuration and units before ordering." },
  { question: "What is the difference between front and back rotary weeders?", answer: "Front and back rotary describe the position of the soil-working rotor relative to the machine wheels. Rotary position does not identify the transmission type. Confirm both separately for the exact model." },
  { question: "Does a backward-rotary weeder always have counter-rotating tines?", answer: "No. Rear or back rotary describes where the rotor is mounted. The direction of tine rotation is a separate specification. Ask for a model-specific manual or demonstration to confirm both." },
  { question: "Are power weeders in stock and eligible for subsidies?", answer: "KrishiGears holds no stock: machines are ordered from suppliers per sale. Price, availability, dispatch timing and attachments require a supplier-confirmed quotation. Subsidy eligibility depends on the exact model, approved test documentation and current state scheme; it is not guaranteed." },
];

// These marketing assertions lack model-specific evidence in the catalogue.
// Keep technical specification values unchanged; omit claims from marketing lists.
export function productCopyItems(items = []) {
  return items.filter(item => !/FMTTI|SRFMTTI|ISO\s*9001|certif|guarante|in stock|stocked|spare parts availability|dispatch|warehouse|godown|24.?48/i.test(item));
}

export const CATEGORY_FAQS = {
  "power-weeders": [
    {
      question: "What is the wholesale power weeder price in India?",
      answer: "Wholesale dealer prices for commercial power weeders range between ₹18,000 to ₹48,000 depending on engine power (7HP petrol vs 9HP/10HP diesel), transmission type (direct gear-driven vs belt-driven), and included rotor sets. Contact our sales desk for volume container pricing."
    },
    {
      question: "Are KrishiGears power weeders eligible for DBT agriculture subsidy?",
      answer: "Subsidy eligibility depends on the exact model, valid test reports where required, and current state SMAM / DBT agriculture norms (such as e-Krishi Yantra Anudan, MahaDBT, RajKisan Sathi, or UP Darpan). Request a quotation so we can share model-specific documentation, HSN codes, and GST tax invoice terms."
    },
    {
      question: "What is the minimum order quantity (MOQ) for machinery dealers?",
      answer: "Dealer trial and onboarding orders typically start from 2 units per order, with bulk pricing tiers confirmed per model and delivery PIN code upon quotation review."
    },
    {
      question: "How fast can spare parts be delivered to remote districts?",
      answer: "KrishiGears holds no warehouse stock; replacement spare parts are procured per confirmed order from vetted component suppliers. Dispatch timing, carrier options, and transit estimates are confirmed in your quotation."
    }
  ],
  "lawn-mowers": [
    {
      question: "What is the difference between rotary and roller commercial lawn mowers?",
      answer: "Rotary lawn mowers use a high-speed horizontal spinning blade suitable for uneven terrain, farmhouses, and tough grass. Roller lawn mowers feature a front/rear steel roller with a cylinder reel, creating manicured stripes and precise low-cut turf for sports facilities, golf greens, and resort estates."
    },
    {
      question: "What power options are available for KrishiGears commercial lawn mowers?",
      answer: "We supply 140cc–225cc OHV 4-stroke petrol self-propelled walk-behind mowers, heavy-duty 5HP to 15HP diesel roller mowers, and zero-emission corded electric mowers for institutional campuses."
    },
    {
      question: "Are replacement blades and cutting cylinders available?",
      answer: "Yes. High-carbon rotary blades, bedknife blades, cylinder reels, throttle cables, and drive belts are procured per verified order after confirming model and shaft measurements."
    },
    {
      question: "What are the dealer margins and warranty for commercial mowers?",
      answer: "Dealers receive protected 15% to 25% margins on commercial lawn mowers with a 12-month manufacturer warranty on the engine and primary chassis."
    }
  ],
  "brush-cutters": [
    {
      question: "Which brush cutter model is best suited for crop harvesting (Wheat & Paddy)?",
      answer: "For cereal crop harvesting, 43cc/52cc 2-stroke or 35cc/50cc 4-stroke backpack (BP) brush cutters paired with an 80T tungsten carbide-tipped (TCT) blade and crop collection guard baffle are recommended. They allow upright harvesting with zero grain scattering."
    },
    {
      question: "What is the difference between 2-stroke and 4-stroke brush cutters?",
      answer: "2-stroke models deliver high power-to-weight ratio and high RPM at an economical price point, requiring a 1:25 2T oil-petrol premix. 4-stroke models run on pure petrol, produce lower noise and vibrations, offer higher fuel efficiency, and generate cleaner emissions for prolonged daily operation."
    },
    {
      question: "Which cutting attachments are interchangeable on KrishiGears brush cutters?",
      answer: "All models feature standard 28mm shaft tubes with 9-spline drive shafts compatible with 2-tooth / 3-tooth brush blades, 80T/100T TCT harvester blades, nylon tap-and-go trimmer heads, weeder tiller attachments, and pole pruners."
    },
    {
      question: "What is the wholesale MOQ and spare parts policy for brush cutters?",
      answer: "Wholesale starter orders typically start from 3 units. Fast-moving spare parts including carburetors, spark plug caps, ignition coils, clutch shoes, and recoil assemblies are procured per verified order with dispatch timing confirmed on your quotation."
    }
  ],
  "crop-reapers": [
    {
      question: "How do baffle crop reapers prevent grain shattering during harvesting?",
      answer: "KrishiGears crop reapers (KG-CR120 and KG-4G120) use a synchronized star-wheel and conveyor baffle mechanism that cuts crop stems cleanly close to the ground and lays them neatly in a continuous windrow to one side, reducing grain loss and easing bundling."
    },
    {
      question: "What is the harvesting speed and coverage of a walking crop reaper?",
      answer: "A self-propelled petrol crop reaper with a 120cm (4-ft) cutter bar harvests standing wheat or paddy efficiently, saving substantial manual harvest labor during tight harvest windows. Output varies with crop density and field layout."
    },
    {
      question: "Can crop reaper attachments be mounted on standard power weeders?",
      answer: "Front-mounted PTO crop reaper attachments can fit compatible 7HP petrol and 9HP diesel power weeders after verifying the PTO spline and mounting plate match your exact machine."
    },
    {
      question: "What maintenance and spares are required for commercial reapers?",
      answer: "Regular lubrication of the cutter bar knife-head and conveyor chains is essential. Replacement serrated knife sections, ledger plates, star wheels, and conveyor belts are procured per verified model order."
    }
  ],
  "commercial-contractor-fleet": [
    {
      question: "What is the best portable chain trencher in India for solar cables and drip irrigation?",
      answer: "The KrishiGears KG-TR15D 15 HP (455cc OHV Diesel, Electric Start with 12V battery) Self-Propelled Portable Chain Trencher on pneumatic tyres is built for solar farm LV DC/AC cable trenching (IS 1255 0.75 m depth), campus/private OFC laying, and HDPE drip mainlines: 120–200×800–1,000 mm (Single Chain ₹3,50,000) or 250–300×500–700 mm (Double Chain ₹3,90,000 retail benchmark)."
    },
    {
      question: "How deep does the KrishiGears KG-EEA700 Solar Earthing Auger drill?",
      answer: "The KrishiGears KG-EEA700 7 HP Deep Earthing Vertical Bore Rig drills clean vertical 4-inch bores up to 20 feet deep using modular 5-ft connecting rods and an upright welded guide tower (₹48,500 retail benchmark), tailored for solar plant and substation earthing."
    },
    {
      question: "What capacities are available in KrishiGears commercial stainless steel food dehydrators?",
      answer: "The KrishiGears KG-FD16 / commercial stainless-steel SUS304 tray dehydrator series offers horizontal convection airflow and digital PID temperature control (30°C–90°C) across multi-tray configurations (12, 16, 24, and 48 trays; pricing confirmed per configuration on quotation)."
    }
  ],
  "earth-augers": [
    {
      question: "What is the difference between standard fence earth augers and the KG-EEA700 deep earthing rig?",
      answer: "Handheld/trolley 52cc–70cc earth augers (KG-EA63, KG-EA70) drill 2.5 to 5 ft pits for saplings and fencing, whereas the KrishiGears KG-EEA700 7 HP vertical guided rig bores up to 20 ft deep for solar, telecom, and electrical earthing (₹48,500 retail benchmark)."
    },
    {
      question: "How do KrishiGears KG-EA63 and KG-EA70 handheld augers compare?",
      answer: "KG-EA63 (63cc, ₹12,490 retail benchmark) suits soft-to-medium loam soils for plantation pits, while KG-EA70 (70cc 3.5 HP, ₹15,400 retail benchmark) delivers higher torque for denser clay and 8–12 inch fence post holes."
    },
    {
      question: "Which earth auger drill bit diameters can be ordered with KrishiGears augers?",
      answer: "We supply double-spiral tungsten carbide earth auger bits in 4-inch (100mm), 6-inch (150mm), 8-inch (200mm), 10-inch, and 12-inch diameters after verifying the standard 20mm shaft and lock-pin fitment."
    },
    {
      question: "How are KrishiGears earth augers and auger bits dispatched and billed?",
      answer: "All earth augers and bits are procured per confirmed B2B or contractor order with compliant GST tax invoices; freight charges and dispatch timelines are confirmed in writing on your quotation."
    }
  ],
  "farm-machinery": [
    {
      question: "What types of commercial farm machinery are supplied by KrishiGears?",
      answer: "Our heavy farm machinery range includes post-hole earth augers (52cc to 68cc trolley & handheld), high-capacity chaff cutters (motorized & engine-driven), 2-inch and 3-inch agricultural water pumps, and commercial chainsaws."
    },
    {
      question: "What hole diameters and depths can KrishiGears earth augers drill?",
      answer: "Our augers support bit diameters of 4, 6, 8, 10, and 12 inches up to depths of 3 feet (extendable to 5 feet with extension rods), ideal for horticulture sapling plantation, fencing posts, and solar panel pole foundations."
    },
    {
      question: "Do you supply farm machinery to FPOs, contractors and government tenders?",
      answer: "Yes. We support Farmer Producer Organizations (FPOs), agribusinesses, and panchayat contractors with formal proforma invoices, GST billing (HSN 8432 / 8436), test documentation, and volume slab pricing."
    },
    {
      question: "What warranty coverage is included on farm machinery?",
      answer: "KrishiGears & authorized-brand machines bought directly from KRISHIGEARS INDIA PRIVATE LIMITED carry a 1-Year Standard Service Warranty (free remote video diagnosis & waived repair labour for 12 months; OEM manufacturing-defect core parts covered back-to-back where approved; wear parts, consumables & two-way warranty freight payable by customer). Generic / unbranded & engine-code items carry no warranty. No 2nd-year or extended warranty plan is offered."
    }
  ],
  "power-weeder-spare-parts": [
    {
      question: "How can agricultural repair workshops and dealers obtain the wholesale spare parts price list?",
      answer: "Authorized mechanics, service centers, and retail shops can request the latest 2026 wholesale spare parts catalog via our WhatsApp counter (+91 60060 78815) or by submitting the online Bulk Order form."
    },
    {
      question: "What is the Minimum Order Quantity (MOQ) for wholesale spare parts?",
      answer: "We offer flexible mixed-carton MOQs starting from ₹15,000, allowing local workshops to stock fast-moving carburetors, recoil starters, Viton seals, and rotary blades without heavy working capital lockup."
    },
    {
      question: "Are KrishiGears replacement spares compatible with other brand power weeders?",
      answer: "Our engine and transmission spares adhere to standard 170F/177F petrol and 173F/186F diesel dimensional tolerances. Due to model variations across market weeders and standard engine families, customers should verify physical dimensions (shaft size, bolt spacing) prior to ordering."
    },
    {
      question: "What are the dispatch and delivery timelines for wholesale spare parts orders?",
      answer: "Spare parts are procured per verified customer order from vetted component suppliers. Dispatch coordination and transit timelines are confirmed upon quotation review, with tracked surface cargo or Speed Post."
    }
  ]
};

export const WARRANTY_FAQS = [
  {
    question: "What does the KrishiGears 1-year agricultural machinery warranty cover?",
    answer: "For KrishiGears and authorized supplier-brand machines bought directly from KRISHIGEARS INDIA PRIVATE LIMITED, the 1-Year Standard Service Warranty covers free remote video diagnostics and waived repair labour for 12 months from the GST invoice date. Manufacturing-defect core parts (e.g., engine block, crankshaft, piston, cylinder head, gearbox casting) are covered strictly back-to-back where approved by the OEM under the model's stated term."
  },
  {
    question: "Are spare parts, blades, chains, and warranty-repair transport covered?",
    answer: "No. Wear parts, consumables (chains, cutters, blades, tines, filters, belts, seals, spark plugs, injectors, carbon brushes, hoses, batteries, tyres, oils), non-OEM-defect parts, local mechanic fees (if chosen), and two-way warranty-repair freight are paid by the customer."
  },
  {
    question: "What if my farm machine arrives damaged in transit?",
    answer: "If genuine physical breakage occurred during transport (not cosmetic crate scuffs or normal wear), KrishiGears dispatches the broken replacement part directly (part-only dispatch; no part or standard courier charge once verified) provided both (1) a pre-dispatch video confirms the unit was intact before shipping and (2) you submit an unedited continuous unboxing video within 48 hours of delivery to +91 60060 78815 clearly showing outer packaging, shipping label/LR, exact breakage, and the engine plate / serial number. Mark visible outer damage on the LR/Bilty before signing."
  },
  {
    question: "Is the booking / token amount refundable if I change my mind?",
    answer: "No. If a buyer cancels due to a change of mind, delays balance payment, or refuses delivery, the booking / token amount is non-refundable. Dispatched machinery is not eligible for change-of-mind returns. This does not apply if KrishiGears cancels or cannot supply the confirmed model, ships the wrong item, or delivers a unit with verified transit damage or DOA defect reported within 48 hours with unboxing video proof. Any excess balance paid over the token amount (less actual freight incurred, if dispatched) is refunded in 5–7 business days via original payment method."
  },
  {
    question: "Do generic or unbranded farming machines carry a warranty?",
    answer: "No. Generic, unbranded, and engine-code spares are sold as-is after pre-dispatch verification, with no warranty."
  },
  {
    question: "Does KrishiGears offer a 2nd-year or Gold Shield extended warranty?",
    answer: "No. KrishiGears does not offer a 2nd-year or Gold Shield extended warranty plan."
  },
  {
    question: "How do I file a warranty claim and what exclusions apply?",
    answer: "WhatsApp your GST invoice #, engine plate / serial number photo, and fault video to +91 60060 78815 (or email support@krishigears.com). First response: 1–2 business days. Remote video triage happens first; physical RMA hub escalation applies only if remote repair fails (customer pays two-way freight; labour waived). Excludes consumables, overloading, impact, dry-running, water/fire/voltage surge, rust, unauthorized disassembly, wrong fuel/oil, incompatible parts, crop loss, downtime, and consequential loss."
  },
  {
    question: "Do you ship spare parts PAN India and provide GST invoices?",
    answer: "Yes. Generic engine-code replacement spare parts are procured per verified order and dispatched across India with official GST invoices (GSTIN: 08AANCK2216L1ZA). Subsidy eligibility depends on the exact machine model and current state DBT/SMAM norms."
  }
];

export const DEALER_FAQS = [
  {
    question: "KrishiGears की Dealership लेने के लिए क्या योग्यता और न्यूनतम निवेश चाहिए?",
    answer: "KrishiGears डीलरशिप के लिए आपके पास वैध GST नंबर, कृषि उपकरण या खाद-बीज/ऑटो पार्ट्स की दुकान और स्थानीय किसानों/FPOs का नेटवर्क होना चाहिए। कोई भारी सिक्योरिटी डिपॉजिट नहीं है। आप केवल 2 मशीनों के न्यूनतम शुरुआती बैच (MOQ: 2 Units) से अपने जिले में डीलरशिप शुरू कर सकते हैं।"
  },
  {
    question: "डीलर मार्जिन और प्रॉफिट शेयरिंग कैसी रहती है?",
    answer: "KrishiGears डीलर्स को मशीनों पर 15% से 25% तक का ग्रॉस मार्जिन और OEM स्पेयर पार्ट्स पर 35% तक का मार्जिन मिलता है। मशीनों के साथ-साथ OEM स्पेयर पार्ट्स और रोटरी ब्लेड अटैचमेंट्स पर साल भर लगातार हाई-मार्जिन रिटर्न रहता है।"
  },
  {
    question: "क्या KrishiGears की मशीनें सरकारी सब्सिडी (SMAM / DBT Agriculture) में मान्य हैं?",
    answer: "सरकारी सब्सिडी की पात्रता विशिष्ट मशीन मॉडल, राज्य कृषि विभाग के नियमों और लागू होने पर आवश्यक परीक्षण दस्तावेज़ों पर निर्भर करती है। कोटेशन के समय मॉडल-विशिष्ट HSN कोड, GST इनवॉइस और उपलब्ध दस्तावेज़ों की जानकारी दी जाती है।"
  },
  {
    question: "स्पेयर पार्ट्स और आफ्टर-सेल्स सपोर्ट कैसे मिलता है?",
    answer: "स्पेयर पार्ट्स ऑर्डर-पर-सेल आधार पर सप्लायर नेटवर्क से समन्वयित किए जाते हैं। डिस्पैच और डिलीवरी समय कोटेशन समीक्षा के बाद पुष्ट किया जाता है। हमारे सर्विस इंजीनियर वीडियो कॉल और ऑन-फील्ड ट्रेनिंग के माध्यम से आपके मैकेनिक को पूरी तकनीकी सहायता देते हैं।"
  }
];

export const BULK_ORDER_FAQS = [
  {
    question: "How can machinery repair shops get the spare parts wholesale price list?",
    answer: "Submit this inquiry form, message our wholesale sales desk directly on WhatsApp at +91 60060 78815, or email sales@krishigears.com. We share the complete 2026 digital Excel/PDF catalog covering 170F/177F petrol and 173F/186F diesel components."
  },
  {
    question: "What payment terms and GST invoicing are provided?",
    answer: "All consignments are billed with 100% compliant GST tax invoices (GSTIN: 08AANCK2216L1ZA) allowing instant Input Tax Credit (ITC) claiming. Payment can be processed via NEFT, RTGS, or confirmed trade credit for verified network dealers."
  },
  {
    question: "Are KrishiGears spares compatible with other machine brands?",
    answer: "Some spares use common dimensional standards across standard power tillers and weeders. Confirm the original model, part dimensions and fitment with our service desk before ordering; brands and production batches can differ."
  },
  {
    question: "What are the delivery timelines across Indian states?",
    answer: "Machinery and spare parts are procured per confirmed order from vetted component suppliers and partner OEM assembly depots. Dispatch timing and freight charges are confirmed upon quotation review, with live LR consignment tracking."
  }
];

