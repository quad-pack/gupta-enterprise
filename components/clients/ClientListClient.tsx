"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Building2, Globe2, MapPin, Search, ShieldCheck } from "lucide-react";
import { CLIENTS } from "@/data/clients";

type MarketFilter = "All" | "Domestic" | "Export";

export default function ClientListClient() {
  const [market, setMarket] = useState<MarketFilter>("All");
  const [query, setQuery] = useState("");

  const domesticCount = useMemo(
    () => CLIENTS.filter((c) => c.market === "Domestic").length,
    []
  );
  const exportCount = useMemo(
    () => CLIENTS.filter((c) => c.market === "Export").length,
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CLIENTS.filter((c) => {
      const mOk = market === "All" || c.market === market;
      if (!mOk) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q) ||
        c.sector.toLowerCase().includes(q)
      );
    });
  }, [market, query]);

  return (
    <div className="space-y-8">
      {/* KPI Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="rounded-2xl bg-white border border-slate-200 p-5 flex items-center gap-4 shadow-xs">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-brand-blue flex items-center justify-center shrink-0">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-slate-900">
              {domesticCount} Domestic
            </div>
            <div className="text-xs text-slate-500">
              Pan-India Aluminium, Pharma &amp; Flexible Converting Plants
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5 flex items-center gap-4 shadow-xs">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Globe2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-slate-900">
              {exportCount} Export Hubs
            </div>
            <div className="text-xs text-slate-500">
              International Installations in Ghana &amp; Nigeria (West Africa)
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5 flex items-center gap-4 shadow-xs">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-slate-900">
              Hindalco &amp; Jindal
            </div>
            <div className="text-xs text-slate-500">
              Trusted by India&apos;s Premier Aluminium &amp; Blister Foil Leaders
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "All", label: `All Customers (${CLIENTS.length})` },
              { id: "Domestic", label: `Domestic Customers (${domesticCount})` },
              { id: "Export", label: `Export Customers (${exportCount})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMarket(tab.id)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
                market === tab.id
                  ? "bg-brand-navy text-white shadow-xs"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by company, city, or sector..."
            className="w-full rounded-xl border border-slate-300 bg-slate-50 pl-9 pr-3 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue"
          />
        </div>
      </div>

      {/* Formatted Structured Client Table + Cards */}
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
            Verified Customer Roster ({filtered.length})
          </h2>
          <span className="text-xs text-slate-500">
            India Industrial Belts &amp; Overseas Export Installations
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead>
              <tr className="bg-brand-navy text-slate-100">
                <th className="px-5 py-3.5 w-14">#</th>
                <th className="px-5 py-3.5">Customer / Organization</th>
                <th className="px-5 py-3.5">Location</th>
                <th className="px-5 py-3.5">Industry Focus</th>
                <th className="px-5 py-3.5 text-right">Market</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filtered.map((client, idx) => (
                <tr key={client.id} className="hover:bg-slate-50/90 transition">
                  <td className="px-5 py-3.5 font-mono text-xs text-slate-400">
                    {String(idx + 1).padStart(2, "0")}
                  </td>
                  <td className="px-5 py-3.5 font-bold text-slate-900">
                    {client.name}
                  </td>
                  <td className="px-5 py-3.5 text-slate-700">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                      <span>{client.location}</span>
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">{client.sector}</td>
                  <td className="px-5 py-3.5 text-right">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        client.market === "Export"
                          ? "bg-amber-100 text-amber-800 border border-amber-200"
                          : "bg-blue-50 text-brand-blue border border-blue-200"
                      }`}
                    >
                      {client.market}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="p-8 text-center text-sm text-slate-500">
            No matching client records found. Clear the filter to view all{" "}
            {CLIENTS.length} listed customers.
          </div>
        )}
      </div>

      {/* Request Customer Reference CTA */}
      <div className="rounded-3xl bg-brand-navy text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <div className="text-xs font-bold uppercase tracking-widest text-amber-400">
            Factory Reference &amp; Trials
          </div>
          <h3 className="text-xl font-extrabold">
            Want to Inspect Running Installations or Schedule a Sample Trial?
          </h3>
          <p className="text-xs sm:text-sm text-slate-300">
            Connect with our Kalol, Gandhinagar works to arrange machine demonstrations on your blister foil, Alu-Alu, or flexible film substrate.
          </p>
        </div>
        <Link
          href="/contact"
          className="rounded-xl bg-brand-blue hover:bg-blue-700 px-6 py-3 text-sm font-bold text-white text-center shrink-0 transition"
        >
          Schedule Consultation →
        </Link>
      </div>
    </div>
  );
}
