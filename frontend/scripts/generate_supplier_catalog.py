#!/usr/bin/env python3
"""Generate the B2B KrishiGears-branded catalogue from the farmingtools.in supplier snapshot.

Reads  : frontend/src/data/farmingtools_supplier_snapshot.json
Writes : frontend/src/data/supplierCatalog.generated.js   (export const SUPPLIER_PRODUCTS = [...])
         frontend/src/data/supplierMedia.server.json      (server-only filename -> upstream CDN URL map)

Rules (owner directive 2026-12-20):
  * Only non-rival supplier products (Balwaan + Neptune stay excluded — exited rivals).
  * Every product is presented as a KrishiGears model: model = "KG-" + supplier model code.
  * Naming is smart: keep an explicit supplier model code when the title carries one,
    otherwise build the code from the product type + key specs/flags
    (e.g. "RBD 50cc Backpack Brush Cutter with Chainsaw" -> KG-BC-50CC-BP-CS).
  * Collisions are disambiguated with distinguishing title words (KAMA, HD2, 30L...)
    and finally a numeric suffix, so all model codes and slugs are unique.
  * B2B is quote-only: no price field is emitted (same as existing quote-only entries).
  * Supplier brand names are scrubbed from every visible string.
  * HSN/GST follow the founder policy in ops-hub catalog_data/hsn_decision_policy.json.
"""
from __future__ import annotations

import html
import json
import re
import sys
import unicodedata
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]          # krishigears-website/
FRONTEND = ROOT / "frontend"
SNAPSHOT = FRONTEND / "src" / "data" / "farmingtools_supplier_snapshot.json"
OUT = FRONTEND / "src" / "data" / "supplierCatalog.generated.js"
MEDIA_OUT = FRONTEND / "src" / "data" / "supplierMedia.server.json"

EXCLUDED_VENDORS = {"KrishiGears", "Balwaan", "Neptune"}

VENDOR_PHRASES = {
    "Double Wolf": ["double wolf"],
    "X1 Power": ["x1 power"],
    "Riga Italy": ["riga italy", "riga"],
    "Royal Kissan": ["royal kissan"],
    "MITSUYAMA": ["mitsuyama"],
    "REALLY": ["really agritech", "really"],
    "LEO": ["leo"],
    "Mecstroke": ["mecstroke"],
    "RBD": ["rbd"],
    "Vardhman": ["vardhman"],
    "Sun": ["sun"],
    "ANDAVAR": ["andavar"],
}

CAT_ABBR = {
    "Power Weeders": "PW", "Brush Cutters": "BC", "Sprayers": "SP", "Water Pumps": "WP",
    "Power Reapers": "PR", "Lawn Mowers": "LM", "Htp Sprayers": "HS", "HTP Sprayers": "HS",
    "Earth Augers": "EA", "Chainsaws": "CS", "Chaff Cutters": "CC", "Seeders": "SD",
    "Pressure Washers": "PSW", "Rice Mills": "RM", "Combined Processing Machines": "CPM",
    "Air Compressors": "AC", "Wood Chippers & Shredders": "WC", "Fogging Machines": "FG",
    "Grass & Stubble Mowers": "SM", "Tea Harvesters": "TH", "Hose Pipes": "HP",
    "Leaf Blowers": "LB", "Engines & Motors": "EN", "Threshers & Winnowers": "TW",
    "Water Pump Accessories": "WPA", "Hedge Trimmers": "HT", "Grinders & Crushers": "GC",
    "Trimmer Heads & Lines": "TL", "Cultivators": "CV", "Oil Mills": "OM",
    "Rice Transplanters": "RT", "Torches & Lighting": "TR", "Earth Auger Bits": "EAB",
    "Tiller Attachments": "TA", "Chainsaw Accessories": "CSA", "Brush Cutter Blades": "BCB",
    "Portable Trenchers": "TRN", "Spare Parts": "SP",
}

