"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, PlayCircle, VolumeX } from "lucide-react";
import { CLIENT_SITE_VIDEOS, GALLERY_ITEMS } from "@/data/machines";

export default function FactoryGalleryClient() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Slitting", "Foil & Heavy", "Lamination", "Coating", "Printing", "Factory"];

  const items =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === filter);

  return (
    <div className="space-y-10">
      {/* Live Client-Site Running Machine Videos */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
              <PlayCircle className="w-3.5 h-3.5" />
              Live Installed Machines at Client Plants
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-2">
              Running Machine Demonstrations (Audio Noise Removed)
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 text-amber-300 px-3 py-1.5 text-xs font-semibold">
            <VolumeX className="w-4 h-4" />
            Shop-Floor Noise Muted &amp; HD Enhanced
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CLIENT_SITE_VIDEOS.map((vid) => (
            <div
              key={vid.id}
              className="rounded-3xl bg-brand-navy text-white border border-slate-800 overflow-hidden shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="bg-black aspect-video">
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
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="rounded bg-amber-500/20 border border-amber-400/30 px-2 py-0.5 font-bold text-amber-300">
                      {vid.modelCode}
                    </span>
                    <span className="text-slate-400">{vid.duration}</span>
                  </div>
                  <h3 className="text-base font-extrabold text-white">
                    {vid.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {vid.summary}
                  </p>
                </div>
              </div>
              <div className="px-5 py-3.5 bg-slate-900/70 border-t border-slate-800 flex items-center justify-between">
                <Link
                  href={`/products/${vid.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:text-amber-200"
                >
                  Inspect Full Machine Specs
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Real Machine Showcase Video */}
      <div className="rounded-3xl bg-brand-navy text-white overflow-hidden border border-slate-800 shadow-lg grid grid-cols-1 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7 bg-black">
          <video
            controls
            playsInline
            poster="/images/machines/centre-slitter.jpg"
            className="w-full h-72 sm:h-96 object-cover"
          >
            <source src="/videos/hero-showcase.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="lg:col-span-5 p-6 sm:p-8 space-y-3">
          <span className="inline-flex rounded-full bg-amber-500/20 border border-amber-400/30 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
            Factory Machinery Reel
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold">
            Gupta Enterprise Converting Machinery in Action
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Shop-floor engineering showcase highlighting our heavy-duty fabricated frames, Siemens digital AC drive panels, air-shaft rewind assemblies, and thermal drying tunnels at our Kalpataru Estate, Karoli Road (Kalol, Gandhinagar) works.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFilter(c)}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
              filter === c
                ? "bg-brand-navy text-white shadow-xs"
                : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Grid of Authentic Factory Photos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition"
          >
            <div className="relative h-60 bg-slate-950 overflow-hidden">
              <img
                src={item.src}
                alt={item.title}
                className={`w-full h-full ${
                  item.fit === "contain" ? "object-contain p-1.5" : "object-cover"
                }`}
              />
              <span className="absolute top-3 left-3 rounded-full bg-brand-navy/85 px-2.5 py-0.5 text-[10px] font-bold text-amber-300">
                {item.category}
              </span>
            </div>
            <div className="p-4">
              <div className="text-sm font-bold text-slate-900">{item.title}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
