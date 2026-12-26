import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Refund and Return Policy",
  description: "Official refund and return policy for agricultural machinery, token advances, and spare parts by KRISHIGEARS INDIA PRIVATE LIMITED.",
  alternates: { canonical: "https://krishigears.com/refund-policy" }
};

export default function RefundPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-12 text-foreground">
      <h1 className="text-3xl font-bold tracking-tight">Refund and Return Policy</h1>
      <p className="mt-3 text-sm text-zinc-400">Last updated: 26 December 2026</p>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">1. Overview and Core Principle</h2>
        <p className="leading-relaxed text-zinc-300">
          At <strong>KRISHIGEARS INDIA PRIVATE LIMITED</strong> (&ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), we stand behind the durability and performance of our agricultural machinery. We maintain a clear, fair, and transparent refund and return policy governing both our B2B commercial platform <strong>KrishiGears</strong> (<code>https://krishigears.com</code>) and our consumer retail storefront <strong>FarmingTools.in</strong> (<code>https://farmingtools.in</code>).
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">2. Booking Token Amount &amp; Change-of-Mind Policy</h2>
        <p className="leading-relaxed text-zinc-300">
          When you place an order for agricultural machinery via KrishiGears, FarmingTools.in, or our sales desk, a booking / token amount is paid online via Razorpay to confirm procurement, pre-dispatch check, and dispatch allocation.
        </p>
        <p className="leading-relaxed text-zinc-300">
          <strong>For buyer change-of-mind cancellations, balance-payment delays, or delivery refusal, the booking / token amount is non-refundable.</strong> Any excess balance paid over and above the token amount (less actual two-way freight incurred, if already dispatched) is refunded to the original payment method. <strong>No change-of-mind returns or exchanges are accepted after heavy machinery is dispatched.</strong> This restriction does not apply if KrishiGears cancels or cannot supply the confirmed model, ships the wrong item, or delivers a unit with verified transit damage or a DOA manufacturing defect reported within 48 hours with the required video proof.
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">3. Damaged in Transit &mdash; 48-Hour Video Claim &amp; Part Replacement</h2>
        <p className="leading-relaxed text-zinc-300">
          If genuine physical damage or breakage occurs during transport (not cosmetic crate scuffs, normal wear and tear, or post-unpacking damage), KrishiGears resolves it directly &mdash; you do not have to wait on a logistics carrier settlement:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-zinc-300">
          <li><strong>Resolution:</strong> KrishiGears dispatches the <strong>broken/damaged replacement part directly</strong> (part-only dispatch; full-machine return is not required for replaceable parts) with <strong>no part or standard courier charge</strong> once verified.</li>
          <li><strong>Mandatory Video Proof (both required):</strong> (1) A <strong>pre-dispatch video</strong> confirms the machine was intact before shipping; and (2) you submit an <strong>unedited continuous unboxing video within 48 hours of delivery</strong> to <a href="mailto:support@krishigears.com" className="text-lime-400 underline">support@krishigears.com</a> or WhatsApp <strong>+91 60060 78815</strong> clearly showing the sealed outer crate/packaging, shipping label/LR, exact breakage, and <strong>engine plate / serial nameplate</strong>.</li>
          <li><strong>Delivery Inspection Tip:</strong> Inspect the crate at the transport godown and mark any visible outer damage or shortage on the <strong>LR/Bilty before signing</strong> so KrishiGears can pursue carrier recovery. Concealed internal damage inside an intact crate is assessed strictly via the 48-hour unboxing video.</li>
          <li><strong>Not Eligible:</strong> Claims submitted after 48 hours, missing an unedited unboxing video showing the engine plate/serial number, or showing no breakage compared to the pre-dispatch video.</li>
        </ul>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">4. Spare Parts &amp; Attachment Returns</h2>
        <p className="leading-relaxed text-zinc-300">
          Individual spare parts, rotary blades, or optional implement attachments may be returned within <strong>7 days</strong> of delivery, provided:
        </p>
        <ul className="list-disc pl-5 space-y-1 text-zinc-300">
          <li>The item is unused, uninstalled, and in its original protective packaging.</li>
          <li>The original tax invoice or order confirmation receipt is provided.</li>
          <li>The return is coordinated through our authorized support desk.</li>
        </ul>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">5. Refund Processing Timeframe &amp; Mode</h2>
        <p className="leading-relaxed text-zinc-300">
          Once an approved refund is authorized:
        </p>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 text-sm text-zinc-300 space-y-2">
          <div><strong>• Initiation:</strong> Refunds are initiated by our billing department within <strong>2 business days</strong> of approval.</div>
          <div><strong>• Processing Time:</strong> Funds are credited back to the customer&rsquo;s original payment method (Bank Account, UPI, or Debit/Credit Card) within <strong>5 to 7 business days</strong>, subject to standard banking settlement cycles.</div>
          <div><strong>• Payment Channel:</strong> Online refunds are settled automatically through our RBI-regulated payment gateway partner, <strong>Razorpay</strong>, to the customer&rsquo;s original payment method under merchant account <strong>KRISHIGEARS INDIA PRIVATE LIMITED</strong>. Direct NEFT/RTGS refunds are credited to the verified account from which funds were transferred.</div>
        </div>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">6. Non-Refundable Circumstances</h2>
        <p className="leading-relaxed text-zinc-300">
          Refunds cannot be issued under the following circumstances:
        </p>
        <ul className="list-disc pl-5 space-y-1 text-zinc-300">
          <li>Booking / token amounts on buyer change-of-mind cancellations, balance-payment delays, or delivery refusal.</li>
          <li>Change-of-mind returns after machinery dispatch (if delivery is refused without valid wrong-item, manufacturing-defect, or verified transit-damage cause, actual round-trip freight incurred is also deducted from any excess balance refund).</li>
          <li>Transit-damage claims submitted after 48 hours or without an unedited unboxing video clearly showing the outer packaging, damage, and engine plate / serial number.</li>
          <li>The machine has been fueled, operated in the field, or modified by an unauthorized mechanic.</li>
          <li>Consumable parts (engine oil, lubricants, air filter elements, belts, worn tines) that have been utilized.</li>
          <li>Damage caused by improper fuel mix, negligence, electrical surge, or non-compliance with the operator&rsquo;s manual.</li>
        </ul>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">7. How to Request a Refund</h2>
        <p className="leading-relaxed text-zinc-300">
          To initiate a refund or return request, please contact our accounts team:
        </p>
        <div className="text-sm text-zinc-300 space-y-1">
          <div><strong>Billing &amp; Refunds Desk:</strong> KRISHIGEARS INDIA PRIVATE LIMITED</div>
          <div>Operating Brands: <strong>KrishiGears</strong> &amp; <strong>FarmingTools.in</strong></div>
          <div>Email: <a href="mailto:billing@krishigears.com" className="underline text-lime-400">billing@krishigears.com</a> / <a href="mailto:support@farmingtools.in" className="underline text-lime-400">support@farmingtools.in</a></div>
          <div>Customer Support: <a href="tel:+916006078815" className="underline text-lime-400">+91 60060 78815</a></div>
          <div>Address: Flat No.: T5-202, Mahima Shubh Nilay Apartments, Jaisinghpura, Ajmer Road, Jaipur, Rajasthan 302026, India</div>
        </div>
      </section>

      <div className="mt-12 pt-6 border-t border-zinc-800 flex flex-wrap gap-4 text-sm">
        <Link href="/terms-and-conditions" className="text-zinc-400 hover:text-lime-400 underline underline-offset-4">Terms &amp; Conditions</Link>
        <Link href="/cancellation-policy" className="text-zinc-400 hover:text-lime-400 underline underline-offset-4">Cancellation Policy</Link>
        <Link href="/privacy-policy" className="text-zinc-400 hover:text-lime-400 underline underline-offset-4">Privacy Policy</Link>
        <Link href="/contact" className="text-zinc-400 hover:text-lime-400 underline underline-offset-4">Contact Us</Link>
      </div>
    </article>
  );
}