# product_type -> B2B category slug
CATEGORY_MAP = {
    "Power Weeders": "power-weeders", "Cultivators": "power-weeders",
    "Brush Cutters": "brush-cutters", "Brush Cutter Blades": "brush-cutters",
    "Trimmer Heads & Lines": "brush-cutters",
    "Power Reapers": "crop-reapers", "Rice Transplanters": "crop-reapers",
    "Lawn Mowers": "lawn-mowers", "Grass & Stubble Mowers": "lawn-mowers",
    "Hedge Trimmers": "lawn-mowers",
    "Earth Augers": "earth-augers", "Earth Auger Bits": "earth-augers",
    "Rice Mills": "food-processing-machinery",
    "Combined Processing Machines": "food-processing-machinery",
    "Grinders & Crushers": "food-processing-machinery", "Oil Mills": "food-processing-machinery",
    "Tiller Attachments": "power-weeder-spare-parts", "Spare Parts": "power-weeder-spare-parts",
}
DEFAULT_CATEGORY = "farm-machinery"

# product_type -> (HSN, GST%) per founder policy (hsn_decision_policy.json)
HSN_MAP = {
    "Power Weeders": ("8432", 5), "Cultivators": ("8432", 5), "Seeders": ("8432", 5),
    "Earth Augers": ("8432", 5), "Earth Auger Bits": ("8432", 5),
    "Earth Auger Extension Rods": ("8432", 5), "Tiller Attachments": ("8432", 5),
    "Portable Trenchers": ("8432", 5), "Rice Transplanters": ("8432", 5),
    "Power Reapers": ("8433", 5), "Lawn Mowers": ("8433", 5), "Grass & Stubble Mowers": ("8433", 5),
    "Threshers & Winnowers": ("8433", 5),
    "Chaff Cutters": ("8436", 5), "Tea Harvesters": ("8436", 5), "Dairy Machines": ("8436", 5),
    "Sprayers": ("8424", 5), "HTP Sprayers": ("8424", 5), "Htp Sprayers": ("8424", 5),
    "Fogging Machines": ("8424", 18), "Sprayer Accessories": ("8424", 18),
    "Water Pumps": ("8413", 18), "Water Pump Accessories": ("8413", 18),
    "Air Compressors": ("8414", 18),
    "Engines & Motors": ("8407", 18),
    "Wood Chippers & Shredders": ("8465", 18),
    "Chainsaws": ("8467", 18), "Chainsaw Accessories": ("8467", 18),
    "Chainsaw Chains": ("8467", 18), "Guide Bars": ("8467", 18),
    "Leaf Blowers": ("8467", 18),
    "Pressure Washers": ("8467", 18), "Brush Cutters": ("8467", 18),
    "Brush Cutter Spare Parts": ("8467", 18),
    "Trimmer Heads & Lines": ("8467", 18), "Hedge Trimmers": ("8467", 18),
    "Brush Cutter Blades": ("8202", 18),
    "Rice Mills": ("8437", 18), "Combined Processing Machines": ("8437", 18),
    "Grinders & Crushers": ("8437", 18),
    "Oil Mills": ("8438", 18), "Sugarcane Machines": ("8438", 18),
    "Food Dehydrators": ("8419", 18), "Commercial Food Dehydrators": ("8419", 18),
    "Oils & Lubricants": ("2710", 18),
    "Hose Pipes": ("3917", 18),
    "Torches & Lighting": ("8513", 18),
    "Spare Parts": ("8467", 18),
}

GENERIC_WORDS = set("""
power weeder weeders tiller tillers brush cutter cutters lawn mower mowers sprayer sprayers pump pumps
chainsaw chainsaws chaff reaper reapers seeder seeders earth auger augers pressure washer washers rice mill
mills combined processing machines machine air compressor compressors wood chipper chippers shredders fogging
grass stubble tea harvesters hose pipes leaf blowers engine engines motors threshers winnowers water
accessories hedge trimmers stone type new back rotary front self propelled walk behind electric petrol
diesel battery manual drum side pack backpack with without and for the of standard heavy duty pro premium
mini max model
""".split())

