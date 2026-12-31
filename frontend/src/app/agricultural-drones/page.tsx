import type { Metadata } from "next";
import Link from "next/link";

// Neutral OEM-unnamed B2B agricultural drone procurement hub.
// Add specific OEM names, logos, TC numbers, or media ONLY after written OEM authorization is signed.

export const metadata: Metadata = {
  title: "DGCA Type-Certified Agricultural Drones (10L & 16L) — B2B & FPO Quote | KrishiGears",
  description:
    "Order-per-sale B2B quotes for DGCA Type-Certified 10L & 16L agricultural drones across India (HSN 8806 @ 5% GST). Honest ownership costs, SMAM / RajKisan Saathi guide, and CHC/FPO procurement support.",
  alternates: { canonical: "https://krishigears.com/agricultural-drones" },
  robots: { index: true, follow: true },
};

const WA_NUMBER = "916006078815";

const MODELS = [
  {
    id: "10l",
    badge: "10L Class · DGCA Type-Certified",
    title: "10L Agricultural Spraying Drone",
    tc: "Verified on eGCA (shared on written quotation)",
    tank: "10 Litre",
    coverage: "~20–30 acres/day (multi-battery)",
    bestFor: "Individual operators & fragmented plots",
    waText:
      "Hi KrishiGears B2B Desk, please share the verified OEM quote, DGCA TC datasheet, and battery bundle for a 10L agricultural drone.",
  },
  {
    id: "16l",
    badge: "16L Class · DGCA Type-Certified",
    title: "16L Agricultural Spraying Drone",
    tc: "Verified on eGCA (shared on written quotation)",
    tank: "16 Litre",
    coverage: "~30–45+ acres/day (multi-battery)",
    bestFor: "CHCs, FPOs, SHGs & commercial spray fleets",
    waText:
      "Hi KrishiGears B2B Desk, please share the verified OEM quote, DGCA TC datasheet, and battery bundle for a 16L agricultural drone.",
  },
];

