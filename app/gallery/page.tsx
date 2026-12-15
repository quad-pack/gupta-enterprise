import type { Metadata } from "next";
import FactoryGalleryClient from "@/components/gallery/FactoryGalleryClient";

export const metadata: Metadata = {
  title: "Factory Photo & Video Gallery | Gupta Enterprise",
  description:
    "View authentic shop-floor machine builds and trial videos of Gupta Enterprise Slitter Rewinders, VMCH Coating Lines, and Lamination Machines.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="bg-brand-navy pt-14 pb-16 text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 max-w-3xl">
          <span className="inline-flex rounded-full bg-blue-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-300 border border-blue-400/30">
            Manufacturing Showcase
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold">
            Factory Photos &amp; Machine Videos
          </h1>
          <p className="mt-4 text-sm text-slate-300 leading-relaxed">
            Showroom machinery lines and shop-floor assemblies from our Kalpataru Industrial Estate works near Khatraj Cross Road, Karoli, Ta: Kalol, Dist. Gandhinagar.
          </p>
        </div>
      </section>

      <section className="py-14 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FactoryGalleryClient />
        </div>
      </section>
    </>
  );
}