UNIT_RE = re.compile(
    r"(?<![\w\-])\d+(?:\.\d+)?\s*"
    r"(?:HP|hp|Hp|CC|cc|Cc|KW|kW|kw|W|w|V|v|Ah|AH|mm|MM|L|ltr|Ltr|LITRE|litre|Litre|KG|kg|inch|Inch|INCH)(?![\w\-])"
)
TOK_RE = re.compile(r"[A-Za-z0-9]+(?:[./-][A-Za-z0-9]+)*")
SPEC_ONLY_RE = re.compile(
    r"^(?:\d+(?:\.\d+)?(?:[- ]?(?:CC|HP|L|INCH|IN|V|AH|MM|KG|W|KW|T))?|[1-4][- ]?IN[- ]1|\d+X\d+|\d+[-–]\d+)$",
    re.I,
)
SPEC_UNIT_TOKEN_RE = re.compile(r"^(?:\d+(?:\.\d+)?[- ]?(?:CC|HP|L|INCH|IN|V|AH|MM|KG|W|KW|T)|\d+X\d+|\d+-\d+)$", re.I)


def norm_ws(s: str) -> str:
    return re.sub(r"\s+", " ", (s or "")).strip()


def strip_vendor(title: str, vendor: str) -> str:
    t = (title or "").strip()
    for _ in range(2):
        changed = False
        for ph in sorted(VENDOR_PHRASES.get(vendor, [vendor.lower()]), key=len, reverse=True):
            m = re.match(r"(?i)" + re.escape(ph) + r"(?=[\s\-–|:,]|$)[\s\-–|:,]*", t)
            if m:
                t = t[m.end():].strip()
                changed = True
                break
        if not changed:
            break
    return t.strip()


def clean_code(s: str) -> str:
    s = s.upper().replace("/", "-").replace(".", "-")
    s = re.sub(r"[^A-Z0-9]+", "-", s)
    s = re.sub(r"-+", "-", s).strip("-")
    if s.startswith("KG-"):
        s = s[3:]
    return s


def title_tokens(title: str, vendor: str) -> list[str]:
    return [m.group(0) for m in TOK_RE.finditer(UNIT_RE.sub(" ", strip_vendor(title, vendor)))]


ALIAS_TOKENS = {
    "Double Wolf": {"dw", "double", "wolf"},
    "X1 Power": {"x1"},
    "Riga Italy": {"riga", "italy", "ri"},
    "Royal Kissan": {"royal", "kissan", "rk"},
    "MITSUYAMA": {"mitsuyama", "my", "mi"},
    "REALLY": {"really", "rapl", "ra"},
    "LEO": {"leo"},
    "Mecstroke": {"mecstroke", "sm", "ms"},
    "RBD": {"rbd"},
    "Vardhman": {"vardhman", "var"},
    "Sun": {"sun"},
    "ANDAVAR": {"andavar", "and"},
}

# Literal vendor-name prefixes that are dropped from a supplier model code
# ("RBD-PT-7HP" -> "PT-7HP", "X1-JX35" -> "JX35"). Series prefixes such as MY, SM,
# RK or RAPL are part of the supplier's model designation and are kept.
STRIP_MODEL_PREFIX = {"RBD", "X1", "LEO", "SUN", "VAR", "VARDHMAN", "ANDAVAR", "AND"}


def title_model(title: str, vendor: str):
    for tok in title_tokens(title, vendor):
        if not (re.search(r"\d", tok) and re.search(r"[A-Za-z]", tok)):
            continue
        if SPEC_ONLY_RE.match(tok):
            continue
        up = tok.upper()
        head = up.split("-")[0]
        if up in STRIP_MODEL_PREFIX:
            continue  # bare vendor name, not a model
        if head in STRIP_MODEL_PREFIX and "-" in up:
            rest = up.split("-", 1)[1]
            if re.search(r"[A-Za-z]", rest) and re.search(r"\d", rest):
                return rest, tok
            continue
        return tok, tok
    return None, None


