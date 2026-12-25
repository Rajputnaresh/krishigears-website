"use client";

// Clean CAD-style exploded technical line-art schematics for the top 6 flagship machines.
// Coordinates live on viewBox="0 0 760 420" aligned directly to live ERP hotspot (xPct%, yPct%).
// Uses currentColor / CSS variables so artwork stays crisp in both Sunlight (light) and Dark modes.

const SCHEMATIC_CODES = new Set([
  "KG-186-BR",
  "KG-7500",
  "KG-BC520",
  "KG-EA63",
  "KG-CS62",
  "KG-PSK30",
]);

export function hasSchematicArt(modelCode) {
  return SCHEMATIC_CODES.has(String(modelCode || "").toUpperCase());
}

export default function AssemblySchematicSvg({ modelCode }) {
  const code = String(modelCode || "").toUpperCase();
  if (!SCHEMATIC_CODES.has(code)) return null;

  return (
    <svg
      viewBox="0 0 760 420"
      role="img"
      aria-label={`${code} exploded sub-assembly technical schematic`}
      className="pointer-events-none absolute inset-0 h-full w-full text-slate-500 dark:text-zinc-400"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <pattern id={`kg-hatch-${code}`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
        </pattern>
      </defs>

      {code === "KG-186-BR" && (
        <g strokeWidth="1.75" opacity="0.82">
          {/* Connecting exploded axis lines */}
          <path d="M92 95 H220 M135 155 H255 M235 112 H305 M390 120 H495 M470 145 H540 M585 105 H665" strokeDasharray="5 5" strokeOpacity="0.45" />
          {/* Fig 1: 186F Diesel Fuel Injector + Cylinder Head */}
          <g transform="translate(52,55)">
            <rect x="18" y="8" width="44" height="58" rx="4" fill={`url(#kg-hatch-${code})`} strokeOpacity="0.9" />
            <path d="M12 22 H68 M12 34 H68 M12 46 H68 M12 58 H68" strokeWidth="1.3" />
            <rect x="33" y="-6" width="14" height="16" rx="2" stroke="#15803D" strokeWidth="2" />
            <path d="M40 -14 V-6 M30 0 L35 -4 M50 0 L45 -4" stroke="#15803D" strokeWidth="1.6" />
            <circle cx="40" cy="40" r="10" strokeOpacity="0.6" />
          </g>
          {/* Fig 2: Recoil Starter Housing */}
          <g transform="translate(143,63)">
            <circle cx="32" cy="32" r="28" fill={`url(#kg-hatch-${code})`} />
            <circle cx="32" cy="32" r="20" strokeDasharray="4 3" />
            <circle cx="32" cy="32" r="7" stroke="#15803D" strokeWidth="2" />
            <path d="M32 6 V22 M32 42 V58 M6 32 H22 M42 32 H58" strokeOpacity="0.55" />
            <path d="M56 14 L70 4 L75 10 L62 20" stroke="#15803D" strokeWidth="1.6" />
          </g>
          {/* Fig 3: Oil-Bath Air Cleaner */}
          <g transform="translate(97,132)">
            <rect x="10" y="6" width="56" height="44" rx="10" fill={`url(#kg-hatch-${code})`} />
            <ellipse cx="38" cy="14" rx="26" ry="7" stroke="#15803D" strokeWidth="1.8" />
            <path d="M14 34 H62 M20 26 H56" strokeOpacity="0.65" />
            <path d="M38 50 V58 H54" strokeOpacity="0.55" />
          </g>
          {/* Fig 4: Multi-Plate Wet Clutch Pack */}
          <g transform="translate(302,68)">
            <ellipse cx="18" cy="36" rx="12" ry="26" fill={`url(#kg-hatch-${code})`} />
            <ellipse cx="34" cy="36" rx="12" ry="26" />
            <ellipse cx="50" cy="36" rx="12" ry="26" />
            <ellipse cx="66" cy="36" rx="12" ry="26" />
            <line x1="2" y1="36" x2="82" y2="36" strokeDasharray="3 3" />
          </g>
          {/* Fig 5: Oil-Bath Worm & Bevel Gearbox */}
          <g transform="translate(390,115)">
            <path d="M8 22 L28 6 H68 L84 26 V54 L66 66 H20 L8 52 Z" fill={`url(#kg-hatch-${code})`} />
            <circle cx="38" cy="36" r="16" />
            <circle cx="38" cy="36" r="6" />
            <circle cx="64" cy="42" r="9" />
            <path d="M22 14 H62" strokeDasharray="3 3" />
          </g>
          {/* Fig 6: Back-Rotary Blade Set */}
          <g transform="translate(534,62)">
            <line x1="6" y1="43" x2="96" y2="43" strokeWidth="2.6" />
            {[-28, -8, 12, 32].map((dx) => (
              <g key={dx} transform={`translate(${48 + dx},43)`}>
                <path d="M0 0 C-4 -20, -14 -28, -22 -24 C-16 -14, -8 -8, 0 0 Z" />
                <path d="M0 0 C4 20, 14 28, 22 24 C16 14, 8 8, 0 0 Z" />
                <circle cx="0" cy="0" r="3" />
              </g>
            ))}
          </g>
          {/* Fig 7: PTO Output Oil Seal Kit */}
          <g transform="translate(632,126)">
            <ellipse cx="22" cy="29" rx="14" ry="22" />
            <ellipse cx="22" cy="29" rx="8" ry="13" />
            <ellipse cx="44" cy="29" rx="14" ry="22" fill={`url(#kg-hatch-${code})`} />
            <ellipse cx="44" cy="29" rx="8" ry="13" />
            <line x1="2" y1="29" x2="68" y2="29" strokeDasharray="3 3" />
          </g>
          {/* Fig 8: Handlebar Clutch & Reverse Cables */}
          <g transform="translate(310,270)">
            <path d="M18 68 L74 36 H198 L244 68" strokeWidth="2.2" />
            <path d="M40 54 C110 18, 175 18, 240 42" strokeDasharray="4 3" />
            <path d="M46 60 C118 32, 178 32, 234 54" strokeDasharray="6 3" />
            <rect x="0" y="60" width="24" height="12" rx="4" />
            <rect x="236" y="60" width="24" height="12" rx="4" />
            <rect x="130" y="28" width="28" height="14" rx="3" fill={`url(#kg-hatch-${code})`} />
          </g>
        </g>
      )}

      {code === "KG-7500" && (
        <g strokeWidth="1.75" opacity="0.82">
          <path d="M95 95 H235 M140 155 H255 M245 110 H310 M395 125 H525 M365 310 H520" strokeDasharray="5 5" strokeOpacity="0.45" />
          {/* Fig 1: 170F Carburetor */}
          <g transform="translate(58,64)">
            <rect x="16" y="10" width="42" height="24" rx="4" stroke="#15803D" strokeWidth="2" />
            <rect x="22" y="34" width="30" height="26" rx="8" fill={`url(#kg-hatch-${code})`} />
            <circle cx="14" cy="22" r="8" />
            <path d="M58 22 H72 M37 2 V10" stroke="#15803D" />
          </g>
          {/* Fig 2: Recoil Starter */}
          <g transform="translate(153,63)">
            <circle cx="32" cy="32" r="28" fill={`url(#kg-hatch-${code})`} />
            <path d="M32 4 A28 28 0 0 1 60 32" stroke="#15803D" strokeWidth="2" />
            <circle cx="32" cy="32" r="8" stroke="#15803D" strokeWidth="1.8" />
            <path d="M12 18 L52 46 M12 46 L52 18" strokeOpacity="0.45" />
          </g>
          {/* Fig 3: Spark Plug & Coil */}
          <g transform="translate(104,132)">
            <rect x="10" y="10" width="32" height="26" rx="4" fill={`url(#kg-hatch-${code})`} />
            <path d="M42 23 H56 V14 H66" />
            <rect x="64" y="6" width="12" height="28" rx="2" />
            <path d="M70 34 V42 M66 42 H74" />
          </g>
          {/* Fig 4: Dual V-Belt Drive Pulleys */}
          <g transform="translate(302,68)">
            <circle cx="22" cy="40" r="20" />
            <circle cx="22" cy="40" r="6" />
            <circle cx="72" cy="40" r="14" />
            <circle cx="72" cy="40" r="4" />
            <path d="M22 20 L72 26 M22 60 L72 54" strokeWidth="2.2" />
          </g>
          {/* Fig 5: Cast-Iron Gear Case */}
          <g transform="translate(388,112)">
            <rect x="8" y="8" width="76" height="62" rx="14" fill={`url(#kg-hatch-${code})`} />
            <circle cx="30" cy="38" r="14" />
            <circle cx="62" cy="38" r="12" />
            <circle cx="30" cy="38" r="4" />
            <circle cx="62" cy="38" r="4" />
          </g>
          {/* Fig 6: 32-Blade Inter-Cultivator Rotor */}
          <g transform="translate(546,74)">
            <line x1="6" y1="46" x2="146" y2="46" strokeWidth="2.6" />
            {[24, 48, 72, 96, 120].map((x) => (
              <g key={x} transform={`translate(${x},46)`}>
                <path d="M0 0 L-8 -28 L-16 -22" />
                <path d="M0 0 L8 28 L16 22" />
                <path d="M0 0 L12 -20 L20 -12" strokeOpacity="0.65" />
                <circle cx="0" cy="0" r="3" />
              </g>
            ))}
          </g>
          {/* Fig 7: Low-Oil Cutoff Sensor */}
          <g transform="translate(324,284)">
            <rect x="12" y="10" width="54" height="34" rx="6" stroke="#15803D" strokeWidth="2" fill={`url(#kg-hatch-${code})`} />
            <circle cx="39" cy="27" r="8" stroke="#15803D" />
            <path d="M66 22 H84 V36 H94" stroke="#15803D" />
          </g>
          {/* Fig 8: Throttle & Clutch Tensioner Cables */}
          <g transform="translate(495,274)">
            <path d="M0 54 C48 16, 108 16, 150 48" strokeWidth="2" />
            <path d="M8 62 C56 32, 112 32, 144 58" strokeDasharray="5 3" />
            <rect x="116" y="18" width="24" height="12" rx="3" />
            <circle cx="14" cy="54" r="6" />
            <circle cx="146" cy="50" r="6" />
          </g>
        </g>
      )}

      {code === "KG-BC520" && (
        <g strokeWidth="1.75" opacity="0.82">
          <path d="M135 110 H315 M380 120 L555 120 M610 130 H670 M465 310 L430 170" strokeDasharray="5 5" strokeOpacity="0.45" />
          {/* Fig 1: Carburetor & Air Filter */}
          <g transform="translate(64,66)">
            <rect x="4" y="8" width="38" height="44" rx="8" fill={`url(#kg-hatch-${code})`} />
            <rect x="46" y="16" width="28" height="28" rx="4" />
            <circle cx="60" cy="30" r="6" />
            <path d="M20 20 H34 M20 30 H34 M20 40 H34" strokeOpacity="0.6" />
          </g>
          {/* Fig 2: Recoil Starter + Coil */}
          <g transform="translate(152,114)">
            <circle cx="32" cy="32" r="26" fill={`url(#kg-hatch-${code})`} />
            <circle cx="32" cy="32" r="10" />
            <rect x="64" y="18" width="22" height="26" rx="3" />
          </g>
          {/* Fig 3: Centrifugal Clutch & Drum */}
          <g transform="translate(310,72)">
            <circle cx="35" cy="34" r="26" />
            <path d="M20 22 A18 18 0 0 1 50 22 M50 46 A18 18 0 0 1 20 46" strokeWidth="2.4" />
            <circle cx="35" cy="34" r="7" />
          </g>
          {/* Fig 4: 28mm 9-Spline Outer Boom & Inner Shaft */}
          <g transform="translate(390,136)">
            <rect x="0" y="6" width="142" height="16" rx="4" fill={`url(#kg-hatch-${code})`} />
            <line x1="-10" y1="14" x2="152" y2="14" stroke="#15803D" strokeWidth="2.2" strokeDasharray="8 3" />
            <path d="M142 8 L152 10 V18 L142 20" stroke="#15803D" />
          </g>
          {/* Fig 5: Lower 9-Spline Bevel Gearhead */}
          <g transform="translate(550,74)">
            <path d="M8 22 L30 12 L52 24 L46 56 L18 56 Z" fill={`url(#kg-hatch-${code})`} stroke="#15803D" strokeWidth="2" />
            <circle cx="30" cy="38" r="11" stroke="#15803D" />
            <line x1="30" y1="56" x2="30" y2="70" stroke="#15803D" strokeWidth="2.4" />
          </g>
          {/* Fig 6: 80T TCT Saw Blade & Trimmer Spool */}
          <g transform="translate(622,122)">
            <circle cx="38" cy="34" r="30" strokeDasharray="3 3" />
            <circle cx="38" cy="34" r="22" />
            <circle cx="38" cy="34" r="7" />
            <path d="M8 62 C26 70, 50 70, 68 62" strokeOpacity="0.65" />
          </g>
          {/* Fig 7: Throttle Trigger Handle & Kill Switch */}
          <g transform="translate(370,278)">
            <path d="M12 42 Q64 12, 118 24 L178 44" strokeWidth="3" />
            <rect x="78" y="18" width="28" height="18" rx="4" fill={`url(#kg-hatch-${code})`} />
            <path d="M88 36 V48 L100 44" />
            <circle cx="92" cy="14" r="4" />
          </g>
        </g>
      )}

      {code === "KG-EA63" && (
        <g strokeWidth="1.75" opacity="0.82">
          <path d="M95 95 H235 M235 110 H315 M395 130 H545 M565 155 L620 115" strokeDasharray="5 5" strokeOpacity="0.45" />
          {/* Fig 1: Easy-Start Recoil Pull */}
          <g transform="translate(63,63)">
            <circle cx="32" cy="32" r="28" stroke="#15803D" strokeWidth="2" fill={`url(#kg-hatch-${code})`} />
            <circle cx="32" cy="32" r="8" stroke="#15803D" />
            <path d="M10 10 L54 54 M54 10 L10 54" strokeOpacity="0.4" />
          </g>
          {/* Fig 2: Diaphragm Carb & Primer Bulb */}
          <g transform="translate(153,66)">
            <rect x="12" y="12" width="40" height="32" rx="4" stroke="#15803D" strokeWidth="2" />
            <circle cx="32" cy="48" r="7" stroke="#15803D" fill={`url(#kg-hatch-${code})`} />
            <path d="M52 24 H66 M0 24 H12" stroke="#15803D" />
          </g>
          {/* Fig 3: Centrifugal Clutch Shoe */}
          <g transform="translate(318,74)">
            <circle cx="32" cy="32" r="24" stroke="#15803D" strokeWidth="2" />
            <path d="M16 20 A16 16 0 0 1 48 20 M48 44 A16 16 0 0 1 16 44" stroke="#15803D" strokeWidth="2.4" />
            <circle cx="32" cy="32" r="6" stroke="#15803D" />
          </g>
          {/* Fig 4: Reduction Gearbox */}
          <g transform="translate(392,118)">
            <path d="M8 14 H66 L78 34 L66 54 H8 Z" fill={`url(#kg-hatch-${code})`} />
            <circle cx="36" cy="34" r="14" />
            <circle cx="58" cy="34" r="8" />
          </g>
          {/* Fig 6: 20mm Shaft Lock Pin & Cotter */}
          <g transform="translate(534,126)">
            <rect x="10" y="16" width="46" height="24" rx="4" fill={`url(#kg-hatch-${code})`} />
            <line x1="33" y1="6" x2="33" y2="52" strokeWidth="2.2" />
            <circle cx="33" cy="8" r="4" />
          </g>
          {/* Fig 5: Vertical Helical Auger Bit + Fishtail Tip */}
          <g transform="translate(588,50)">
            <line x1="32" y1="8" x2="32" y2="128" strokeWidth="2.6" />
            <path d="M12 24 C32 34, 52 24, 52 38 C32 52, 12 42, 12 58 C32 72, 52 62, 52 76 C32 90, 12 80, 12 96 C32 110, 52 100, 52 110" strokeWidth="2" />
            <path d="M22 122 L32 142 L42 122 Z" fill={`url(#kg-hatch-${code})`} />
          </g>
          {/* Fig 7: Handlebar Frame & Throttle */}
          <g transform="translate(330,278)">
            <path d="M10 38 H230 M50 38 L78 14 H172 L200 38" strokeWidth="2.5" />
            <rect x="0" y="30" width="22" height="16" rx="4" />
            <rect x="228" y="30" width="22" height="16" rx="4" />
            <rect x="116" y="4" width="28" height="16" rx="3" fill={`url(#kg-hatch-${code})`} />
          </g>
        </g>
      )}

      {code === "KG-CS62" && (
        <g strokeWidth="1.75" opacity="0.82">
          <path d="M145 95 H315 M395 110 H520 M455 310 L355 180" strokeDasharray="5 5" strokeOpacity="0.45" />
          {/* Fig 1: Walbro-Type Carburetor */}
          <g transform="translate(72,62)">
            <rect x="12" y="10" width="46" height="44" rx="5" stroke="#15803D" strokeWidth="2" fill={`url(#kg-hatch-${code})`} />
            <circle cx="35" cy="32" r="10" stroke="#15803D" />
            <path d="M4 26 H12 M58 26 H68 M58 38 H68" stroke="#15803D" />
          </g>
          {/* Fig 2: Automatic Chain Oiler Pump */}
          <g transform="translate(320,76)">
            <rect x="10" y="12" width="52" height="34" rx="8" stroke="#15803D" strokeWidth="2" fill={`url(#kg-hatch-${code})`} />
            <circle cx="28" cy="29" r="8" stroke="#15803D" />
            <path d="M44 20 L62 12 M44 38 L62 46" stroke="#15803D" />
          </g>
          {/* Fig 4: 7-Tooth Rim Sprocket & Needle Bearing */}
          <g transform="translate(314,126)">
            <circle cx="32" cy="29" r="22" stroke="#15803D" strokeWidth="2" strokeDasharray="6 4" />
            <circle cx="32" cy="29" r="10" stroke="#15803D" />
            <circle cx="32" cy="29" r="4" stroke="#15803D" />
          </g>
          {/* Fig 3: Inertia Chain Brake Band & Cover */}
          <g transform="translate(394,116)">
            <path d="M8 16 Q42 2, 76 20 L70 58 Q38 66, 8 54 Z" fill={`url(#kg-hatch-${code})`} />
            <path d="M18 14 L8 -10 H24" strokeWidth="2.4" />
            <circle cx="42" cy="36" r="12" strokeDasharray="4 2" />
          </g>
          {/* Fig 5: 20-24" Guide Bar & Loop Chain */}
          <g transform="translate(524,96)">
            <path d="M0 14 H146 A18 18 0 0 1 146 50 H0 Z" fill={`url(#kg-hatch-${code})`} strokeWidth="2.2" />
            <path d="M10 10 H144 A22 22 0 0 1 144 54 H10" strokeDasharray="4 4" />
            <circle cx="146" cy="32" r="7" />
            <rect x="18" y="28" width="42" height="8" rx="3" />
          </g>
          {/* Fig 6: Mag-Alloy Recoil Starter Cover */}
          <g transform="translate(378,274)">
            <path d="M10 10 H144 Q158 10, 158 24 V52 Q158 66, 144 66 H24 Q10 66, 10 52 Z" fill={`url(#kg-hatch-${code})`} />
            <path d="M26 22 H84 M26 32 H84 M26 42 H84 M26 52 H84" />
            <circle cx="122" cy="38" r="18" />
          </g>
        </g>
      )}

      {code === "KG-PSK30" && (
        <g strokeWidth="1.75" opacity="0.82">
          <path d="M205 120 H305 M405 120 H530 M580 120 H660 M430 180 V275" strokeDasharray="5 5" strokeOpacity="0.45" />
          {/* Fig 6: Crankcase Body + Sight Glass + Oil Seal */}
          <g transform="translate(76,72)">
            <rect x="10" y="10" width="122" height="78" rx="14" stroke="#15803D" strokeWidth="2" fill={`url(#kg-hatch-${code})`} />
            <circle cx="48" cy="48" r="24" stroke="#15803D" />
            <circle cx="48" cy="48" r="9" stroke="#15803D" />
            <circle cx="102" cy="60" r="12" stroke="#15803D" strokeWidth="2" />
            <path d="M26 0 V10 M106 0 V10" stroke="#15803D" />
          </g>
          {/* Fig 1: Triple Ceramic/Chrome Plunger Set */}
          <g transform="translate(310,64)">
            {[0, 26, 52].map((y) => (
              <g key={y} transform={`translate(0,${y})`}>
                <rect x="6" y="4" width="76" height="14" rx="4" />
                <line x1="0" y1="11" x2="90" y2="11" strokeDasharray="3 3" />
              </g>
            ))}
          </g>
          {/* Fig 2: V-Packing Grease Seal Kit */}
          <g transform="translate(396,118)">
            {[0, 14, 28, 42].map((x) => (
              <path key={x} d={`M${10 + x} 8 L${20 + x} 28 L${10 + x} 48`} stroke="#15803D" strokeWidth="2.2" />
            ))}
            <rect x="6" y="2" width="66" height="52" rx="6" strokeOpacity="0.45" strokeDasharray="4 3" />
          </g>
          {/* Fig 3: Brass Manifold + 6 SS Check Valves */}
          <g transform="translate(534,64)">
            <rect x="8" y="16" width="78" height="52" rx="8" stroke="#15803D" strokeWidth="2" fill={`url(#kg-hatch-${code})`} />
            {[24, 47, 70].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy="32" r="7" stroke="#15803D" />
                <circle cx={cx} cy="52" r="7" stroke="#15803D" />
              </g>
            ))}
          </g>
          {/* Fig 4: Brass Pressure Relief & Bypass Valve */}
          <g transform="translate(632,118)">
            <rect x="14" y="18" width="28" height="36" rx="4" />
            <path d="M28 18 V4 M14 4 H42" strokeWidth="2.4" />
            <path d="M42 36 H62 M28 54 V66" />
          </g>
          {/* Fig 5: Glycerin Pressure Gauge (0-60 Bar) */}
          <g transform="translate(398,274)">
            <circle cx="32" cy="34" r="28" fill={`url(#kg-hatch-${code})`} />
            <circle cx="32" cy="34" r="21" />
            <path d="M32 34 L46 22" strokeWidth="2.4" />
            <rect x="26" y="62" width="12" height="14" rx="2" />
          </g>
        </g>
      )}
    </svg>
  );
}
