import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and conditions governing orders, agricultural machinery supply, payments, and services by KRISHIGEARS INDIA PRIVATE LIMITED.",
  alternates: { canonical: "https://krishigears.com/terms-and-conditions" }
};

export default function TermsAndConditionsPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-12 text-foreground">
      <h1 className="text-3xl font-bold tracking-tight">Terms and Conditions</h1>
      <p className="mt-3 text-sm text-zinc-400">Last updated: 26 December 2026</p>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">1. Corporate Identity &amp; Operating Brands</h2>
        <p className="leading-relaxed text-zinc-300">
          These Terms and Conditions constitute a legally binding agreement between you (&ldquo;Customer&rdquo;, &ldquo;Buyer&rdquo;, or &ldquo;User&rdquo;) and <strong>KRISHIGEARS INDIA PRIVATE LIMITED</strong> (&ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;), a private limited company incorporated under the laws of India.
        </p>
        <p className="leading-relaxed text-zinc-300">
          <strong>Operating Brands &amp; Portals:</strong> KRISHIGEARS INDIA PRIVATE LIMITED operates two specialized agricultural machinery channels:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-zinc-300 text-sm">
          <li><strong>KrishiGears</strong> (<code>https://krishigears.com</code> &amp; <code>https://erp.krishigears.in</code>): The B2B machinery manufacturing, wholesale dealer distribution, institutional procurement, and OEM spare parts division.</li>
          <li><strong>FarmingTools.in</strong> (<code>https://farmingtools.in</code>): The official consumer / direct-to-farmer retail e-commerce storefront for retail purchase of farm equipment, tools, sprayers, and accessories.</li>
        </ul>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 text-xs text-zinc-300 space-y-1 font-mono">
          <div><strong>Corporate Name:</strong> KRISHIGEARS INDIA PRIVATE LIMITED</div>
          <div><strong>Operating Brands:</strong> KrishiGears &amp; FarmingTools.in</div>
          <div><strong>CIN:</strong> U46539RJ2026PTC117758</div>
          <div><strong>GSTIN:</strong> 08AANCK2216L1ZA · PAN: AANCK2216L · TAN: JPRK10437A</div>
          <div><strong>Registered Office:</strong> Flat No.: T5-202, Mahima Shubh Nilay Apartments, Jaisinghpura, Ajmer Road, Jaipur, Rajasthan 302026, India</div>
          <div><strong>Corporate Emails:</strong> billing@krishigears.com / support@krishigears.com / support@farmingtools.in</div>
          <div><strong>Customer Helpline:</strong> +91 60060 78815 (Mon–Sat, 9:30 AM – 6:30 PM IST)</div>
        </div>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">2. Scope of Services &amp; Products</h2>
        <p className="leading-relaxed text-zinc-300">
          KRISHIGEARS INDIA PRIVATE LIMITED provides agricultural machinery and implements through its brand portals:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-zinc-300 text-sm">
          <li><strong>B2B Wholesale &amp; Dealerships (KrishiGears):</strong> Serving machinery dealerships, district distributors, FPOs, and custom hiring centres with 7.5HP/9HP power weeders, back-rotary tillers, post hole diggers, and bulk OEM spares. Orders are supported by formal GST invoices, transit e-way bills, and dealer agreements.</li>
          <li><strong>Consumer &amp; Retail E-Commerce (FarmingTools.in):</strong> Serving individual farmers, landscapers, and orchardists across India with direct parcel dispatches, genuine attachments, handheld sprayers, and brush cutter components.</li>
        </ul>
        <p className="leading-relaxed text-zinc-300 text-sm">
          All machines are dispatched against confirmed order and undergo pre-dispatch quality verification at the assigned partner OEM dispatch depot prior to crating and transport handover.
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">3. Order Booking &amp; Payment Gateway Terms</h2>
        <p className="leading-relaxed text-zinc-300">
          Commercial machinery orders placed via KrishiGears or tele-sales operate on a standard token advance booking model (₹2,500 machinery booking deposit online on KrishiGears) or formal proforma invoice, with remaining balance payable upon delivery at the destination transport hub or authorized dealer location. Direct farmer retail orders on FarmingTools.in require a ₹1,500 token advance or full prepaid payment.
        </p>
        <p className="leading-relaxed text-zinc-300">
          All online payments across both <strong>KrishiGears</strong> and <strong>FarmingTools.in</strong> (including UPI, NetBanking, Debit/Credit Cards, and Wallets) are processed securely through RBI-authorized payment aggregators, specifically <strong>Razorpay</strong>, under the verified corporate merchant account of <strong>KRISHIGEARS INDIA PRIVATE LIMITED</strong>.
        </p>
        <p className="leading-relaxed text-zinc-300 text-sm">
          We do not capture, record, or store raw payment card credentials, CVVs, or internet banking credentials on our application servers. All transactions are protected by end-to-end 256-bit SSL encryption.
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">4. Pricing, Invoicing &amp; Taxes</h2>
        <p className="leading-relaxed text-zinc-300">
          All prices displayed on our website and in official proforma invoices are in Indian Rupees (INR) and are inclusive of applicable Goods and Services Tax (GST) under official HSN codes (e.g. HSN 8432 for power weeders, tillers, and agricultural implements). Formal GST tax invoices are generated under GSTIN 08AANCK2216L1ZA upon final dispatch.
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">5. Delivery, Shipping &amp; Transit Hubs</h2>
        <p className="leading-relaxed text-zinc-300">
          Machinery is dispatched via established commercial freight carriers (including V-Trans, TCI Freight, and Delhivery) to the authorized transport hub nearest to the buyer&rsquo;s pin code. Standard transit timelines are 3 to 7 business days depending on geographical location. A Lorry Receipt (Bilty) number is provided to the buyer for live tracking. Buyers must inspect machinery upon pickup at the transport godown before taking delivery.
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">6. Warranty, Transit Damage &amp; After-Sales Support</h2>
        <p className="leading-relaxed text-zinc-300">
          <strong>KrishiGears &amp; Authorized-Brand Machines</strong> (purchased directly from KRISHIGEARS INDIA PRIVATE LIMITED) carry a <strong>1-Year Standard Service Warranty</strong> (12 months from the GST invoice date): <strong>free remote video diagnosis and waived repair labour</strong> at our RMA-designated service hub. Core manufacturing-defect parts (e.g., engine block, crankshaft, piston, cylinder head, gearbox casting) are covered strictly <strong>back-to-back where approved by the OEM</strong> under the model&rsquo;s stated term. Wear parts, consumables, non-defect parts, local mechanic fees (if chosen), and two-way warranty-service freight (at the buyer&rsquo;s risk) are payable by the customer. <strong>Generic / unbranded and engine-code items carry no warranty</strong> (sold as-is after pre-dispatch verification). <strong>No 2nd-year or extended warranty plan is offered.</strong>
        </p>
        <p className="leading-relaxed text-zinc-300">
          <strong>Damaged in Transit (Mandatory Video Proof &mdash; Part-Only Dispatch):</strong> Where genuine physical damage or breakage occurred during transport (not cosmetic crate scuffs, normal wear and tear, or post-unpacking damage), KrishiGears will dispatch the broken replacement part directly (part-only dispatch; no part or standard courier charge once verified) provided <strong>both</strong> (1) a <strong>pre-dispatch video</strong> confirms the unit was intact before shipping and (2) the buyer submits an <strong>unedited continuous unboxing video within 48 hours of delivery</strong> clearly showing the sealed outer crate/packaging, shipping label/LR, exact breakage, and <strong>engine plate / serial nameplate</strong>. Buyers should also mark visible outer damage on the LR/Bilty before signing to support carrier recovery. Concealed internal damage inside an intact crate is assessed strictly via the 48-hour unboxing video.
        </p>
        <p className="leading-relaxed text-zinc-300">
          <strong>Conditions &amp; Exclusions:</strong> Valid GST invoice (08AANCK2216L1ZA), intact original engine plate/serial number, first buyer only (non-transferable), and operation within manual limits and recommended fuel/oil grades. Excludes consumables/wear parts (chains, cutters, blades, tines, trimmer heads, V-belts, oil seals, filters, spark plugs, injectors, carbon brushes, hoses, batteries, tyres, lubricants), overloading, rock/foreign-object impact, dry-running, water/submersion, fire, voltage surge, rust/improper storage, unauthorized disassembly/modification, and damage directly caused by wrong fuel/oil or incompatible aftermarket parts. Claims start via WhatsApp (+91 60060 78815) or email (support@krishigears.com); physical units ship only to the RMA-designated service hub after remote triage. Full terms: <Link href="/warranty-and-support" className="underline underline-offset-4 text-lime-400">Warranty &amp; Support Policy</Link>.
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">7. Cancellations, Token Amount &amp; Refunds</h2>
        <p className="leading-relaxed text-zinc-300">
          Our cancellation and refund policies are published as dedicated pages and form an integral part of these Terms:
        </p>
        <ul className="list-disc pl-5 space-y-1 text-zinc-300">
          <li><Link href="/cancellation-policy" className="underline underline-offset-4 text-lime-400">Cancellation Policy</Link>: For buyer change-of-mind cancellations, balance-payment delay, or delivery refusal, the <strong>booking / token amount is non-refundable</strong>. This does not apply if KrishiGears cancels or cannot supply the confirmed item.</li>
          <li><Link href="/refund-policy" className="underline underline-offset-4 text-lime-400">Refund and Return Policy</Link>: No change-of-mind returns after dispatch on heavy machinery; verified wrong-item, transit-damage, or DOA defect claims within 48 hours and excess-balance refunds (5&ndash;7 business days via original payment method).</li>
        </ul>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">8. Limitation of Liability</h2>
        <p className="leading-relaxed text-zinc-300">
          To the maximum extent permitted by applicable Indian law, KRISHIGEARS INDIA PRIVATE LIMITED shall not be liable for any indirect, incidental, punitive, or consequential damages resulting from the use or inability to use the equipment, crop yield fluctuations, machine downtime, labour hire, or unauthorized machine modifications. Total aggregate liability under any claim shall not exceed the GST invoice value paid by the customer for the specific order. Subject to mandatory rights under the Consumer Protection Act, 2019 where applicable.
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">9. Governing Law &amp; Jurisdiction</h2>
        <p className="leading-relaxed text-zinc-300">
          These Terms and Conditions and all purchase contracts shall be governed by and construed in accordance with the laws of India. Any disputes, claims, or controversies arising out of or related to these terms, commercial invoices, or product supply shall be subject to the exclusive jurisdiction of the competent courts in <strong>Jaipur, Rajasthan, India</strong>.
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">10. Statutory Grievance Redressal Mechanism</h2>
        <p className="leading-relaxed text-zinc-300 text-sm">
          In accordance with the Consumer Protection Act, 2019 and the Consumer Protection (E-Commerce) Rules, 2020, the contact details of the designated Grievance Officer are provided below:
        </p>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 text-xs text-zinc-300 space-y-1.5 font-mono">
          <div><strong>Grievance Officer:</strong> Naresh Singh Bhau</div>
          <div><strong>Designation:</strong> Director &amp; Grievance Officer</div>
          <div><strong>Company:</strong> KRISHIGEARS INDIA PRIVATE LIMITED</div>
          <div><strong>Address:</strong> Flat No.: T5-202, Mahima Shubh Nilay Apartments, Jaisinghpura, Ajmer Road, Jaipur, Rajasthan 302026, India</div>
          <div><strong>Email:</strong> <a href="mailto:grievance@krishigears.com" className="text-lime-400 underline">grievance@krishigears.com</a> / <a href="mailto:support@krishigears.com" className="text-lime-400 underline">support@krishigears.com</a></div>
          <div><strong>Phone:</strong> +91 60060 78815 (Mon–Sat, 10:00 AM – 5:00 PM IST)</div>
          <div className="pt-2 text-zinc-400 font-sans text-xs">
            <strong>Grievance Redressal SLA:</strong> The Grievance Officer shall acknowledge receipt of any consumer or dealer complaint within <strong>48 hours</strong> and resolve the complaint within <strong>30 days</strong> from the date of receipt.
          </div>
        </div>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">11. Contact Information</h2>
        <p className="leading-relaxed text-zinc-300">
          For inquiries or commercial notices regarding these Terms, please contact:
        </p>
        <p className="text-sm text-zinc-300">
          Compliance Desk, KRISHIGEARS INDIA PRIVATE LIMITED<br />
          Email: <a href="mailto:billing@krishigears.com" className="underline text-lime-400">billing@krishigears.com</a> / <a href="mailto:support@krishigears.com" className="underline text-lime-400">support@krishigears.com</a><br />
          Phone: +91 60060 78815 (Mon–Sat, 9:30 AM – 6:30 PM IST)
        </p>
      </section>

      <div className="mt-12 pt-6 border-t border-zinc-800 flex flex-wrap gap-4 text-sm">
        <Link href="/privacy-policy" className="text-zinc-400 hover:text-lime-400 underline underline-offset-4">Privacy Policy</Link>
        <Link href="/refund-policy" className="text-zinc-400 hover:text-lime-400 underline underline-offset-4">Refund Policy</Link>
        <Link href="/cancellation-policy" className="text-zinc-400 hover:text-lime-400 underline underline-offset-4">Cancellation Policy</Link>
        <Link href="/contact" className="text-zinc-400 hover:text-lime-400 underline underline-offset-4">Contact Us</Link>
      </div>
    </article>
  );
}
