import Link from "next/link";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { COMPANY_INFO, MACHINES } from "@/data/machines";

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Company Summary */}
        <div>
          <div className="inline-block bg-white rounded-xl px-3 py-1.5 mb-5">
            <img
              src="/images/logo.png"
              alt="Gupta Enterprise"
              className="h-9 w-auto object-contain"
            />
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Leading Gujarat-based manufacturer of Slitting, Coating, and Lamination machinery engineered for flexible packaging, pharmaceutical blister foils, aluminium foils, PVC/PVDC, and paper converting industries.
          </p>
          <p className="mt-4 text-xs font-semibold text-amber-400">
            Goal: Reasonable Price &amp; Superior Quality
          </p>
        </div>

        {/* Slitting & Doctoring */}
        <div>
          <h4 className="text-sm font-bold text-white border-b border-slate-800 pb-2 mb-4">
            Slitting &amp; Lamination Lines
          </h4>
          <ul className="space-y-2.5 text-xs">
            {MACHINES.slice(0, 6).map((m) => (
              <li key={m.slug}>
                <Link
                  href={`/products/${m.slug}`}
                  className="inline-flex items-center gap-1.5 hover:text-amber-300 transition"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{m.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links & Tools */}
        <div>
          <h4 className="text-sm font-bold text-white border-b border-slate-800 pb-2 mb-4">
            Explore &amp; Tools
          </h4>
          <ul className="space-y-2.5 text-xs">
            {[
              { href: "/about", label: "About Gupta Enterprise" },
              { href: "/products", label: "Complete Machine Catalog" },
              { href: "/clients", label: "Client List (Domestic & Export)" },
              { href: "/products/vmch-coating-machine", label: "VMCH Coating Machine" },
              { href: "/products/solventless-lamination-machine", label: "Solventless Lamination Machine" },
              { href: "/tools", label: "Machine Finder & Yield Estimator" },
              { href: "/gallery", label: "Factory Photos & Videos" },
              { href: "/contact", label: "Request Machine Quote" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex items-center gap-1.5 hover:text-amber-300 transition"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{l.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Factory Address & Contact */}
        <div>
          <h4 className="text-sm font-bold text-white border-b border-slate-800 pb-2 mb-4">
            Factory &amp; Sales Desk
          </h4>
          <div className="space-y-4 text-xs">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="leading-relaxed text-slate-300">{COMPANY_INFO.address}</p>
                <p className="text-[11px] font-mono text-amber-300">
                  GSTN: {COMPANY_INFO.gstn}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                {COMPANY_INFO.phones.map((num) => (
                  <a
                    key={num}
                    href={`tel:${num.replace(/\s+/g, "")}`}
                    className="font-bold text-white hover:text-amber-300"
                  >
                    {num}
                  </a>
                ))}
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                {COMPANY_INFO.emails.map((addr) => (
                  <a
                    key={addr}
                    href={`mailto:${addr}`}
                    className="text-slate-200 hover:text-white break-all"
                  >
                    {addr}
                  </a>
                ))}
              </div>
            </div>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-bold text-white transition"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800/80 py-5 px-4 text-center text-[11px] text-slate-500">
        © {new Date().getFullYear()} {COMPANY_INFO.name}. All Rights Reserved. •{" "}
        {COMPANY_INFO.shortLocation} • GSTN: {COMPANY_INFO.gstn}
      </div>
    </footer>
  );
}