export default function AgriculturalDronesPage() {
  return (
    <main className="mx-auto max-w-[1400px] px-4 pt-[100px] pb-24 text-[#0F172A] md:px-6 md:pt-[116px] md:pb-16">
      <section className="rounded-[24px] border border-[#CBD5E1] bg-white p-6 md:p-10">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1 font-mono text-xs font-bold uppercase text-[#166534]">
            DGCA Type-Certified Only
          </span>
          <span className="rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-3 py-1 font-mono text-xs font-bold uppercase text-[#92400E]">
            HSN 8806 · 5% GST
          </span>
          <span className="rounded-full border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-1 font-mono text-xs font-bold uppercase text-[#334155]">
            B2B / FPO / CHC Quote Only
          </span>
        </div>

        <h1 className="mt-4 max-w-3xl text-balance text-3xl font-extrabold tracking-tight text-[#0F172A] md:text-5xl">
          DGCA Type-Certified Agricultural Drones (10L &amp; 16L)
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#334155]">
          Zero-inventory, order-per-sale procurement for FPOs, Custom Hiring Centres (CHCs), agri-dealers, and spray contractors across India. Supplied strictly under the certified OEM brand name with GST tax invoice, eGCA/UIN guidance, and transparent total-cost disclosure.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
              "Hi KrishiGears B2B Desk, I need a quotation and RajKisan/SMAM subsidy check for a DGCA-certified 10L or 16L agricultural drone."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-[#052E16] hover:opacity-95"
          >
            Request Quote on WhatsApp
          </a>
          <Link
            href="/bulk-order"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#15803D] px-5 py-3 text-sm font-bold text-white hover:bg-[#166534]"
          >
            Submit FPO / Fleet RFQ
          </Link>
          <a
            href="#compare"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#CBD5E1] bg-white px-5 py-3 text-sm font-bold text-[#0F172A] hover:border-[#15803D]"
          >
            Compare 10L vs 16L
          </a>
        </div>
      </section>

      <section className="mt-10 grid gap-5 md:grid-cols-2">
        {MODELS.map((m) => (
          <article
            key={m.id}
            className="rounded-[20px] border border-[#CBD5E1] bg-white p-6 transition hover:border-[#15803D]"
          >
            <span className="inline-block rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1 font-mono text-xs font-bold uppercase text-[#166534]">
              {m.badge}
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-[#0F172A]">{m.title}</h2>
            <p className="mt-1 font-mono text-xs font-semibold text-[#475569] tabular-nums">
              {m.tc} · Accepting Inquiries — Price on Request
            </p>
            <dl className="mt-4 space-y-2 text-sm text-[#334155]">
              <div className="flex justify-between gap-4 border-b border-[#E2E8F0] pb-2">
                <dt className="text-[#475569]">Tank / Payload</dt>
                <dd className="font-semibold tabular-nums">{m.tank}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#E2E8F0] pb-2">
                <dt className="text-[#475569]">Typical Daily Acreage</dt>
                <dd className="font-semibold tabular-nums">{m.coverage}</dd>
              </div>
              <div className="flex justify-between gap-4 pb-1">
                <dt className="text-[#475569]">Best Fit</dt>
                <dd className="text-right font-semibold">{m.bestFor}</dd>
              </div>
            </dl>
            <a
              href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(m.waText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#15803D] px-4 py-3 text-sm font-bold text-white hover:bg-[#166534]"
            >
              Get Verified {m.tank} Quote
            </a>
          </article>
        ))}
      </section>

      <section id="compare" className="mt-10 scroll-mt-[132px]">
        <h2 className="text-2xl font-extrabold tracking-tight text-[#0F172A]">
          10L vs 16L — Procurement Comparison
        </h2>
        <div className="mt-4 overflow-x-auto rounded-[18px] border border-[#CBD5E1] bg-white">
          <table className="w-full min-w-[560px] border-separate border-spacing-0 text-left text-sm tabular-nums">
            <thead>
              <tr className="bg-[#F8FAFC] text-[#0F172A]">
                <th className="border-b border-[#E2E8F0] px-4 py-3 font-bold">Criteria</th>
                <th className="border-b border-[#E2E8F0] px-4 py-3 font-bold">10L Class</th>
                <th className="border-b border-[#E2E8F0] px-4 py-3 font-bold">16L Class</th>
              </tr>
            </thead>
            <tbody className="text-[#334155]">
              <tr>
                <td className="border-b border-[#E2E8F0] px-4 py-3 font-semibold">Primary Buyer</td>
                <td className="border-b border-[#E2E8F0] px-4 py-3">Individual farmers &amp; small operators</td>
                <td className="border-b border-[#E2E8F0] px-4 py-3">CHCs, FPOs, SHGs &amp; commercial fleets</td>
              </tr>
              <tr className="bg-[#F8FAFC]">
                <td className="border-b border-[#E2E8F0] px-4 py-3 font-semibold">Field Profile</td>
                <td className="border-b border-[#E2E8F0] px-4 py-3">Fragmented plots, easy relocation</td>
                <td className="border-b border-[#E2E8F0] px-4 py-3">Large contiguous paddy / cotton / sugarcane</td>
              </tr>
              <tr>
                <td className="border-b border-[#E2E8F0] px-4 py-3 font-semibold">Indicative Market Range (RTF)</td>
                <td className="border-b border-[#E2E8F0] px-4 py-3">₹3.5L–₹7L+ (bundle dependent)</td>
                <td className="border-b border-[#E2E8F0] px-4 py-3">₹4.5L–₹10L+ (bundle dependent)</td>
              </tr>
              <tr className="bg-[#F8FAFC]">
                <td className="px-4 py-3 font-semibold">GST &amp; HSN</td>
                <td className="px-4 py-3">HSN 8806 @ 5% (spares/batteries separate)</td>
                <td className="px-4 py-3">HSN 8806 @ 5% (spares/batteries separate)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10 grid gap-5 md:grid-cols-2">
        <div className="rounded-[20px] border border-[#FDE68A] bg-[#FFFBEB] p-6 text-[#92400E]">
          <h2 className="text-xl font-extrabold">Subsidy &amp; RajKisan Saathi Compliance</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
            <li><strong>SMAM:</strong> 40%–50% (capped ~₹4L–₹5L); FPO/institutional schemes up to 75%.</li>
            <li><strong>Namo Drone Didi:</strong> Up to 80% (capped ₹8L) for eligible women SHGs.</li>
            <li><strong>Rajasthan Portal:</strong> Check dynamic empanelled lists on <code>rajkisan.rajasthan.gov.in</code> and secure online approval <em>before</em> purchase.</li>
            <li><strong>DGCA Rule:</strong> Uncertified assemblies cannot claim subsidy, insurance, or legal commercial flying.</li>
          </ul>
        </div>

        <div className="rounded-[20px] border border-[#CBD5E1] bg-[#F8FAFC] p-6 text-[#334155]">
          <h2 className="text-xl font-extrabold text-[#0F172A]">Hidden Costs &amp; Policy Disclosure</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
            <li><strong>Batteries &amp; charging:</strong> 8–12 min loaded flight; plan ₹50K–₹1.5L extra for spare packs (~300–400 cycles), fast charger &amp; generator.</li>
            <li><strong>RPTO Pilot Licence:</strong> Mandatory even on own land (typically ₹25,000–₹1,00,000).</li>
            <li><strong>No white-labeling:</strong> Sold strictly under verified OEM brand &amp; exact DGCA TC model.</li>
            <li>
              <strong>Policies:</strong>{" "}
              <Link href="/warranty-and-support" className="font-semibold text-[#15803D] underline">
                Year-1 service warranty &amp; 48-hr transit damage
              </Link>{" "}
              ·{" "}
              <Link href="/cancellation-policy" className="font-semibold text-[#15803D] underline">
                Non-refundable booking token
              </Link>
              .
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
