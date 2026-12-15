import type { Metadata } from "next";
import ClientListClient from "@/components/clients/ClientListClient";
import { CLIENTS } from "@/data/clients";

export const metadata: Metadata = {
  title: "Client List | Gupta Enterprise — Domestic & Export Customers",
  description:
    "Explore Gupta Enterprise's valued domestic and export clientele across India, Ghana, and Nigeria—including Hindalco Industries, Jindal Aluminium, K B S Alu Foil, and pharmaceutical blister packaging leaders.",
};

export default function ClientsPage() {
  return (
    <>
      <section className="bg-brand-navy pt-14 pb-16 text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 max-w-3xl">
          <span className="inline-flex rounded-full bg-blue-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-300 border border-blue-400/30">
            {CLIENTS.length} Valued Converting Partners
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold">
            Client List &amp; Global Installations
          </h1>
          <p className="mt-4 text-sm text-slate-300 leading-relaxed">
            Trusted by leading Indian aluminium foil mills, pharmaceutical blister converters, and overseas flexible packaging houses across West Africa.
          </p>
        </div>
      </section>

      <section className="py-14 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ClientListClient />
        </div>
      </section>
    </>
  );
}
