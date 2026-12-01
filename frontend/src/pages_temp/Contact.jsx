"use client";
import { useState } from "react";
import { Mail, Phone, MapPin, MessageCircle, Send, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { COMPANY } from "@/data/catalog";
import { apiClient, formatApiError } from "@/lib/api";
import { trackWhatsAppClick, trackPhoneClick, trackEnquirySubmit } from "@/lib/analytics";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", subject: "", message: "" });
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) {
      toast.error("Name, phone and message are required");
      return;
    }
    setLoading(true);
    try {
      await apiClient.post("/leads/contact", form);
      trackEnquirySubmit(null, "contact");
      toast.success("Message sent. Our team will review your enquiry.");
      setForm({ name: "", phone: "", email: "", subject: "", message: "" });
    } catch (err) {
      toast.error(formatApiError(err));
    } finally { setLoading(false); }
  };

  return (
    <div data-testid="contact-page" className="kg-section bg-background text-zinc-100">
      <div className="max-w-[1200px] mx-auto">
        <div className="kg-eyebrow">Contact Us</div>
        <h1 className="kg-h1 mt-4 text-balance text-white">Let&apos;s talk about <span className="text-lime-500">your farm.</span></h1>
        <p className="text-zinc-300 mt-6 max-w-2xl leading-relaxed">
          Sales enquiries, dealer applications, bulk quotations, warranty support — pick the channel that works for you. Machines are ordered from suppliers per sale; confirm availability and dispatch timing in your quotation.
        </p>

        <div className="mt-12 grid lg:grid-cols-12 gap-10">
          {/* Channels */}
          <div className="lg:col-span-5 space-y-4">
            <ChannelCard icon={ShoppingBag} title="Consumer Retail Storefront" value="FarmingTools.in (Direct-to-Farmer)" href="https://farmingtools.in" testid="contact-farmingtools" />
            <ChannelCard icon={Phone} title="Direct Hotline" value={COMPANY.phone} href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`} testid="contact-call" onClick={() => trackPhoneClick("contact_page")} />
            <ChannelCard icon={MessageCircle} title="WhatsApp Desk" value={`+${COMPANY.whatsapp}`} href={`https://api.whatsapp.com/send?phone=${COMPANY.whatsapp}&utm_source=website&utm_medium=whatsapp&utm_campaign=kg_catalog`} testid="contact-whatsapp" onClick={() => trackWhatsAppClick("contact_page")} />
            <ChannelCard icon={Mail} title="General Desk" value={COMPANY.contact} href={`mailto:${COMPANY.contact}`} testid="contact-email-contact" />
            <ChannelCard icon={Mail} title="Sales / Machinery Quotes" value={COMPANY.email} href={`mailto:${COMPANY.email}`} testid="contact-email-sales" />
            <ChannelCard icon={Mail} title="Dealer Network" value={COMPANY.dealers} href={`mailto:${COMPANY.dealers}`} testid="contact-email-dealers" />
            <ChannelCard icon={Mail} title="Service & Technical Support" value={COMPANY.support} href={`mailto:${COMPANY.support}`} testid="contact-email-support" />
            <ChannelCard icon={Mail} title="Accounts & GST Billing" value={COMPANY.accounts} href={`mailto:${COMPANY.accounts}`} testid="contact-email-accounts" />
            <ChannelCard icon={MapPin} title="Registered Office Address" value={COMPANY.address} testid="contact-address" />
          </div>

          {/* Form */}
          <form onSubmit={submit} className="lg:col-span-7 border border-zinc-800 bg-surface-dark p-6 md:p-10 space-y-5 rounded-lg">
            <h2 className="font-display font-bold text-2xl text-white">Send us a message</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-xs uppercase tracking-wider text-zinc-300 font-semibold">Name*</Label>
                <Input data-testid="contact-form-name" value={form.name} onChange={update("name")} className="bg-black border-zinc-700 text-white mt-1.5" />
              </div>
              <div>
                <Label className="text-xs uppercase tracking-wider text-zinc-300 font-semibold">Phone*</Label>
                <Input data-testid="contact-form-phone" value={form.phone} onChange={update("phone")} className="bg-black border-zinc-700 text-white mt-1.5" />
              </div>
              <div>
                <Label className="text-xs uppercase tracking-wider text-zinc-300 font-semibold">Email</Label>
                <Input data-testid="contact-form-email" value={form.email} onChange={update("email")} className="bg-black border-zinc-700 text-white mt-1.5" />
              </div>
              <div>
                <Label className="text-xs uppercase tracking-wider text-zinc-300 font-semibold">Subject</Label>
                <Input data-testid="contact-form-subject" value={form.subject} onChange={update("subject")} className="bg-black border-zinc-700 text-white mt-1.5" />
              </div>
            </div>
            <div>
              <Label className="text-xs uppercase tracking-wider text-zinc-300 font-semibold">Message*</Label>
              <Textarea data-testid="contact-form-message" rows={5} value={form.message} onChange={update("message")} className="bg-black border-zinc-700 text-white mt-1.5"/>
            </div>
            <button
              type="submit"
              disabled={loading}
              data-testid="contact-form-submit"
              className="w-full bg-lime-500 hover:bg-lime-400 text-black font-bold py-4 rounded-md transition disabled:opacity-50 inline-flex items-center justify-center gap-2 shadow-lg "
            >
              <Send className="h-4 w-4"/>{loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>

        {/* Jaipur Headquarters Location & Google Map Embed */}
        <div className="mt-12 rounded-xl overflow-hidden border border-zinc-800 bg-surface-dark p-6 md:p-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime-500/10 border border-lime-500/30 text-lime-400 text-xs font-bold uppercase tracking-wider mb-2">
                <MapPin className="h-3.5 w-3.5" /> Registered Office
              </div>
              <h3 className="font-display font-bold text-xl text-white">KrishiGears Registered Office, Jaipur</h3>
              <p className="text-zinc-400 text-sm mt-1">{COMPANY.address}</p>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=26.8538,75.7196+(KrishiGears+Jaipur+HQ)"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-lime-400 border border-zinc-700 rounded-md text-xs uppercase tracking-wider font-bold transition inline-flex items-center gap-2"
            >
              Open in Google Maps →
            </a>
          </div>
          <div className="w-full h-72 rounded-lg overflow-hidden border border-zinc-800 bg-zinc-950">
            <iframe
              title="KrishiGears Jaipur HQ Map"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=Mahima%20Shubh%20Nilay%20Jaisinghpura%20Jaipur&t=&z=14&ie=UTF8&iwloc=&output=embed"
            />
          </div>
        </div>

        {/* Operating Hours & B2B Wholesale Support FAQ */}
        <div className="mt-12 bg-zinc-950 border border-zinc-800 p-8 rounded-xl space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-bold text-lime-400 uppercase tracking-widest">Support & Logistics Directory</span>
            <h2 className="text-xl md:text-2xl font-display font-bold text-white">
              Contact & B2B Dealer Support
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 text-sm">
            <div className="space-y-2 border border-zinc-850 p-4 rounded-lg bg-zinc-900/30">
              <h3 className="font-bold text-white text-sm">Office Address & Visit Enquiries</h3>
              <p className="text-zinc-400 text-xs leading-relaxed">
                The address above is our registered office, not a walk-in showroom, stocked depot or repair workshop. Contact us by WhatsApp or phone before planning a visit; a visit is subject to confirmation.
              </p>
            </div>
            <div className="space-y-2 border border-zinc-850 p-4 rounded-lg bg-zinc-900/30">
              <h3 className="font-bold text-white text-sm">Urgent Spare Parts Inquiries & Dispatches</h3>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Send the part photo, machine model and delivery PIN code by WhatsApp. We check supplier availability and fitment details before quoting. Procurement is per sale; dispatch and delivery timing require supplier confirmation.
              </p>
            </div>
            <div className="space-y-2 border border-zinc-850 p-4 rounded-lg bg-zinc-900/30">
              <h3 className="font-bold text-white text-sm">GST Billing & Accounts Verification</h3>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Need tax invoices, company GST verification certificates (GSTIN: {COMPANY.gst} | CIN: {COMPANY.cin}), or e-way bills for state border crossings? Reach out directly to <a href={`mailto:${COMPANY.accounts}`} className="text-lime-400 hover:underline">{COMPANY.accounts}</a>.
              </p>
            </div>
            <div className="space-y-2 border border-zinc-850 p-4 rounded-lg bg-zinc-900/30">
              <h3 className="font-bold text-white text-sm">Subsidy &amp; Technical Documentation Desk</h3>
              <p className="text-zinc-400 text-xs leading-relaxed">
                If you require test compliance certificates or dealer quotations for state subsidy portals (SMAM, MahaDBT, Raj Kisan Sathi, Krishi Yantrikaran), contact <a href={`mailto:${COMPANY.email}`} className="text-lime-400 hover:underline">{COMPANY.email}</a> to check which documents are available for the exact model and current scheme.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChannelCard({ icon: Icon, title, value, href, testid, onClick }) {
  const inner = (
    <>
      <div className="h-12 w-12 grid place-items-center bg-lime-500/10 border border-lime-500/40 text-lime-500 rounded-sm shrink-0">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="text-xs tracking-[0.25em] uppercase text-zinc-400 font-bold">{title}</div>
        <div className="font-bold text-white mt-1">{value}</div>
      </div>
    </>
  );
  if (href) {
    return (
      <a href={href} onClick={onClick} data-testid={testid} className="kg-card p-5 flex items-center gap-4 border-zinc-800 bg-surface hover:border-lime-500/50 transition rounded-lg" target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
        {inner}
      </a>
    );
  }
  return <div data-testid={testid} className="kg-card p-5 flex items-center gap-4 border-zinc-800 bg-surface rounded-lg">{inner}</div>;
}