def derived_code(title: str, vendor: str, ptype: str) -> str:
    t = strip_vendor(title, vendor)
    parts = [CAT_ABBR.get(ptype, "GEN")]
    for pat, fmt in [
        (r"(?<![\w-])(\d+(?:\.\d+)?)\s*(?:cc|CC)\b", "{}CC"),
        (r"(?<![\w-])(\d+(?:\.\d+)?)\s*(?:HP|hp)\b", "{}HP"),
        (r"(?<![\w-])(\d+(?:\.\d+)?)\s*(?:L|ltr|Ltr|Litre|litre|LTR)\b", "{}L"),
        (r"(?<![\w-])(\d+(?:\.\d+)?)\s*(?:inch|Inch|INCH)\b", "{}IN"),
    ]:
        mm = re.search(pat, t)
        if mm:
            parts.append(fmt.format(mm.group(1)))
    for pat, fl in [
        (r"backpack|back pack", "BP"), (r"side[ -]?pack", "SP"), (r"with chainsaw", "CS"),
        (r"with tiller", "TL"), (r"with seat", "SEAT"), (r"electric", "ELEC"),
        (r"petrol", "PET"), (r"diesel", "DSL"), (r"battery", "BAT"), (r"manual", "MAN"),
        (r"without motor", "NOMOTOR"), (r"with motor", "MOTOR"), (r"aata chakki", "CHAKKI"),
        (r"huller", "HULLER"), (r"destoner", "DSTN"), (r"stone", "STONE"),
        (r"steering", "STEER"), (r"self[ -]propelled", "SELF"), (r"4 in 1", "4IN1"),
        (r"2 in 1", "2IN1"),
    ]:
        if re.search(pat, t, re.I):
            parts.append(fl)
    # one distinguishing word from the title for readability (e.g. ATTACH, DOST)
    for w in re.findall(r"[A-Za-z]{4,}", t):
        if w.lower() not in GENERIC_WORDS:
            parts.append(clean_code(w)[:14])
            break
    return "-".join(parts)


def distinguishing_words(title: str, vendor: str, other_titles: list[str], code: str) -> list[str]:
    def words(x):
        return {w.upper() for w in re.findall(r"[A-Za-z0-9]{2,}", strip_vendor(x, vendor))}

    mine = words(title)
    others = set()
    for ot in other_titles:
        if ot != title:
            others |= words(ot)
    code_parts = set(code.split("-"))
    cand = [
        w for w in (mine - others)
        if w not in code_parts and w.lower() not in GENERIC_WORDS
        and not SPEC_UNIT_TOKEN_RE.match(w) and len(w) <= 10 and re.search(r"[A-Za-z]", w)
    ]
    return sorted(cand, key=lambda w: (0 if w.isalpha() else 1, -len(w), w))


def strip_html(raw: str) -> str:
    t = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", raw or "", flags=re.S | re.I)
    t = re.sub(r"<[^>]+>", " ", t)
    t = html.unescape(t)
    return norm_ws(t)


def plain(fragment: str) -> str:
    t = re.sub(r"<[^>]+>", " ", fragment or "")
    return norm_ws(html.unescape(t))


BOILERPLATE_SPEC_KEYS = {
    "zero-stock direct dispatch", "support & documentation", "order confirmation",
    "delivery", "dispatch", "payment", "ordering", "how to order", "shipping",
}


def _is_spec(k: str, v: str) -> bool:
    if not k or not v or len(k) > 48:
        return False
    if k.lower().rstrip(":") in BOILERPLATE_SPEC_KEYS:
        return False
    if len(v) > 140 or len(v.split()) > 18:
        return False  # sentence / marketing copy, not a spec value
    return True


