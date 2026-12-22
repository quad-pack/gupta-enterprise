"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { COMPANY_INFO, MACHINES } from "@/data/machines";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  const slitting = MACHINES.filter((m) => m.category === "slitting");
  const foilConverting = MACHINES.filter((m) => m.category === "foil-converting");
  const lamination = MACHINES.filter((m) => m.category === "lamination");
  const coatingAndPrinting = MACHINES.filter(
    (m) => m.category === "coating" || m.category === "printing"
  );

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200 shadow-xs">
      {/* Top Industrial Info & Direct Quote Strip */}
      <div className="bg-brand-navy text-slate-200 text-xs py-2 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="hidden sm:inline">{COMPANY_INFO.shortLocation}</span>
              <span className="sm:hidden">Kalol, Gandhinagar</span>
            </span>
            <span className="hidden xl:inline-flex items-center rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-amber-300 border border-slate-700">
              GSTN: {COMPANY_INFO.gstn}
            </span>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="hidden md:inline-flex items-center gap-1.5 hover:text-white transition"
            >
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              {COMPANY_INFO.email}
            </a>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-amber-300 transition"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              {COMPANY_INFO.phone}
            </a>
            <a
              href={`tel:${COMPANY_INFO.secondaryPhone.replace(/\s+/g, "")}`}
              className="hidden sm:inline-flex items-center gap-1 font-semibold text-slate-200 hover:text-amber-300 transition"
            >
              <span>/ {COMPANY_INFO.secondaryPhone}</span>
            </a>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappDigits}?text=${encodeURIComponent(
                "Hello Gupta Enterprise team, I would like information about your converting machinery."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-emerald-600 hover:bg-emerald-500 px-3 py-1 text-[11px] font-bold text-white transition"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <img
            src="/images/logo.png"
            alt="Gupta Enterprise Logo"
            className="h-11 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-700">
          <Link href="/" className="hover:text-brand-blue transition">
            Home
          </Link>
          <Link href="/about" className="hover:text-brand-blue transition">
            About Us
          </Link>

          {/* Products Mega-Menu */}
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <Link
              href="/products"
              className="inline-flex items-center gap-1 py-5 hover:text-brand-blue transition"
            >
              <span>Machines</span>
              <ChevronDown className="w-4 h-4" />
            </Link>

            {megaOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full w-[860px] max-w-[92vw] rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 grid grid-cols-4 gap-4 z-50">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-brand-blue mb-2.5 pb-1 border-b border-slate-100">
                    Slitting &amp; Doctoring
                  </div>
                  <ul className="space-y-2">
                    {slitting.map((m) => (
                      <li key={m.slug}>
                        <Link
                          href={`/products/${m.slug}`}
                          onClick={() => setMegaOpen(false)}
                          className="block rounded-lg p-1.5 hover:bg-slate-50 transition"
                        >
                          <div className="text-xs font-bold text-slate-900">
                            {m.name}
                          </div>
                          <div className="text-[10px] font-mono text-slate-500">
                            {m.modelCode} • {m.maxSpeed}
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-teal-700 mb-2.5 pb-1 border-b border-slate-100">
                    Foil &amp; Heavy Rewinding
                  </div>
                  <ul className="space-y-2">
                    {foilConverting.map((m) => (
                      <li key={m.slug}>
                        <Link
                          href={`/products/${m.slug}`}
                          onClick={() => setMegaOpen(false)}
                          className="block rounded-lg p-1.5 hover:bg-slate-50 transition"
                        >
                          <div className="text-xs font-bold text-slate-900">
                            {m.name}
                          </div>
                          <div className="text-[10px] font-mono text-slate-500">
                            {m.modelCode} • {m.maxSpeed}
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-600 mb-2.5 pb-1 border-b border-slate-100">
                    Lamination Systems
                  </div>
                  <ul className="space-y-2">
                    {lamination.map((m) => (
                      <li key={m.slug}>
                        <Link
                          href={`/products/${m.slug}`}
                          onClick={() => setMegaOpen(false)}
                          className="block rounded-lg p-1.5 hover:bg-slate-50 transition"
                        >
                          <div className="text-xs font-bold text-slate-900">
                            {m.name}
                          </div>
                          <div className="text-[10px] font-mono text-slate-500">
                            {m.modelCode} • {m.maxSpeed}
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 mb-2.5 pb-1 border-b border-slate-100">
                    Coating &amp; Printing
                  </div>
                  <ul className="space-y-2 mb-4">
                    {coatingAndPrinting.map((m) => (
                      <li key={m.slug}>
                        <Link
                          href={`/products/${m.slug}`}
                          onClick={() => setMegaOpen(false)}
                          className="block rounded-lg p-1.5 hover:bg-slate-50 transition"
                        >
                          <div className="text-xs font-bold text-slate-900">
                            {m.name}
                          </div>
                          <div className="text-[10px] font-mono text-slate-500">
                            {m.modelCode} • {m.maxSpeed}
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/products"
                    onClick={() => setMegaOpen(false)}
                    className="block text-center rounded-xl bg-brand-navy hover:bg-slate-800 text-white text-xs font-bold py-2.5 px-3 transition"
                  >
                    View Full {MACHINES.length}-Machine Catalog →
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link href="/clients" className="hover:text-brand-blue transition">
            Client List
          </Link>
          <Link href="/tools" className="hover:text-brand-blue transition">
            Yield Tools
          </Link>
          <Link href="/gallery" className="hover:text-brand-blue transition">
            Gallery
          </Link>
          <Link href="/contact" className="hover:text-brand-blue transition">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-brand-blue hover:bg-blue-700 px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-sm transition"
          >
            Request Quote
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          {[
            { href: "/", label: "Home" },
            { href: "/about", label: "About Us" },
            { href: "/products", label: `All ${MACHINES.length} Converting Machines` },
            { href: "/clients", label: "Client List" },
            { href: "/tools", label: "Machine Finder & Yield Calculators" },
            { href: "/gallery", label: "Factory Gallery & Trial Videos" },
            { href: "/contact", label: "Contact & Request Quote" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
