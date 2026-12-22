import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import SmartQuoteForm from "@/components/contact/SmartQuoteForm";
import { COMPANY_INFO } from "@/data/machines";

export const metadata: Metadata = {
  title: "Contact & Request Quotation | Gupta Enterprise",
  description:
    "Contact Gupta Enterprise at Kalpataru Estate, Karoli Road, Taluka Kalol, Gandhinagar (+91 89809 32268 / +91 75675 90108, anil.gupta@gupta-enterprise.com) for Converting, Foil & Lamination machinery.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-brand-navy pt-14 pb-16 text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 max-w-3xl">
          <span className="inline-flex rounded-full bg-blue-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-300 border border-blue-400/30">
            Sales &amp; Technical Desk
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold">
            Contact Us &amp; Request a Quote
          </h1>
          <p className="mt-4 text-sm text-slate-300 leading-relaxed">
            Connect with our Kalol, Gandhinagar engineering team for customized working widths, Siemens/Lenze drive proposals, spare parts, or a factory trial visit.
          </p>
        </div>
      </section>

      <section className="py-14 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-brand-navy text-white rounded-3xl p-6 sm:p-8 space-y-5 shadow-md">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-amber-400">
                  Direct Factory Details
                </div>
                <h2 className="text-xl font-extrabold mt-1">
                  {COMPANY_INFO.name}
                </h2>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="font-bold text-white">Factory Address</div>
                    <p className="text-slate-300 mt-0.5 leading-relaxed">
                      {COMPANY_INFO.address}
                    </p>
                    <div className="inline-flex rounded bg-slate-800 border border-slate-700 px-2.5 py-1 text-xs font-mono font-bold text-amber-300">
                      GSTN: {COMPANY_INFO.gstn}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="font-bold text-white">Direct Phone</div>
                    <div className="flex flex-col gap-1">
                      {COMPANY_INFO.phones.map((num) => (
                        <a
                          key={num}
                          href={`tel:${num.replace(/\s+/g, "")}`}
                          className="text-blue-300 hover:text-blue-200 font-bold"
                        >
                          {num}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="font-bold text-white">Email Addresses</div>
                    <div className="flex flex-col gap-1">
                      {COMPANY_INFO.emails.map((addr) => (
                        <a
                          key={addr}
                          href={`mailto:${addr}`}
                          className="text-blue-300 hover:text-blue-200 font-semibold break-all"
                        >
                          {addr}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Technical &amp; Spares Support</div>
                    <p className="text-slate-300 mt-0.5">
                      Monday – Saturday • Anytime urgent technical support worldwide
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-3 text-sm font-bold text-white transition"
              >
                <MessageCircle className="w-4 h-4" />
                Message on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="bg-white rounded-3xl p-8 border border-slate-200 text-sm text-slate-500">
                  Loading quotation form...
                </div>
              }
            >
              <SmartQuoteForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