def parse_specs(body: str) -> dict[str, str]:
    specs: dict[str, str] = {}

    # <tr><td>Key</td><td>Value</td></tr>
    for m in re.finditer(r"<tr[^>]*>\s*<td[^>]*>(.*?)</td>\s*<td[^>]*>(.*?)</td>\s*</tr>", body or "", re.S | re.I):
        k, v = plain(m.group(1)), plain(m.group(2))
        if _is_spec(k, v):
            specs.setdefault(k.rstrip(":").title() if k.isupper() else k.rstrip(":"), v)
        if len(specs) >= 14:
            break

    # <li><strong>Key:</strong> Value</li>  (ft-spec-list)
    for m in re.finditer(r"<li[^>]*>\s*<strong[^>]*>(.*?)</strong>(.*?)</li>", body or "", re.S | re.I):
        k, v = plain(m.group(1)).rstrip(":"), plain(m.group(2)).lstrip(":").strip()
        if _is_spec(k, v):
            specs.setdefault(k, v)
        if len(specs) >= 14:
            break
    return dict(list(specs.items())[:14])


def scrub_vendor_text(text: str, vendor: str) -> str:
    out = text or ""
    for ph in sorted(VENDOR_PHRASES.get(vendor, [vendor]) + [vendor], key=len, reverse=True):
        out = re.sub(r"(?i)\b" + re.escape(ph) + r"\b", "KrishiGears", out)
    # collapse artefacts left behind
    out = re.sub(r"\bKrishiGears\s+KrishiGears\b", "KrishiGears", out)
    out = re.sub(r"\bmanufactured by KrishiGears\b", "supplied by KrishiGears", out)
    return norm_ws(out)


def curated_keys() -> tuple[set[str], set[str]]:
    """Published (non-provisional) slugs + base model codes already in catalog.js."""
    text = (FRONTEND / "src" / "data" / "catalog.js").read_text(encoding="utf-8")
    start = text.index("const CURATED_PRODUCTS = [")
    end = text.index("// KrishiGears-branded B2B catalogue generated")
    region = text[start:end]
    slugs, models = set(), set()
    for m in re.finditer(r'"slug":\s*"([^"]+)"', region):
        head = region[max(0, m.start() - 200):m.start()]
        if '"provisional": true' in head:
            continue  # held back from publication
        slugs.add(m.group(1))
        mm = re.search(r'"model":\s*"([^"]+)"', region[m.end():m.end() + 1500])
        if mm:
            models.add(mm.group(1).split()[0].strip().upper())
    return slugs, models


