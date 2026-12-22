import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Cog,
  Compass,
  Gauge,
  Globe2,
  Layers,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import ProductCatalogGrid from "@/components/catalog/ProductCatalogGrid";
import { CLIENTS } from "@/data/clients";
import { CLIENT_SITE_VIDEOS, COMPANY_INFO, MACHINES } from "@/data/machines";

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SHOWCASE WITH REAL CONVERTING MACHINERY VIDEO */}
      <section className="relative bg-brand-navy text-white overflow-hidden">
        <div className="absolute inset-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/images/machines/cantilever-slitter.jpg"
            className="w-full h-full object-cover opacity-30"
          >
            <source src="/videos/hero-showcase.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-slate-900/70" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-500/20 border border-blue-400/30 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              Kalol, Gandhinagar • Converting &amp; Foil Machinery Manufacturer
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
              Precision Slitting, Coating &amp; Lamination Machinery
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              Backed by seasoned converting technocrats,{" "}
              <strong className="text-white">{COMPANY_INFO.name}</strong> builds high-speed
              Cantilever &amp; Centre Slitter Rewinders (up to 750 MPM), Specialty Foil Stock
              Rewinders, Foil Separators &amp; Heavy Gauge Slitters, Pharma VMCH Blister Coaters,
              Alu-Alu / Dry / Wet / Solventless Laminators, and Rotogravure Presses driven by
              Siemens &amp; Lenze digital systems.
            </p>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-blue hover:bg-blue-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition"
              >
                Explore All {MACHINES.length} Machines
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/tools"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg transition"
              >
                <Compass className="w-4 h-4" />
                Find Your Machine &amp; Yield
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-slate-600 px-5 py-3.5 text-sm font-bold text-white transition"
              >
                Request Quote
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
            {[
              { code: "GE-CANT 750", title: "Cantilever Slitter", metric: "300 – 750 MPM", sub: "Alu-Alu, Blister & PVC/PVDC", slug: "cantilever-slitting-machine" },
              { code: "GE-VMCH 100", title: "VMCH Blister Coater", metric: "6+2 Zone Tunnel", sub: "20–40 µm Pharma Foil + Shellac", slug: "vmch-coating-machine" },
              { code: "GE-ALU 100", title: "Alu-Alu Laminator", metric: "OPA / Al / PVC Cold-Form", sub: "100–120 MPM Barrier Line", slug: "alu-alu-lamination-machine" },
              { code: "GE-ROTO 250", title: "Rotogravure Press", metric: "6–8+ Colors • 250 MPM", sub: "ELS Auto-Register Print Line", slug: "rotogravure-printing-machine" },
            ].map((card) => (
              <Link
                key={card.code}
                href={`/products/${card.slug}`}
                className="rounded-2xl bg-slate-900/85 hover:bg-slate-800 border border-slate-700/80 hover:border-amber-400/60 p-4 transition group"
              >
                <div className="text-[10px] font-mono font-bold text-amber-400">
                  {card.code}
                </div>
                <div className="text-sm font-bold text-white mt-1 group-hover:text-amber-300 transition">
                  {card.title}
                </div>
                <div className="text-xs font-mono font-bold text-blue-300 mt-2">
                  {card.metric}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">{card.sub}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. BENCHMARK ENGINEERING STATS STRIP */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Gauge, val: "Up to 750 MPM", label: "High-Speed Cantilever Slitting" },
            { icon: Cog, val: "Siemens & Lenze", label: "Standardized Digital AC Drives" },
            { icon: Layers, val: "Up to 1600 mm", label: "Tailor-Built Web Working Widths" },
            { icon: Globe2, val: "Worldwide Support", label: "On-Site Service & Spares Ready" },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.val} className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-blue-50 text-brand-blue flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-base sm:text-lg font-extrabold text-slate-900">
                    {s.val}
                  </div>
                  <div className="text-xs text-slate-500">{s.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. FULL MACHINE PORTFOLIO INTERACTIVE CATALOG */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-blue">
                Complete Product Range
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Converting &amp; Packaging Machinery Portfolio
              </h2>
              <p className="text-sm text-slate-600 mt-2 max-w-2xl">
                Filter all {MACHINES.length} Gupta Enterprise models across Slitting &amp; Doctoring, Foil &amp; Heavy Rewinding, Lamination, VMCH Coating, and Rotogravure Printing by category or substrate.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue hover:underline shrink-0"
            >
              Open Detailed Spec Comparison Matrix
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <ProductCatalogGrid />
        </div>
      </section>

      {/* 4. WHY CHOOSE GUPTA ENTERPRISE */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600">
              Engineering Commitment
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
              Reasonable Price &amp; Superior Quality — Built on Standardized Manufacturing
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We focus on solving exclusive web-handling, foil-coating, and high-speed slitting process challenges alongside standardized in-house quality control—giving flexible packaging and pharma foil converters industrial reliability with competitive CAPEX.
            </p>
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm h-64">
              <img
                src="/images/machines/cantilever-slitter.jpg"
                alt="Gupta Enterprise Manufacturing Floor"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                icon: ShieldCheck,
                title: "Anytime Technical Support",
                desc: "Direct access to experienced converting technocrats for troubleshooting tension, blade setup, and thermal profiles.",
              },
              {
                icon: Globe2,
                title: "Worldwide Field Service",
                desc: "Responsive installation, commissioning, and on-site service dispatch anywhere in India and across global export markets.",
              },
              {
                icon: Wrench,
                title: "Machine Upgradations Anytime",
                desc: "Modular mechanical frames and Siemens/Lenze drive panels allow future retrofits, web guides, and speed upgrades.",
              },
              {
                icon: Cog,
                title: "Ready Spare Parts Availability",
                desc: "Maintained inventory of pneumatic brakes, rotary knives, air-shaft bladders, Teflon rollers, and sensors.",
              },
              {
                icon: Award,
                title: "Hands-On Operator Training",
                desc: "Structured operator training either at our Kalol factory floor or during commissioning at your converting plant.",
              },
              {
                icon: CheckCircle2,
                title: "Tailor-Built Widths & Drives",
                desc: "Customized web widths (500–1500 mm), core IDs (76 / 152 mm), and electrical or thermic fluid heating options.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-2 hover:border-blue-200 hover:bg-white transition"
                >
                  <div className="w-9 h-9 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. LIVE CLIENT-SITE RUNNING MACHINE VIDEOS */}
      <section className="py-16 bg-slate-950 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Proven Shop-Floor Production
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
                Live Running Machines Installed at Client Sites
              </h2>
              <p className="text-sm text-slate-400 mt-2 max-w-2xl">
                Watch clean, noise-removed 720p HD walkthroughs of Gupta Enterprise lamination and pharma blister foil coating lines running in active customer factories.
              </p>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:underline shrink-0"
            >
              Open Full Video &amp; Photo Gallery
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CLIENT_SITE_VIDEOS.slice(0, 6).map((vid) => (
              <div
                key={vid.id}
                className="rounded-2xl bg-brand-navy border border-slate-800 overflow-hidden shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-video bg-black">
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      poster={vid.poster}
                      className="w-full h-full object-cover"
                    >
                      <source src={vid.src} type="video/mp4" />
                    </video>
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="text-[11px] font-mono font-bold text-amber-300">
                      {vid.modelCode} • {vid.duration}
                    </div>
                    <h3 className="text-base font-extrabold text-white">
                      {vid.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                      {vid.summary}
                    </p>
                  </div>
                </div>
                <div className="px-5 py-3 bg-slate-900/70 border-t border-slate-800">
                  <Link
                    href={`/products/${vid.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-300 hover:text-amber-300 transition"
                  >
                    View Technical Specs &amp; Schematic
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-2">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 px-6 py-3 text-xs sm:text-sm font-bold text-slate-950 transition"
            >
              Watch All {CLIENT_SITE_VIDEOS.length} Live Client Videos &amp; Photos
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. VALUED DOMESTIC & EXPORT CLIENTS */}
      <section className="py-14 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-blue">
                Proven Installations • India &amp; Export
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Trusted by {CLIENTS.length} Leading Foil &amp; Packaging Houses
              </h2>
            </div>
            <Link
              href="/clients"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue hover:underline shrink-0"
            >
              View Complete Client Directory
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              CLIENTS[0],
              CLIENTS[1],
              CLIENTS[5],
              CLIENTS[17],
            ].map((client) => (
              <div
                key={client.id}
                className="rounded-2xl bg-white border border-slate-200 p-4 space-y-1.5 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <Building2 className="w-4 h-4 text-brand-blue shrink-0" />
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      client.market === "Export"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-blue-50 text-brand-blue"
                    }`}
                  >
                    {client.market}
                  </span>
                </div>
                <div className="text-sm font-extrabold text-slate-900">
                  {client.name}
                </div>
                <div className="text-xs text-slate-500">{client.location}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE CONFIGURATOR & QUOTE CTA */}
      <section className="py-16 bg-brand-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Faster Machine Sizing &amp; RFQ
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Not Sure Which Slitter or Laminator Matches Your Substrates?
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Use our interactive Machine Selector &amp; Throughput Estimator to match your substrate, web width, and target MPM speed—or send specifications directly to our Gandhinagar sales desk.
            </p>
          </div>
          <div className="flex flex-wrap gap-3.5 shrink-0">
            <Link
              href="/tools"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 px-6 py-3.5 text-sm font-bold text-slate-950 transition"
            >
              Open Machine Selector Tool
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={`/contact?machine=${encodeURIComponent(MACHINES[0].name)}`}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-blue hover:bg-blue-700 px-6 py-3.5 text-sm font-bold text-white transition"
            >
              Request Custom Proposal
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
