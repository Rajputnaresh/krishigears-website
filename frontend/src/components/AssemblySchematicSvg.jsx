"use client";

// Clean CAD-style exploded technical line-art schematics for ALL 20 flagship machines.
// Coordinates live on viewBox="0 0 760 420" aligned directly to live ERP hotspot (xPct%, yPct%).
// Uses currentColor so artwork stays crisp in both Sunlight (light) and Dark modes.

const FAMILY_MAP = {
  "KG-186-BR": "WEEDER_186",
  "KG-9000D": "WEEDER_186",
  "KG-7500": "WEEDER_170",
  "KG-750": "WEEDER_170",
  "KG-7000P": "WEEDER_170",
  "KG-BC520": "BRUSH_CUTTER",
  "KG-GX35": "BRUSH_CUTTER",
  "KG-GX50": "BRUSH_CUTTER",
  "KG-EA63": "EARTH_AUGER",
  "KG-EEA700": "EARTH_AUGER",
  "KG-EA70": "EARTH_AUGER",
  "KG-CS62": "CHAINSAW",
  "KG-PSK30": "HTP_PUMP",
  "KG-TR15D": "TRENCHER",
  "KG-TT200": "TRENCHER",
  "KG-FD16": "DEHYDRATOR",
  "KG-WP30": "WATER_PUMP",
  "KG-CR120": "REAPER",
  "KG-6N100": "RICE_MILL",
  "KG-CC06": "CHAFF_CUTTER",
};

export function hasSchematicArt(modelCode) {
  return Boolean(FAMILY_MAP[String(modelCode || "").toUpperCase()]);
}