def build_entries(snapshot: list[dict]) -> tuple[list[dict], dict[str, str]]:
    products = [p for p in snapshot if (p.get("vendor") or "").strip() not in EXCLUDED_VENDORS]

    # --- pass 1: model codes -------------------------------------------------
    rows = []
    for p in products:
        tm, tm_raw = title_model(p["title"], p["vendor"])
        if tm:
            code, src = clean_code(tm), "title"
        else:
            code, src = clean_code(derived_code(p["title"], p["vendor"], p.get("product_type", ""))), "derived"
        rows.append({"p": p, "code": code, "src": src, "tm": tm, "tm_raw": tm_raw})

    # --- pass 2: collision resolution ----------------------------------------
    groups = defaultdict(list)
    for r in rows:
        groups[r["code"]].append(r)
    for code, items in groups.items():
        if len(items) < 2:
            continue
        titles = [i["p"]["title"] for i in items]
        for it in items:
            cand = distinguishing_words(it["p"]["title"], it["p"]["vendor"], titles, code)
            if cand:
                it["code"] = f"{code}-{clean_code(cand[0])}"
        # still colliding -> numeric suffix
        counts = defaultdict(list)
        for it in items:
            counts[it["code"]].append(it)
        for c, lst in counts.items():
            if len(lst) > 1:
                for idx, it in enumerate(sorted(lst, key=lambda x: x["p"]["handle"]), start=1):
                    it["code"] = f"{c}-{idx}"

    # global uniqueness guard
    seen = set()
    for r in rows:
        base, n = r["code"], 1
        while r["code"] in seen:
            n += 1
            r["code"] = f"{base}-{n}"
        seen.add(r["code"])

    # --- pass 3: entry objects ----------------------------------------------
    reserved_slugs, reserved_models = curated_keys()
    entries = []
    media: dict[str, str] = {}
    skipped = []
    for r in rows:
        p = r["p"]
        model = f"KG-{r['code']}"
        slug = "kg-" + r["code"].lower()
        if slug in reserved_slugs or model.upper() in reserved_models:
            skipped.append((p["title"], model))
            continue
        vendor = p["vendor"]
        ptype = p.get("product_type", "")
        title_clean = strip_vendor(p["title"], vendor)
        tm_raw = r.get("tm_raw")
        descriptor = title_clean
        if tm_raw:
            # drop the supplier model token from the visible descriptor (the KG model now carries it)
            descriptor = re.sub(r"(?i)(?<![\w-])" + re.escape(tm_raw) + r"(?![\w-])", " ", title_clean, count=1)
        descriptor = re.sub(r"\(\s*\)", " ", descriptor)
        # split on pipes; drop segments that are only generic category words ("| Power Weeders")
        segs = []
        for seg in re.split(r"\|", descriptor):
            seg = norm_ws(seg).strip(" -–:,.")
            if not seg:
                continue
            toks = [re.sub(r"[^a-z]", "", w.lower()) for w in seg.split()]
            if toks and all(t in GENERIC_WORDS or not t for t in toks):
                continue
            segs.append(seg)
        descriptor = " — ".join(segs)
        descriptor = norm_ws(re.sub(r"\s*[-–:]\s*[-–:]\s*", " — ", descriptor))
        descriptor = re.sub(r"\s+([,.;])", r"\1", descriptor).strip(" -–|:")
        descriptor = scrub_vendor_text(descriptor, vendor)
        descriptor = re.sub(r"\s*[-–—]\s*KrishiGears-[A-Z0-9-]+\b", "", descriptor).strip(" -–—|:")
        # drop any leftover bare vendor alias at the start of the descriptor (X1, RBD, SM...)
        alias_tokens = set(ALIAS_TOKENS.get(vendor, set()))
        while descriptor:
            first = re.split(r"[\s\-–|]+", descriptor, 1)[0].lower()
            if first and first in alias_tokens:
                descriptor = re.sub(r"^[\s\-–|]+", "", descriptor[len(first):]).lstrip(" -–|:")
            else:
                break
        if not descriptor:
            descriptor = ptype or "Agricultural Machinery"

        specs_raw = parse_specs(p.get("body_html", ""))
        specs = {}
        for k, v in specs_raw.items():
            kk = scrub_vendor_text(str(k), vendor)
            vv = scrub_vendor_text(str(v), vendor)
            if kk and vv:
                specs[kk] = vv
        if not specs:
            specs = {"Machine Type": ptype or "Agricultural Machinery"}
        # Always show the authoritative KG model code rather than a scrubbed supplier token (e.g. KrishiGears-CT)
        specs["Model"] = model

        # Bland/generic descriptors ("Power Weeders", "Brush Cutters") get spec flavour
        if len(descriptor.split()) <= 3 and all(
            re.sub(r"[^a-z]", "", w.lower()) in GENERIC_WORDS for w in descriptor.split() if w.strip()
        ):
            pt_norm = re.sub(r"[^a-z]", "", (ptype or "").lower())
            flavour = []
            for k, v in specs.items():
                if k == "Model" or not v:
                    continue
                low = str(v).lower()
                if "krishigears" in low or "product name" in low:
                    continue
                if re.sub(r"[^a-z]", "", low) == pt_norm:
                    continue
                flavour.append(str(v))
            flavour = flavour[:2]
            if flavour:
                descriptor = f"{ptype or descriptor} — " + " · ".join(flavour)
        name = norm_ws(f"KrishiGears {model} {descriptor}")
        hsn, gst = HSN_MAP.get(ptype, ("8467", 18))
        cat = CATEGORY_MAP.get(ptype, DEFAULT_CATEGORY)

        features = [f"KrishiGears {model} — {descriptor}"]
        for k, v in list(specs.items())[:5]:
            features.append(f"{k}: {v}")
        features.append(f"GST tax invoice (HSN {hsn} · {gst}% GST) with pan-India dispatch")

        raw_images = [u for u in (p.get("images") or []) if isinstance(u, str) and u.startswith("http")][:6]
        images = []
        for idx, url in enumerate(raw_images, start=1):
            ext = ".jpg"
            m_ext = re.search(r"\.(jpe?g|png|webp|avif)(?:[?#]|$)", url, re.I)
            if m_ext:
                ext = "." + m_ext.group(1).lower().replace("jpeg", "jpg")
            fname = f"{slug}-{idx}{ext}"
            images.append(f"/media/catalog/{fname}")
            media[fname] = url

        entries.append({
            "brand": "KrishiGears",
            "slug": slug,
            "category": cat,
            "featured": False,
            "name": name[:160],
            "model": model,
            "badges": ["B2B Quote", "GST Billed"],
            "images": images,
            "specs": specs,
            "features": features,
            "warranty": "1-Year Standard Service Warranty (free remote video diagnosis & repair labour; OEM manufacturing-defect core parts back-to-back where approved; wear parts, consumables & two-way freight payable by customer). Generic/unbranded & engine-code items: no warranty. No 2nd-year plan. Token non-refundable on change of mind. Transit damage: broken replacement part dispatched with pre-dispatch + 48-hr unedited unboxing video showing engine plate/serial. Terms apply.",
            "hsn": hsn,
            "gst": gst,
            "product_type": ptype,
        })
    if skipped:
        print(f"skipped {len(skipped)} supplier products already covered by curated KrishiGears models:")
        for t, m in skipped:
            print(f"  - {m}: {t[:70]}")
    return entries, media


