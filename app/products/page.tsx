import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCatalogGrid from "@/components/catalog/ProductCatalogGrid";
import { MACHINES } from "@/data/machines";

export const metadata: Metadata = {
  title: "Converting Machines Catalog | Gupta Enterprise",
  description:
    "Explore all 13 converting machines by Gupta Enterprise: Slitter Rewinders, Foil Stock Rewinder, Foil Separator, Heavy Gauge Slitter Rewinder, VMCH Coater, Alu-Alu, Dry & Wet, Solventless Laminators & Rotogravure Printing Press.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="bg-brand-navy pt-16 pb-16 text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 max-w-3xl">
          <span className="inline-flex rounded-full bg-blue-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-300 border border-blue-400/30">
            {MACHINES.length} Specialized Converting Lines
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold">
            Machinery Portfolio &amp; Model Selector
          </h1>
          <p className="mt-4 text-sm text-slate-300 leading-relaxed">
            Precision-engineered in Gujarat for Flexible Packaging, Aluminium Foil Converting, and Pharmaceutical Blister Manufacturing—featuring standardized Siemens &amp; Lenze drives.
          </p>
        </div>
      </section>

      <section className="py-14 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
          <ProductCatalogGrid />

          {/* Side-by-Side Comparison Matrix */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                Side-by-Side Technical Comparison Matrix
              </h2>
              <Link
                href="/tools"
                className="inline-flex items-center gap-1 text-xs font-bold text-brand-blue hover:underline"
              >
                Use Interactive Machine Finder →
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-brand-navy text-slate-100">
                    <th className="px-4 py-3">Model</th>
                    <th className="px-4 py-3">Machine Name</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Max Speed</th>
                    <th className="px-4 py-3">Working Width</th>
                    <th className="px-4 py-3">Key Substrates</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {MACHINES.map((m) => (
                    <tr key={m.slug} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-mono font-bold text-amber-700 whitespace-nowrap">
                        {m.modelCode}
                      </td>
                      <td className="px-4 py-3 font-bold text-slate-900">
                        <Link
                          href={`/products/${m.slug}`}
                          className="hover:text-brand-blue hover:underline"
                        >
                          {m.name}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{m.categoryLabel}</td>
                      <td className="px-4 py-3 font-mono font-semibold text-brand-blue whitespace-nowrap">
                        {m.maxSpeed}
                      </td>
                      <td className="px-4 py-3 text-slate-700">{m.workingWidth}</td>
                      <td className="px-4 py-3 text-slate-600">
                        {m.substrates.slice(0, 3).join(", ")}
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <Link
                          href={`/products/${m.slug}`}
                          className="inline-flex items-center gap-1 font-bold text-brand-blue hover:underline"
                        >
                          Details
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
