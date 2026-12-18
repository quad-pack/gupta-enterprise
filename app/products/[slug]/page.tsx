import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Info, MessageCircle } from "lucide-react";
import MachineSchematicSvg from "@/components/machines/MachineSchematicSvg";
import { COMPANY_INFO, MACHINES, getMachineBySlug } from "@/data/machines";

export function generateStaticParams() {
  return MACHINES.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const machine = getMachineBySlug(slug);
  if (!machine) return { title: "Machine Specs | Gupta Enterprise" };
  return {
    title: `${machine.name} (${machine.modelCode}) | Gupta Enterprise`,
    description: machine.summary,
  };
}

export default async function MachineDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = MACHINES.findIndex((m) => m.slug === slug);
  if (idx < 0) notFound();

  const machine = MACHINES[idx];
  const prev = idx > 0 ? MACHINES[idx - 1] : undefined;
  const next = idx < MACHINES.length - 1 ? MACHINES[idx + 1] : undefined;

  return (
    <>
      <section className="bg-brand-navy pt-12 pb-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <Link
              href="/products"
              className="inline-flex items-center gap-1 font-semibold text-amber-300 hover:text-amber-200"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All {MACHINES.length} Machines
            </Link>
            <span>/</span>
            <span>{machine.categoryLabel}</span>
            <span>/</span>
            <span className="text-slate-200">{machine.modelCode}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex rounded-full bg-blue-500/20 border border-blue-400/30 px-3.5 py-1 text-xs font-mono font-bold text-amber-300">
                {machine.modelCode} • {machine.categoryLabel}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                {machine.name}
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {machine.summary}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {machine.substrates.map((s) => (
                  <span
                    key={s}
                    className="rounded-lg bg-slate-900 border border-slate-700 px-3 py-1 text-xs font-semibold text-slate-200"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-3">
                <Link
                  href={`/contact?machine=${encodeURIComponent(machine.name)}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-blue hover:bg-blue-700 px-6 py-3 text-sm font-bold text-white shadow-md transition"
                >
                  Request Price &amp; Quotation
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappDigits}?text=${encodeURIComponent(
                    `Hello Gupta Enterprise, please share technical quotation for ${machine.name} (${machine.modelCode}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-3 text-sm font-bold text-white transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Machine Desk
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-950 aspect-[16/10] sm:h-80 sm:aspect-auto">
                <img
                  src={machine.image}
                  alt={machine.name}
                  className={`w-full h-full ${
                    machine.imageFit === "contain" ? "object-contain p-2.5" : "object-cover"
                  }`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <MachineSchematicSvg machine={machine} />

          {machine.isCustomizableNote && (
            <div className="rounded-2xl bg-blue-50 border border-blue-200 p-4 flex items-center gap-3 text-xs sm:text-sm font-medium text-blue-950">
              <Info className="w-5 h-5 text-brand-blue shrink-0" />
              <span>{machine.isCustomizableNote}</span>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Key Technical Features */}
            <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
              <h2 className="text-xl font-extrabold text-slate-900 border-l-4 border-brand-blue pl-3">
                Salient Engineering Features
              </h2>
              <ul className="space-y-3.5">
                {machine.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-slate-100">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Primary Target Applications
                </div>
                <div className="flex flex-wrap gap-2">
                  {machine.applications.map((a) => (
                    <span
                      key={a}
                      className="rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-semibold text-amber-900"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Specification Table */}
            <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
              <div className="px-6 py-4 bg-slate-50 border-b border-slate-200">
                <h2 className="text-lg font-extrabold text-slate-900">
                  Standard Technical Specifications
                </h2>
              </div>
              <table className="w-full text-xs sm:text-sm border-collapse">
                <tbody className="divide-y divide-slate-200">
                  {machine.specs.map((row) => (
                    <tr key={row.label} className="hover:bg-slate-50">
                      <td className="px-5 py-3.5 font-bold text-slate-800 w-2/5">
                        {row.label}
                      </td>
                      <td className="px-5 py-3.5 text-slate-600">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {machine.videoSrc && (
            <div className="bg-brand-navy text-white rounded-3xl border border-slate-800 p-6 sm:p-8 shadow-md space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="inline-flex rounded-full bg-amber-500/20 border border-amber-400/30 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                    Installed at Client Site • Noise-Free Video
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold mt-2">
                    {machine.videoTitle || `${machine.name} Running Live at Client Site`}
                  </h2>
                </div>
                <span className="text-xs font-mono text-slate-300 bg-slate-900 border border-slate-700 px-3 py-1 rounded-lg">
                  {machine.modelCode}
                </span>
              </div>
              <div className="rounded-2xl overflow-hidden border border-slate-700 bg-black">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={machine.videoPoster}
                  className="w-full max-h-[500px] mx-auto"
                >
                  <source src={machine.videoSrc} type="video/mp4" />
                </video>
              </div>
            </div>
          )}

          {machine.secondaryImage && (
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-extrabold text-slate-900">
                  Full Machine Span &amp; Multi-Station Configuration View
                </h2>
                <span className="text-xs font-mono text-slate-500">
                  {machine.modelCode}
                </span>
              </div>
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-950">
                <img
                  src={machine.secondaryImage}
                  alt={`${machine.name} full machine view`}
                  className="w-full max-h-[380px] object-contain mx-auto"
                />
              </div>
            </div>
          )}

          <div className="pt-4 flex flex-wrap items-center justify-between gap-3">
            {prev ? (
              <Link
                href={`/products/${prev.slug}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 px-4 py-2.5 text-xs font-bold text-slate-800"
              >
                <ArrowLeft className="w-4 h-4" />
                Prev: {prev.name}
              </Link>
            ) : (
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 px-4 py-2.5 text-xs font-bold text-slate-800"
              >
                <ArrowLeft className="w-4 h-4" />
                All {MACHINES.length} Machines
              </Link>
            )}

            {next && (
              <Link
                href={`/products/${next.slug}`}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-navy hover:bg-slate-800 px-4 py-2.5 text-xs font-bold text-white"
              >
                Next: {next.name}
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