def main() -> int:
    snapshot = json.loads(SNAPSHOT.read_text(encoding="utf-8"))
    entries, media = build_entries(snapshot)

    # report
    by_cat = defaultdict(int)
    for e in entries:
        by_cat[e["category"]] += 1
    print(f"supplier snapshot: {len(snapshot)} products -> generated {len(entries)} KrishiGears B2B entries")
    for k in sorted(by_cat):
        print(f"  {by_cat[k]:3d}  {k}")
    assert len({e['slug'] for e in entries}) == len(entries), "slug collision"
    assert len({e['model'] for e in entries}) == len(entries), "model collision"

    payload = json.dumps(entries, ensure_ascii=False, indent=0)
    media_payload = json.dumps(media, ensure_ascii=False, indent=0)
    OUT.write_text(
        "// AUTO-GENERATED by scripts/generate_supplier_catalog.py — do not edit by hand.\n"
        "// Source: frontend/src/data/farmingtools_supplier_snapshot.json (live farmingtools.in suppliers,\n"
        "// non-rival vendors only). Models use the KG- prefix; listings are quote-only.\n"
        "// Images are served through /media/catalog/<file> (neutral filenames); upstream CDN URLs live\n"
        "// exclusively in server-only supplierMedia.server.json so client bundles never import them.\n"
        f"export const SUPPLIER_PRODUCTS = {payload};\n",
        encoding="utf-8",
    )
    MEDIA_OUT.write_text(f"{media_payload}\n", encoding="utf-8")
    print(f"wrote {OUT.relative_to(ROOT)} ({OUT.stat().st_size // 1024} KB)")
    print(f"wrote {MEDIA_OUT.relative_to(ROOT)} ({MEDIA_OUT.stat().st_size // 1024} KB)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
