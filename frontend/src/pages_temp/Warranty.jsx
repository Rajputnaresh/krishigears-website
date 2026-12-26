"use client";
import { ShieldCheck, Phone, Wrench, FileCheck, Clock, Headphones, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { COMPANY } from "@/data/catalog";
import { apiClient, formatApiError } from "@/lib/api";
import { trackWarrantySubmit } from "@/lib/analytics";
import { WARRANTY_FAQS } from "@/lib/product-specifications.mjs";


export default function Warranty() {
  return (
    <div data-testid="warranty-page">
      <section className="kg-section">
        <div className="max-w-[1200px] mx-auto">
          <div className="kg-eyebrow">Warranty, Cancellation &amp; Transit Policy</div>
          <h1 className="kg-h1 mt-4 text-balance">Agricultural Machinery Warranty, <span className="text-lime-500">Cancellation &amp; Transit Policy.</span></h1>
          <p className="text-zinc-300 mt-4 text-xs font-mono">Last updated: 26 December 2026 · KRISHIGEARS INDIA PRIVATE LIMITED · CIN: U46539RJ2026PTC117758 · GSTIN: 08AANCK2216L1ZA</p>
          <p className="text-zinc-300 mt-5 max-w-3xl leading-relaxed">
            <strong>Quick Summary:</strong> KrishiGears and authorized supplier-brand machines bought directly from KRISHIGEARS INDIA PRIVATE LIMITED carry a <strong>1-Year Standard Service Warranty</strong> (free remote video diagnosis and waived repair labour for 12 months from GST invoice date, plus OEM-approved back-to-back core manufacturing-defect parts). Wear parts, consumables, non-defect parts, and two-way warranty-service freight are payable by the customer. <strong>Generic / unbranded &amp; engine-code items carry no warranty.</strong> No 2nd-year or extended warranty plan is offered. <strong>Booking / token amounts are non-refundable on change-of-mind cancellations</strong>, and dispatched machinery is not eligible for change-of-mind returns. Verified in-transit breakage is resolved by direct replacement-part dispatch using pre-dispatch and 48-hour unboxing video proof.
          </p>
        </div>
      </section>

      <section className="kg-section bg-surface-darker border-y border-zinc-900 -mt-8">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="sr-only">Warranty Pillars, Cancellation &amp; Transit Terms</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { i: ShieldCheck, t: "Year-1 Service Warranty", d: "12 months free remote video diagnosis & waived repair labour on KrishiGears & authorized-brand machines. Core manufacturing-defect parts covered strictly back-to-back where OEM-approved. Wear parts, consumables & two-way warranty freight paid by customer." },
              { i: Wrench, t: "Generic Items & No Year-2 Plan", d: "Generic / unbranded & engine-code items carry no warranty (sold as-is after pre-dispatch verification). No 2nd-year or extended warranty plan is offered." },
              { i: FileCheck, t: "Non-Refundable Token (Change of Mind)", d: "For buyer change-of-mind cancellations, balance-payment delay, or delivery refusal, the booking / token amount is non-refundable. No change-of-mind returns after dispatch. Does not apply if KrishiGears cancels or cannot supply." },
              { i: Clock, t: "Damaged in Transit (48-Hr Video)", d: "Genuine physical breakage in transport: we dispatch the broken replacement part directly (no part or standard courier charge) once verified against BOTH our pre-dispatch video AND an unedited 48-hr unboxing video showing packaging, damage & engine plate / serial number. Mark visible damage on LR/Bilty before signing." },
              { i: Headphones, t: "3-Step Claim & Conditions", d: "WhatsApp GST invoice #, engine plate/serial photo & fault/unboxing video (first response 1–2 business days). Video triage first; physical RMA hub escalation only if remote repair fails. First buyer only; manual limits & proper fuel/oil apply. Excludes consumables, misuse, impact/water/fire/voltage, unauthorized repair & consequential loss.", link: `mailto:${COMPANY.support}` },
              { i: Phone, t: "Call / WhatsApp Support", d: `${COMPANY.phone} · ${COMPANY.support}`, link: `tel:${COMPANY.phone.replace(/\s+/g, "")}` },
            ].map((b) => {
              const I = b.i;
              return (
                <div key={b.t} className="kg-card p-7">
                  <I className="h-7 w-7 text-lime-500" />
                  <h3 className="font-display font-bold text-lg mt-4">{b.t}</h3>
                  <p className="text-zinc-300 text-sm mt-2 leading-relaxed">{b.d}</p>
                  {b.link && (
                    <a href={b.link} className="mt-4 inline-block text-lime-500 text-sm font-bold">
                      {b.link.startsWith("mailto:") ? "Email support →" : "Call now →"}
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="kg-section">
        <div className="max-w-[900px] mx-auto">
          <div className="kg-eyebrow">FAQs</div>
          <h2 className="kg-h2 mt-3">Common <span className="text-lime-500">questions.</span></h2>
          <Accordion type="single" collapsible className="mt-8">
            {WARRANTY_FAQS.map((f, i) => (
              <AccordionItem key={f.question} value={`f${i}`} className="border-zinc-800">
                <AccordionTrigger data-testid={`faq-trigger-${i}`} className="text-left text-base hover:text-lime-500 hover:no-underline">
                  {f.question}
                </AccordionTrigger>
                <AccordionContent className="text-zinc-300 leading-relaxed">
                  {f.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-12 border border-lime-500/30 bg-lime-500/5 p-8 text-center">
            <h3 className="font-display font-bold text-2xl">Need help with a specific machine?</h3>
            <p className="text-zinc-300 mt-2">Share your invoice number and we'll get back within 24 hours.</p>
            <Link href="/contact" data-testid="warranty-contact-cta" className="mt-6 inline-flex items-center gap-2 bg-lime-500 hover:bg-lime-400 text-black dark:text-black font-bold px-7 py-4 rounded-md">
              Contact Support
            </Link>
          </div>
        </div>
      </section>

      <RegisterWarrantySection/>
    </div>
  );
}

function RegisterWarrantySection() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    owner_name: "", phone: "", email: "",
    product_model: "", serial_number: "", purchase_date: "",
    dealer_name: "", city: "", state: "", message: ""
  });
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.owner_name || !form.phone || !form.product_model) {
      toast.error("Name, phone and product model are required");
      return;
    }
    setLoading(true);
    try {
      await apiClient.post("/warranty/register", form);
      trackWarrantySubmit();
      setSuccess(true);
      toast.success("Warranty request saved for review.");
    } catch (err) {
      toast.error(formatApiError(err));
    } finally { setLoading(false); }
  };

  if (success) {
    return (
      <section data-testid="warranty-register-success" className="kg-section bg-surface-darker border-t border-zinc-900">
        <div className="max-w-2xl mx-auto text-center border border-lime-500/30 bg-lime-500/5 p-12">
          <CheckCircle2 className="h-16 w-16 mx-auto text-lime-500" />
          <h2 className="kg-h2 mt-6">Warranty Request Saved for Review.</h2>
          <p className="text-zinc-300 mt-4">Your warranty registration has been submitted for review against factory invoice records. For any urgent service support, message us on WhatsApp at <strong className="text-lime-500">{COMPANY.phone}</strong>.</p>
        </div>
      </section>
    );
  }

  return (
    <section data-testid="warranty-register-section" className="kg-section bg-surface-darker border-t border-zinc-900">
      <div className="max-w-[1100px] mx-auto">
        <div className="kg-eyebrow">Activate your warranty</div>
        <h2 className="kg-h2 mt-3 text-balance">Register your machine in <span className="text-lime-500">2 minutes.</span></h2>
        <p className="text-zinc-300 mt-4 max-w-2xl leading-relaxed">
          Just bought a KrishiGears product? Register it below so we have your purchase on record. This activates your warranty coverage and helps us serve you faster when you need support.
        </p>

        <form onSubmit={submit} className="mt-10 border border-zinc-800 bg-surface-dark p-6 md:p-10 space-y-5">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-6 w-6 text-lime-500" />
            <h3 className="font-display font-bold text-xl">Warranty Registration</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Owner Name*" testid="warranty-owner" value={form.owner_name} onChange={update("owner_name")} />
            <Field label="Phone*" testid="warranty-phone" value={form.phone} onChange={update("phone")} />
            <Field label="Email" testid="warranty-email" value={form.email} onChange={update("email")} />
            <Field label="Product Model*" testid="warranty-model" value={form.product_model} onChange={update("product_model")} placeholder="e.g. KG-"/>
            <Field label="Serial Number" testid="warranty-serial" value={form.serial_number} onChange={update("serial_number")} />
            <Field label="Purchase Date" testid="warranty-date" type="date" value={form.purchase_date} onChange={update("purchase_date")} />
            <Field label="Dealer / Shop Name" testid="warranty-dealer" value={form.dealer_name} onChange={update("dealer_name")} />
            <Field label="City" testid="warranty-city" value={form.city} onChange={update("city")} />
            <Field label="State" testid="warranty-state" value={form.state} onChange={update("state")} />
          </div>
          <div>
            <Label className="text-xs uppercase tracking-wider text-zinc-300">Additional notes (optional)</Label>
            <Textarea data-testid="warranty-message" rows={3} value={form.message} onChange={update("message")} className="bg-black border-zinc-800 mt-1.5"/>
          </div>
          <button
            type="submit"
            disabled={loading}
            data-testid="warranty-submit-btn"
            className="w-full bg-lime-500 hover:bg-lime-400 text-black dark:text-black font-bold py-4 rounded-md transition disabled:opacity-50"
          >
            {loading ? "Registering..." : "Register Warranty"}
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({ label, testid, value, onChange, type = "text", placeholder }) {
  return (
    <div>
      <Label className="text-xs uppercase tracking-wider text-zinc-300">{label}</Label>
      <Input data-testid={testid} type={type} value={value} onChange={onChange} placeholder={placeholder} className="bg-black border-zinc-800 mt-1.5"/>
    </div>
  );
}
