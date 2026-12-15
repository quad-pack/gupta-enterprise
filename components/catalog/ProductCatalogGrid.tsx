"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Filter, Search } from "lucide-react";
import { MACHINES, MachineCategory } from "@/data/machines";

type CatFilter = "all" | MachineCategory;

export default function ProductCatalogGrid({
  compactHeader = false,
}: {
  compactHeader?: boolean;
}) {
  const [cat, setCat] = useState<CatFilter>("all");
  const [query, setQuery] = useState("");

  const counts = useMemo(
    () => ({
      slitting: MACHINES.filter((m) => m.category === "slitting").length,
      foilConverting: MACHINES.filter((m) => m.category === "foil-converting").length,
      lamination: MACHINES.filter((m) => m.category === "lamination").length,
      coating: MACHINES.filter((m) => m.category === "coating").length,
      printing: MACHINES.filter((m) => m.category === "printing").length,
    }),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MACHINES.filter((m) => {
      const catOk = cat === "all" || m.category === cat;
      if (!catOk) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.modelCode.toLowerCase().includes(q) ||
        m.substrates.some((s) => s.toLowerCase().includes(q)) ||
        m.summary.toLowerCase().includes(q)
      );
    });
  }, [cat, query]);

  return (
    <div className="space-y-6">
      {!compactHeader && (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: `All Machines (${MACHINES.length})` },
                { id: "slitting", label: `Slitting & Doctoring (${counts.slitting})` },
                { id: "foil-converting", label: `Foil & Heavy Rewinding (${counts.foilConverting})` },
                { id: "lamination", label: `Lamination Lines (${counts.lamination})` },
                { id: "coating", label: `VMCH Coating (${counts.coating})` },
                { id: "printing", label: `Rotogravure Printing (${counts.printing})` },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setCat(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                  cat === t.id
                    ? "bg-brand-navy text-white shadow-xs"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                <Filter className="w-3.5 h-3.5" />
                {t.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search machine, Foil, PVC, BOPP..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 pl-9 pr-3 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue"
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((m) => (
          <article
            key={m.slug}
            className="group rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-xl hover:border-blue-300 transition duration-300 overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-[16/10] bg-slate-950 overflow-hidden">
                <img
                  src={m.image}
                  alt={`${m.name} (${m.modelCode})`}
                  className={`w-full h-full ${
                    m.imageFit === "contain"
                      ? "object-contain p-2"
                      : "object-cover group-hover:scale-105"
                  } transition duration-500`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 rounded-lg bg-brand-navy/90 border border-slate-700 px-2.5 py-1 text-[10px] font-mono font-bold text-amber-300">
                  {m.modelCode}
                </span>
                <span className="absolute top-3 right-3 rounded-full bg-brand-blue px-2.5 py-0.5 text-[10px] font-bold text-white">
                  {m.categoryLabel}
                </span>
                <div className="absolute bottom-2.5 left-3 right-3 text-[11px] font-mono font-semibold text-white">
                  Speed: {m.maxSpeed}
                </div>
              </div>

              <div className="p-5 space-y-2.5">
                <h3 className="text-base font-extrabold text-slate-900 leading-snug group-hover:text-brand-blue transition">
                  {m.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {m.summary}
                </p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {m.substrates.slice(0, 3).map((sub) => (
                    <span
                      key={sub}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
              <Link
                href={`/products/${m.slug}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-brand-blue hover:text-blue-800"
              >
                Specs &amp; Diagram
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href={`/contact?machine=${encodeURIComponent(m.name)}`}
                className="rounded-lg bg-slate-900 hover:bg-brand-amber text-white px-2.5 py-1.5 text-[11px] font-bold transition"
              >
                Quote
              </Link>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center text-sm text-slate-500">
          No machines match your filter. Clear the search box to inspect all {MACHINES.length} Gupta Enterprise models.
        </div>
      )}
    </div>
  );
}
