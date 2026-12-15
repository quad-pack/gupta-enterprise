import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Cpu,
  Globe2,
  MapPin,
  TrendingUp,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/machines";

export const metadata: Metadata = {
  title: "About Us | Gupta Enterprise — Converting Machinery Manufacturer",
  description:
    "Learn about Gupta Enterprise at Kalpataru Industrial Estate, Karoli, Kalol, Gandhinagar (Gujarat): engineering Slitting, Foil Rewinding, VMCH Coating & Lamination machinery.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-brand-navy pt-16 pb-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center max-w-3xl">
          <span className="inline-flex rounded-full bg-blue-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-300 border border-blue-400/30">
            About {COMPANY_INFO.name}
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold leading-tight">
            Engineered Converting &amp; Foil Machinery for Packaging Leaders
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            Total Solution Provider for Flexible Packaging, Aluminium Foil Converting, and Pharmaceutical Blister Industries from Kalol, Gandhinagar (Gujarat).
          </p>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Our Story &amp; Manufacturing Philosophy
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Backed by highly experienced converting technocrats who have worked closely with major flexible packaging and aluminium foil houses, <strong>Gupta Enterprise</strong> designs machines built to solve real process challenges rather than off-the-shelf templates.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Beyond standard flexible pouch converting equipment, we engineer specialized machines for Pharmaceutical Aluminium Blister Foil, Alu-Alu, and Rigid PVC/PVDC converting—including Cantilever Slitter Rewinders up to 750 MPM and 5-zone VMCH + reverse Shellac coating lines.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              By standardizing component designs and tightening in-house quality control across frames, dynamically balanced rollers, and digital Siemens/Lenze drive panels, we deliver our foundational goal:{" "}
              <strong className="text-brand-navy">
                Reasonable Price &amp; Superior Quality
              </strong>.
            </p>

            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex items-start gap-3">
              <MapPin className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
              <div className="text-xs text-slate-700 leading-relaxed space-y-1">
                <strong className="block text-slate-900 text-sm">
                  Factory Address
                </strong>
                <div>{COMPANY_INFO.address}</div>
                <div className="font-mono font-bold text-brand-navy pt-0.5">
                  GSTN: {COMPANY_INFO.gstn}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img
              src="/images/machines/centre-slitter.jpg"
              alt="Centre Slitting Line at Gupta Enterprise"
              className="rounded-2xl border border-slate-200 shadow-sm w-full h-56 object-cover"
            />
            <img
              src="/images/machines/rotogravure-printer.jpg"
              alt="Multi-Color Rotogravure Printing Machine"
              className="rounded-2xl border border-slate-200 shadow-sm w-full h-56 object-cover"
            />
            <img
              src="/images/machines/alu-alu-laminator-line.jpg"
              alt="Alu-Alu Multi-Station Cold-Form Lamination Line"
              className="rounded-2xl border border-slate-200 shadow-sm w-full h-56 object-contain bg-slate-950 p-1 col-span-2"
            />
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-blue">
              Core Principles
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: TrendingUp,
                title: "Financial Integrity",
                desc: "Every engineering and manufacturing decision is structured to ensure sustainable long-term value, faster payback, and reliable growth for our customers and team.",
              },
              {
                icon: Cpu,
                title: "Technical Excellence",
                desc: "Our competitive edge relies on continuous R&D in tension control, ball-screw rotary/razor slitting, and high-velocity thermal tunnel efficiency to solve complex customer converting tasks.",
              },
              {
                icon: Award,
                title: "Respect for Customers",
                desc: "Our engineers are trained to support converters before and long after commissioning—backed by spares readiness, remote diagnostics, and operator training.",
              },
            ].map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="rounded-3xl bg-white border border-slate-200 p-7 shadow-xs space-y-3"
                >
                  <div className="w-11 h-11 rounded-2xl bg-brand-navy text-amber-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900">
                    {v.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 bg-brand-navy text-white rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
                <Globe2 className="w-4 h-4" />
                Visit Our Kalol Plant or Schedule a Live Machine Trial
              </div>
              <p className="text-sm text-slate-300">
                Discuss bespoke web widths, Siemens/Lenze automation options, and commissioning timelines with our technical leadership.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-blue hover:bg-blue-700 px-6 py-3 text-sm font-bold text-white shrink-0"
            >
              Contact Sales Team
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