export default function AssemblySchematicSvg({ modelCode }) {
  const code = String(modelCode || "").toUpperCase();
  const fam = FAMILY_MAP[code];
  if (!fam) return null;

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
        <pattern id={`kg-hatch-${fam}`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
        </pattern>
      </defs>

      {fam === "WEEDER_186" && (
        <g strokeWidth="1.75" opacity="0.82">
          <path d="M92 95 H220 M135 155 H255 M235 112 H305 M390 120 H495 M470 145 H540 M585 105 H665" strokeDasharray="5 5" strokeOpacity="0.45" />
          <g transform="translate(52,55)">
            <rect x="18" y="8" width="44" height="58" rx="4" fill={`url(#kg-hatch-${fam})`} strokeOpacity="0.9" />
            <path d="M12 22 H68 M12 34 H68 M12 46 H68 M12 58 H68" strokeWidth="1.3" />
            <rect x="33" y="-6" width="14" height="16" rx="2" stroke="#15803D" strokeWidth="2" />
            <path d="M40 -14 V-6 M30 0 L35 -4 M50 0 L45 -4" stroke="#15803D" strokeWidth="1.6" />
            <circle cx="40" cy="40" r="10" strokeOpacity="0.6" />
          </g>
          <g transform="translate(143,63)">
            <circle cx="32" cy="32" r="28" fill={`url(#kg-hatch-${fam})`} />
            <circle cx="32" cy="32" r="20" strokeDasharray="4 3" />
            <circle cx="32" cy="32" r="7" stroke="#15803D" strokeWidth="2" />
            <path d="M32 6 V22 M32 42 V58 M6 32 H22 M42 32 H58" strokeOpacity="0.55" />
            <path d="M56 14 L70 4 L75 10 L62 20" stroke="#15803D" strokeWidth="1.6" />
          </g>
          <g transform="translate(97,132)">
            <rect x="10" y="6" width="56" height="44" rx="10" fill={`url(#kg-hatch-${fam})`} />
            <ellipse cx="38" cy="14" rx="26" ry="7" stroke="#15803D" strokeWidth="1.8" />
            <path d="M14 34 H62 M20 26 H56" strokeOpacity="0.65" />
            <path d="M38 50 V58 H54" strokeOpacity="0.55" />
          </g>
          <g transform="translate(302,68)">
            <ellipse cx="18" cy="36" rx="12" ry="26" fill={`url(#kg-hatch-${fam})`} />
            <ellipse cx="34" cy="36" rx="12" ry="26" />
            <ellipse cx="50" cy="36" rx="12" ry="26" />
            <ellipse cx="66" cy="36" rx="12" ry="26" />
            <line x1="2" y1="36" x2="82" y2="36" strokeDasharray="3 3" />
          </g>
          <g transform="translate(390,115)">
            <path d="M8 22 L28 6 H68 L84 26 V54 L66 66 H20 L8 52 Z" fill={`url(#kg-hatch-${fam})`} />
            <circle cx="38" cy="36" r="16" />
            <circle cx="38" cy="36" r="6" />
            <circle cx="64" cy="42" r="9" />
            <path d="M22 14 H62" strokeDasharray="3 3" />
          </g>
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
          <g transform="translate(632,126)">
            <ellipse cx="22" cy="29" rx="14" ry="22" />
            <ellipse cx="22" cy="29" rx="8" ry="13" />
            <ellipse cx="44" cy="29" rx="14" ry="22" fill={`url(#kg-hatch-${fam})`} />
            <ellipse cx="44" cy="29" rx="8" ry="13" />
            <line x1="2" y1="29" x2="68" y2="29" strokeDasharray="3 3" />
          </g>
          <g transform="translate(310,270)">
            <path d="M18 68 L74 36 H198 L244 68" strokeWidth="2.2" />
            <path d="M40 54 C110 18, 175 18, 240 42" strokeDasharray="4 3" />
            <path d="M46 60 C118 32, 178 32, 234 54" strokeDasharray="6 3" />
            <rect x="0" y="60" width="24" height="12" rx="4" />
            <rect x="236" y="60" width="24" height="12" rx="4" />
            <rect x="130" y="28" width="28" height="14" rx="3" fill={`url(#kg-hatch-${fam})`} />
          </g>
        </g>
      )}

      {fam === "WEEDER_170" && (
        <g strokeWidth="1.75" opacity="0.82">
          <path d="M95 95 H235 M140 155 H255 M245 110 H310 M395 125 H525 M365 310 H520" strokeDasharray="5 5" strokeOpacity="0.45" />
          <g transform="translate(58,64)">
            <rect x="16" y="10" width="42" height="24" rx="4" stroke="#15803D" strokeWidth="2" />
            <rect x="22" y="34" width="30" height="26" rx="8" fill={`url(#kg-hatch-${fam})`} />
            <circle cx="14" cy="22" r="8" />
            <path d="M58 22 H72 M37 2 V10" stroke="#15803D" />
          </g>
          <g transform="translate(153,63)">
            <circle cx="32" cy="32" r="28" fill={`url(#kg-hatch-${fam})`} />
            <path d="M32 4 A28 28 0 0 1 60 32" stroke="#15803D" strokeWidth="2" />
            <circle cx="32" cy="32" r="8" stroke="#15803D" strokeWidth="1.8" />
            <path d="M12 18 L52 46 M12 46 L52 18" strokeOpacity="0.45" />
          </g>
          <g transform="translate(104,132)">
            <rect x="10" y="10" width="32" height="26" rx="4" stroke="#15803D" fill={`url(#kg-hatch-${fam})`} />
            <path d="M42 23 H56 V14 H66" stroke="#15803D" />
            <rect x="64" y="6" width="12" height="28" rx="2" stroke="#15803D" />
            <path d="M70 34 V42 M66 42 H74" stroke="#15803D" />
          </g>
          <g transform="translate(302,68)">
            <circle cx="22" cy="40" r="20" />
            <circle cx="22" cy="40" r="6" />
            <circle cx="72" cy="40" r="14" />
            <circle cx="72" cy="40" r="4" />
            <path d="M22 20 L72 26 M22 60 L72 54" strokeWidth="2.2" />
          </g>
          <g transform="translate(388,112)">
            <rect x="8" y="8" width="76" height="62" rx="14" fill={`url(#kg-hatch-${fam})`} />
            <circle cx="30" cy="38" r="14" />
            <circle cx="62" cy="38" r="12" />
            <circle cx="30" cy="38" r="4" />
            <circle cx="62" cy="38" r="4" />
          </g>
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
          <g transform="translate(324,284)">
            <rect x="12" y="10" width="54" height="34" rx="6" stroke="#15803D" strokeWidth="2" fill={`url(#kg-hatch-${fam})`} />
            <circle cx="39" cy="27" r="8" stroke="#15803D" />
            <path d="M66 22 H84 V36 H94" stroke="#15803D" />
          </g>
          <g transform="translate(495,274)">
            <path d="M0 54 C48 16, 108 16, 150 48" strokeWidth="2" />
            <path d="M8 62 C56 32, 112 32, 144 58" strokeDasharray="5 3" />
            <rect x="116" y="18" width="24" height="12" rx="3" />
            <circle cx="14" cy="54" r="6" />
            <circle cx="146" cy="50" r="6" />
          </g>
        </g>
      )}

      {fam === "BRUSH_CUTTER" && (
        <g strokeWidth="1.75" opacity="0.82">
          <path d="M135 110 H315 M380 120 L555 120 M610 130 H670 M465 310 L430 170" strokeDasharray="5 5" strokeOpacity="0.45" />
          <g transform="translate(64,66)">
            <rect x="4" y="8" width="38" height="44" rx="8" fill={`url(#kg-hatch-${fam})`} />
            <rect x="46" y="16" width="28" height="28" rx="4" />
            <circle cx="60" cy="30" r="6" />
            <path d="M20 20 H34 M20 30 H34 M20 40 H34" strokeOpacity="0.6" />
          </g>
          <g transform="translate(152,114)">
            <circle cx="32" cy="32" r="26" fill={`url(#kg-hatch-${fam})`} />
            <circle cx="32" cy="32" r="10" />
            <rect x="64" y="18" width="22" height="26" rx="3" />
          </g>
          <g transform="translate(310,72)">
            <circle cx="35" cy="34" r="26" />
            <path d="M20 22 A18 18 0 0 1 50 22 M50 46 A18 18 0 0 1 20 46" strokeWidth="2.4" />
            <circle cx="35" cy="34" r="7" />
          </g>
          <g transform="translate(390,136)">
            <rect x="0" y="6" width="142" height="16" rx="4" fill={`url(#kg-hatch-${fam})`} />
            <line x1="-10" y1="14" x2="152" y2="14" stroke="#15803D" strokeWidth="2.2" strokeDasharray="8 3" />
            <path d="M142 8 L152 10 V18 L142 20" stroke="#15803D" />
          </g>
          <g transform="translate(550,74)">
            <path d="M8 22 L30 12 L52 24 L46 56 L18 56 Z" fill={`url(#kg-hatch-${fam})`} stroke="#15803D" strokeWidth="2" />
            <circle cx="30" cy="38" r="11" stroke="#15803D" />
            <line x1="30" y1="56" x2="30" y2="70" stroke="#15803D" strokeWidth="2.4" />
          </g>
          <g transform="translate(622,122)">
            <circle cx="38" cy="34" r="30" stroke="#15803D" strokeDasharray="3 3" />
            <circle cx="38" cy="34" r="22" stroke="#15803D" />
            <circle cx="38" cy="34" r="7" stroke="#15803D" />
            <path d="M8 62 C26 70, 50 70, 68 62" strokeOpacity="0.65" />
          </g>
          <g transform="translate(370,278)">
            <path d="M12 42 Q64 12, 118 24 L178 44" strokeWidth="3" />
            <rect x="78" y="18" width="28" height="18" rx="4" fill={`url(#kg-hatch-${fam})`} />
            <path d="M88 36 V48 L100 44" />
            <circle cx="92" cy="14" r="4" />
          </g>
        </g>
      )}

      {fam === "EARTH_AUGER" && (
        <g strokeWidth="1.75" opacity="0.82">
          <path d="M95 95 H235 M235 110 H315 M395 130 H545 M565 155 L620 115" strokeDasharray="5 5" strokeOpacity="0.45" />
          <g transform="translate(63,63)">
            <circle cx="32" cy="32" r="28" stroke="#15803D" strokeWidth="2" fill={`url(#kg-hatch-${fam})`} />
            <circle cx="32" cy="32" r="8" stroke="#15803D" />
            <path d="M10 10 L54 54 M54 10 L10 54" strokeOpacity="0.4" />
          </g>
          <g transform="translate(153,66)">
            <rect x="12" y="12" width="40" height="32" rx="4" stroke="#15803D" strokeWidth="2" />
            <circle cx="32" cy="48" r="7" stroke="#15803D" fill={`url(#kg-hatch-${fam})`} />
            <path d="M52 24 H66 M0 24 H12" stroke="#15803D" />
          </g>
          <g transform="translate(318,74)">
            <circle cx="32" cy="32" r="24" stroke="#15803D" strokeWidth="2" />
            <path d="M16 20 A16 16 0 0 1 48 20 M48 44 A16 16 0 0 1 16 44" stroke="#15803D" strokeWidth="2.4" />
            <circle cx="32" cy="32" r="6" stroke="#15803D" />
          </g>
          <g transform="translate(392,118)">
            <path d="M8 14 H66 L78 34 L66 54 H8 Z" fill={`url(#kg-hatch-${fam})`} />
            <circle cx="36" cy="34" r="14" />
            <circle cx="58" cy="34" r="8" />
          </g>
          <g transform="translate(534,126)">
            <rect x="10" y="16" width="46" height="24" rx="4" stroke="#15803D" fill={`url(#kg-hatch-${fam})`} />
            <line x1="33" y1="6" x2="33" y2="52" stroke="#15803D" strokeWidth="2.2" />
            <circle cx="33" cy="8" r="4" stroke="#15803D" />
          </g>
          <g transform="translate(588,50)">
            <line x1="32" y1="8" x2="32" y2="128" strokeWidth="2.6" />
            <path d="M12 24 C32 34, 52 24, 52 38 C32 52, 12 42, 12 58 C32 72, 52 62, 52 76 C32 90, 12 80, 12 96 C32 110, 52 100, 52 110" strokeWidth="2" />
            <path d="M22 122 L32 142 L42 122 Z" fill={`url(#kg-hatch-${fam})`} />
          </g>
          <g transform="translate(330,278)">
            <path d="M10 38 H230 M50 38 L78 14 H172 L200 38" strokeWidth="2.5" />
            <rect x="0" y="30" width="22" height="16" rx="4" />
            <rect x="228" y="30" width="22" height="16" rx="4" />
            <rect x="116" y="4" width="28" height="16" rx="3" fill={`url(#kg-hatch-${fam})`} />
          </g>
        </g>
      )}

      {fam === "CHAINSAW" && (
        <g strokeWidth="1.75" opacity="0.82">
          <path d="M145 95 H315 M395 110 H520 M455 310 L355 180" strokeDasharray="5 5" strokeOpacity="0.45" />
          <g transform="translate(72,62)">
            <rect x="12" y="10" width="46" height="44" rx="5" stroke="#15803D" strokeWidth="2" fill={`url(#kg-hatch-${fam})`} />
            <circle cx="35" cy="32" r="10" stroke="#15803D" />
            <path d="M4 26 H12 M58 26 H68 M58 38 H68" stroke="#15803D" />
          </g>
          <g transform="translate(320,76)">
            <rect x="10" y="12" width="52" height="34" rx="8" stroke="#15803D" strokeWidth="2" fill={`url(#kg-hatch-${fam})`} />
            <circle cx="28" cy="29" r="8" stroke="#15803D" />
            <path d="M44 20 L62 12 M44 38 L62 46" stroke="#15803D" />
          </g>
          <g transform="translate(314,126)">
            <circle cx="32" cy="29" r="22" stroke="#15803D" strokeWidth="2" strokeDasharray="6 4" />
            <circle cx="32" cy="29" r="10" stroke="#15803D" />
            <circle cx="32" cy="29" r="4" stroke="#15803D" />
          </g>
          <g transform="translate(394,116)">
            <path d="M8 16 Q42 2, 76 20 L70 58 Q38 66, 8 54 Z" stroke="#15803D" fill={`url(#kg-hatch-${fam})`} />
            <path d="M18 14 L8 -10 H24" stroke="#15803D" strokeWidth="2.4" />
            <circle cx="42" cy="36" r="12" strokeDasharray="4 2" />
          </g>
          <g transform="translate(524,96)">
            <path d="M0 14 H146 A18 18 0 0 1 146 50 H0 Z" fill={`url(#kg-hatch-${fam})`} strokeWidth="2.2" />
            <path d="M10 10 H144 A22 22 0 0 1 144 54 H10" strokeDasharray="4 4" />
            <circle cx="146" cy="32" r="7" />
            <rect x="18" y="28" width="42" height="8" rx="3" />
          </g>
          <g transform="translate(378,274)">
            <path d="M10 10 H144 Q158 10, 158 24 V52 Q158 66, 144 66 H24 Q10 66, 10 52 Z" fill={`url(#kg-hatch-${fam})`} />
            <path d="M26 22 H84 M26 32 H84 M26 42 H84 M26 52 H84" />
            <circle cx="122" cy="38" r="18" />
          </g>
        </g>
      )}

      {fam === "HTP_PUMP" && (
        <g strokeWidth="1.75" opacity="0.82">
          <path d="M205 120 H305 M405 120 H530 M580 120 H660 M430 180 V275" strokeDasharray="5 5" strokeOpacity="0.45" />
          <g transform="translate(76,72)">
            <rect x="10" y="10" width="122" height="78" rx="14" stroke="#15803D" strokeWidth="2" fill={`url(#kg-hatch-${fam})`} />
            <circle cx="48" cy="48" r="24" stroke="#15803D" />
            <circle cx="48" cy="48" r="9" stroke="#15803D" />
            <circle cx="102" cy="60" r="12" stroke="#15803D" strokeWidth="2" />
            <path d="M26 0 V10 M106 0 V10" stroke="#15803D" />
          </g>
          <g transform="translate(310,64)">
            {[0, 26, 52].map((y) => (
              <g key={y} transform={`translate(0,${y})`}>
                <rect x="6" y="4" width="76" height="14" rx="4" />
                <line x1="0" y1="11" x2="90" y2="11" strokeDasharray="3 3" />
              </g>
            ))}
          </g>
          <g transform="translate(396,118)">
            {[0, 14, 28, 42].map((x) => (
              <path key={x} d={`M${10 + x} 8 L${20 + x} 28 L${10 + x} 48`} stroke="#15803D" strokeWidth="2.2" />
            ))}
            <rect x="6" y="2" width="66" height="52" rx="6" strokeOpacity="0.45" strokeDasharray="4 3" />
          </g>
          <g transform="translate(534,64)">
            <rect x="8" y="16" width="78" height="52" rx="8" stroke="#15803D" strokeWidth="2" fill={`url(#kg-hatch-${fam})`} />
            {[24, 47, 70].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy="32" r="7" stroke="#15803D" />
                <circle cx={cx} cy="52" r="7" stroke="#15803D" />
              </g>
            ))}
          </g>
          <g transform="translate(632,118)">
            <rect x="14" y="18" width="28" height="36" rx="4" stroke="#15803D" strokeWidth="2" />
            <path d="M28 18 V4 M14 4 H42" stroke="#15803D" strokeWidth="2.4" />
            <path d="M42 36 H62 M28 54 V66" stroke="#15803D" />
          </g>
          <g transform="translate(398,274)">
            <circle cx="32" cy="34" r="28" fill={`url(#kg-hatch-${fam})`} />
            <circle cx="32" cy="34" r="21" />
            <path d="M32 34 L46 22" strokeWidth="2.4" />
            <rect x="26" y="62" width="12" height="14" rx="2" />
          </g>
        </g>
      )}

      {fam === "TRENCHER" && (
        <g strokeWidth="1.75" opacity="0.82">
          <path d="M195 120 H305 M430 120 H530 M575 155 L670 145 M440 310 L390 175" strokeDasharray="5 5" strokeOpacity="0.45" />
          {/* Fig 6: Twin Kevlar V-Belt Drive */}
          <g transform="translate(92,80)">
            <circle cx="24" cy="40" r="20" />
            <circle cx="24" cy="40" r="6" />
            <circle cx="88" cy="40" r="26" fill={`url(#kg-hatch-${fam})`} />
            <circle cx="88" cy="40" r="8" />
            <path d="M24 20 L88 14 M24 60 L88 66" strokeWidth="2.2" />
          </g>
          {/* Fig 5: Slip Clutch */}
          <g transform="translate(310,126)">
            <circle cx="35" cy="29" r="24" fill={`url(#kg-hatch-${fam})`} />
            <circle cx="35" cy="29" r="10" />
            <path d="M15 29 H55 M35 9 V49" strokeOpacity="0.5" />
          </g>
          {/* Fig 3: Drive Sprocket & Nose Roller */}
          <g transform="translate(358,72)">
            <circle cx="32" cy="32" r="24" strokeDasharray="6 4" strokeWidth="2.2" />
            <circle cx="32" cy="32" r="9" />
            <circle cx="76" cy="32" r="12" />
          </g>
          {/* Fig 1 & 2: Trenching Boom + Carbide Chain + Bullet Teeth */}
          <g transform="translate(546,66)">
            <path d="M4 20 H148 A16 16 0 0 1 148 48 H4 Z" fill={`url(#kg-hatch-${fam})`} strokeWidth="2.2" />
            <path d="M12 14 H148 A22 22 0 0 1 148 54 H12" strokeDasharray="5 3" />
            {[26, 56, 86, 116, 146].map((x) => (
              <path key={x} d={`M${x} 14 L${x - 4} 2 M${x} 54 L${x + 4} 66`} strokeWidth="2.2" />
            ))}
          </g>
          {/* Fig 4: Spoil Removal Side Auger */}
          <g transform="translate(534,132)">
            <rect x="6" y="14" width="76" height="18" rx="4" />
            <path d="M14 14 L24 32 L34 14 L44 32 L54 14 L64 32 L74 14" strokeWidth="2" />
          </g>
          {/* Fig 7: Depth Control Ratchet & Pin */}
          <g transform="translate(354,274)">
            <path d="M16 58 Q86 -4, 156 58" strokeWidth="2.4" />
            <circle cx="86" cy="36" r="18" fill={`url(#kg-hatch-${fam})`} strokeDasharray="4 3" />
            <line x1="86" y1="36" x2="128" y2="12" strokeWidth="2.6" />
          </g>
        </g>
      )}

      {fam === "DEHYDRATOR" && (
        <g strokeWidth="1.75" opacity="0.82">
          <path d="M145 95 H315 M430 120 H545 M460 310 L390 175" strokeDasharray="5 5" strokeOpacity="0.45" />
          {/* Fig 1: Fin-Tube SS Heating Element */}
          <g transform="translate(58,68)">
            <rect x="6" y="8" width="84" height="44" rx="6" fill={`url(#kg-hatch-${fam})`} />
            <path d="M14 18 H82 M14 30 H82 M14 42 H82" strokeWidth="2" />
            <path d="M24 8 V52 M42 8 V52 M60 8 V52 M78 8 V52" strokeOpacity="0.45" />
          </g>
          {/* Fig 2: Axial Circulation Fan */}
          <g transform="translate(152,114)">
            <circle cx="33" cy="31" r="26" />
            <circle cx="33" cy="31" r="6" />
            <path d="M33 25 C22 10, 44 6, 39 25 M39 31 C54 20, 58 42, 39 37 M33 37 C44 52, 22 56, 27 37 M27 31 C12 42, 8 20, 27 25" fill={`url(#kg-hatch-${fam})`} />
          </g>
          {/* Fig 3: Digital PID Control Board */}
          <g transform="translate(332,68)">
            <rect x="8" y="8" width="96" height="58" rx="8" fill={`url(#kg-hatch-${fam})`} />
            <rect x="20" y="18" width="44" height="20" rx="3" />
            <circle cx="80" cy="24" r="5" />
            <circle cx="80" cy="40" r="5" />
            <rect x="20" y="46" width="38" height="10" rx="2" />
          </g>
          {/* Fig 4: NTC Temp Probe */}
          <g transform="translate(314,140)">
            <path d="M4 16 H52" strokeWidth="2.4" />
            <rect x="52" y="10" width="22" height="12" rx="2" fill={`url(#kg-hatch-${fam})`} />
            <path d="M4 16 Q-8 16, -8 30" strokeDasharray="3 3" />
          </g>
          {/* Fig 5: SS-304 Perforated Trays */}
          <g transform="translate(556,64)">
            {[0, 14, 28].map((dy) => (
              <rect key={dy} x={10 + dy * 0.4} y={10 + dy} width="116" height="18" rx="3" fill={`url(#kg-hatch-${fam})`} />
            ))}
          </g>
          {/* Fig 6: Magnetic Door Gasket */}
          <g transform="translate(566,128)">
            <rect x="10" y="8" width="104" height="50" rx="6" strokeWidth="2.4" strokeDasharray="6 3" />
            <rect x="22" y="18" width="80" height="30" rx="3" strokeOpacity="0.45" />
          </g>
          {/* Fig 7: Solid-State Relay & Cutoff */}
          <g transform="translate(390,274)">
            <rect x="10" y="12" width="120" height="54" rx="6" fill={`url(#kg-hatch-${fam})`} />
            <path d="M26 24 H66 M26 38 H66 M26 52 H66" />
            <rect x="82" y="24" width="32" height="30" rx="4" />
          </g>
        </g>
      )}

      {fam === "WATER_PUMP" && (
        <g strokeWidth="1.75" opacity="0.82">
          <path d="M145 95 H315 M430 140 H545 M470 310 L430 185" strokeDasharray="5 5" strokeOpacity="0.45" />
          <g transform="translate(68,62)">
            <rect x="12" y="10" width="46" height="28" rx="4" stroke="#15803D" strokeWidth="2" />
            <rect x="18" y="38" width="34" height="24" rx="7" fill={`url(#kg-hatch-${fam})`} />
            <path d="M58 24 H76 M35 2 V10" stroke="#15803D" />
          </g>
          <g transform="translate(152,114)">
            <circle cx="33" cy="31" r="26" stroke="#15803D" strokeWidth="2" fill={`url(#kg-hatch-${fam})`} />
            <circle cx="33" cy="31" r="8" stroke="#15803D" />
            <rect x="64" y="20" width="24" height="22" rx="4" />
          </g>
          {/* Fig 3: Ceramic Mechanical Shaft Seal */}
          <g transform="translate(320,76)">
            <ellipse cx="22" cy="29" rx="14" ry="22" stroke="#15803D" strokeWidth="2" />
            <ellipse cx="44" cy="29" rx="14" ry="22" stroke="#15803D" fill={`url(#kg-hatch-${fam})`} />
            <line x1="2" y1="29" x2="68" y2="29" strokeDasharray="3 3" stroke="#15803D" />
          </g>
          {/* Fig 4: 3-Vane Cast-Iron Impeller */}
          <g transform="translate(394,116)">
            <circle cx="36" cy="34" r="28" stroke="#15803D" strokeWidth="2" fill={`url(#kg-hatch-${fam})`} />
            <circle cx="36" cy="34" r="8" stroke="#15803D" />
            <path d="M36 6 Q52 18, 42 29 M60 48 Q46 56, 40 41 M12 48 Q16 32, 29 36" stroke="#15803D" strokeWidth="2.2" />
          </g>
          {/* Fig 5: Volute O-Ring & Check Valve */}
          <g transform="translate(556,76)">
            <circle cx="58" cy="44" r="34" strokeWidth="2.2" />
            <circle cx="58" cy="44" r="24" strokeDasharray="5 3" />
            <rect x="44" y="-2" width="28" height="16" rx="3" fill={`url(#kg-hatch-${fam})`} />
          </g>
          {/* Fig 6: Suction Strainer Basket */}
          <g transform="translate(412,272)">
            <rect x="10" y="14" width="96" height="44" rx="12" fill={`url(#kg-hatch-${fam})`} />
            <path d="M26 14 V58 M42 14 V58 M58 14 V58 M74 14 V58 M90 14 V58" />
            <rect x="106" y="26" width="16" height="20" rx="2" />
          </g>
        </g>
      )}

      {fam === "REAPER" && (
        <g strokeWidth="1.75" opacity="0.82">
          <path d="M205 120 H315 M430 135 H535 M455 310 L355 180" strokeDasharray="5 5" strokeOpacity="0.45" />
          {/* Fig 6: Engine Recoil & Carb Kit */}
          <g transform="translate(86,74)">
            <circle cx="38" cy="46" r="28" fill={`url(#kg-hatch-${fam})`} />
            <circle cx="38" cy="46" r="9" />
            <rect x="74" y="28" width="38" height="32" rx="5" />
          </g>
          {/* Fig 3: Eccentric Pitman Arm */}
          <g transform="translate(314,76)">
            <circle cx="24" cy="29" r="14" />
            <line x1="38" y1="29" x2="78" y2="29" strokeWidth="4" />
            <circle cx="82" cy="29" r="10" fill={`url(#kg-hatch-${fam})`} />
          </g>
          {/* Fig 4: Header & Traction V-Belts */}
          <g transform="translate(384,116)">
            <circle cx="22" cy="34" r="18" />
            <circle cx="78" cy="34" r="22" fill={`url(#kg-hatch-${fam})`} />
            <path d="M22 16 L78 12 M22 52 L78 56" strokeWidth="2.2" />
          </g>
          {/* Fig 1: 24-Section Serrated Cutter Bar */}
          <g transform="translate(524,78)">
            <rect x="4" y="18" width="132" height="12" rx="2" fill={`url(#kg-hatch-${fam})`} />
            {[12, 28, 44, 60, 76, 92, 108, 124].map((x) => (
              <path key={x} d={`M${x} 18 L${x + 6} 2 L${x + 12} 18`} />
            ))}
          </g>
          {/* Fig 2: Star-Wheel & Conveyor Belt */}
          <g transform="translate(596,126)">
            <circle cx="24" cy="24" r="16" strokeDasharray="4 3" />
            <rect x="48" y="10" width="76" height="28" rx="6" fill={`url(#kg-hatch-${fam})`} />
            <path d="M60 10 V38 M76 10 V38 M92 10 V38 M108 10 V38" />
          </g>
          {/* Fig 5: Clutch Cables */}
          <g transform="translate(362,276)">
            <path d="M8 50 C60 10, 126 10, 184 50" strokeWidth="2.2" />
            <path d="M16 58 C68 24, 122 24, 176 58" strokeDasharray="5 3" />
            <rect x="82" y="18" width="28" height="12" rx="3" fill={`url(#kg-hatch-${fam})`} />
          </g>
        </g>
      )}

      {fam === "RICE_MILL" && (
        <g strokeWidth="1.75" opacity="0.82">
          <path d="M205 120 H315 M430 135 H545 M460 310 L430 185" strokeDasharray="5 5" strokeOpacity="0.45" />
          {/* Fig 4: Dual B-Section Drive Belts */}
          <g transform="translate(86,78)">
            <circle cx="28" cy="42" r="22" />
            <circle cx="96" cy="42" r="26" fill={`url(#kg-hatch-${fam})`} />
            <path d="M28 20 L96 16 M28 64 L96 68" strokeWidth="2.4" />
          </g>
          {/* Fig 1: Hex Rice Polishing Screen */}
          <g transform="translate(316,66)">
            <polygon points="39,4 74,20 74,56 39,72 4,56 4,20" fill={`url(#kg-hatch-${fam})`} />
            <polygon points="39,18 60,28 60,48 39,58 18,48 18,28" strokeDasharray="4 3" />
          </g>
          {/* Fig 2: Spiral Milling Roller Shaft */}
          <g transform="translate(382,126)">
            <rect x="6" y="12" width="96" height="24" rx="6" fill={`url(#kg-hatch-${fam})`} />
            <path d="M16 12 L28 36 M36 12 L48 36 M56 12 L68 36 M76 12 L88 36" strokeWidth="2" />
          </g>
          {/* Fig 3: Pulverizer Hammer & Mesh */}
          <g transform="translate(556,74)">
            <circle cx="58" cy="46" r="36" fill={`url(#kg-hatch-${fam})`} />
            <path d="M58 10 V82 M22 46 H94 M33 21 L83 71 M83 21 L33 71" />
            <circle cx="58" cy="46" r="10" />
          </g>
          {/* Fig 5: Digital Ammeter & MCB */}
          <g transform="translate(402,272)">
            <rect x="8" y="10" width="96" height="58" rx="8" fill={`url(#kg-hatch-${fam})`} />
            <circle cx="38" cy="39" r="16" />
            <path d="M38 39 L48 29" strokeWidth="2" />
            <rect x="66" y="24" width="24" height="30" rx="3" />
          </g>
        </g>
      )}

      {fam === "CHAFF_CUTTER" && (
        <g strokeWidth="1.75" opacity="0.82">
          <path d="M205 120 H325 M440 120 H555 M455 310 L385 180" strokeDasharray="5 5" strokeOpacity="0.45" />
          {/* Fig 3: Motor-to-Flywheel V-Belt */}
          <g transform="translate(86,78)">
            <circle cx="24" cy="42" r="18" />
            <circle cx="96" cy="42" r="28" fill={`url(#kg-hatch-${fam})`} />
            <path d="M24 24 L96 14 M24 60 L96 70" strokeWidth="2.4" />
          </g>
          {/* Fig 2: F/N/R Feed Gearbox */}
          <g transform="translate(332,82)">
            <rect x="8" y="10" width="94" height="68" rx="12" fill={`url(#kg-hatch-${fam})`} />
            <circle cx="36" cy="44" r="16" />
            <circle cx="72" cy="44" r="14" />
            <path d="M54 0 V10" strokeWidth="2.6" />
          </g>
          {/* Fig 1: High-Carbon Chaff Cutter Blades */}
          <g transform="translate(556,64)">
            <circle cx="58" cy="42" r="34" strokeDasharray="4 3" />
            <path d="M58 42 L34 10 L50 10 Z M58 42 L82 74 L66 74 Z M58 42 L90 20 L90 36 Z M58 42 L26 64 L26 48 Z" fill={`url(#kg-hatch-${fam})`} />
            <circle cx="58" cy="42" r="7" />
          </g>
          {/* Fig 4: Reversing Drum Switch */}
          <g transform="translate(398,274)">
            <rect x="10" y="10" width="96" height="54" rx="8" fill={`url(#kg-hatch-${fam})`} />
            <circle cx="42" cy="37" r="14" />
            <line x1="42" y1="37" x2="78" y2="24" strokeWidth="3" />
          </g>
        </g>
      )}
    </svg>
  );
}
