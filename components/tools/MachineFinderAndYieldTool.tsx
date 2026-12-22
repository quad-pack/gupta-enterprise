"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2, Compass } from "lucide-react";
import { MACHINES } from "@/data/machines";

type ProcessChoice =
  | "all"
  | "slitting"
  | "foil-converting"
  | "lamination"
  | "coating"
  | "printing";
type SubstrateChoice =
  | "blister_foil"
  | "alu_alu_pvc"
  | "foil_stock"
  | "films"
  | "thick_pvc"
  | "paper";
type SpeedTier = "standard" | "medium" | "ultra";

export default function MachineFinderAndYieldTool() {
  // Interactive Machine Finder state
  const [process, setProcess] = useState<ProcessChoice>("slitting");
  const [substrate, setSubstrate] = useState<SubstrateChoice>("blister_foil");
  const [speedTier, setSpeedTier] = useState<SpeedTier>("ultra");

  // Interactive Converting Output & Roll Yield Estimator state
  const [widthMm, setWidthMm] = useState<number>(1000);
  const [speedMpm, setSpeedMpm] = useState<number>(300);
  const [oeePct, setOeePct] = useState<number>(80);
  const [gsm, setGsm] = useState<number>(54.2); // 20 um Al Foil default
  const [thicknessUm, setThicknessUm] = useState<number>(20);
  const [rollOdMm, setRollOdMm] = useState<number>(600);
  const [coreOdMm, setCoreOdMm] = useState<number>(96);
  const [slitWidthMm, setSlitWidthMm] = useState<number>(100);

  const recommended = useMemo(() => {
    const scores = MACHINES.map((m) => {
      let s = 0;
      if (process === "all" || m.category === process) s += 40;
      if (substrate === "blister_foil") {
        if (
          m.slug === "vmch-coating-machine" ||
          m.slug === "cantilever-slitting-machine" ||
          m.slug === "separator-machine"
        )
          s += 35;
        if (m.slug === "heat-press-lamination-machine" || m.slug === "rotogravure-printing-machine") s += 20;
      } else if (substrate === "foil_stock") {
        if (m.slug === "foil-stock-rewinder") s += 50;
        if (m.slug === "heavy-gauge-slitter-rewinder" || m.slug === "separator-machine") s += 25;
      } else if (substrate === "alu_alu_pvc") {
        if (
          m.slug === "alu-alu-lamination-machine" ||
          m.slug === "cantilever-slitting-machine" ||
          m.slug === "heavy-gauge-slitter-rewinder"
        )
          s += 35;
        if (m.slug === "dry-wet-lamination-machine" || m.slug === "surface-slitting-machine") s += 25;
      } else if (substrate === "films") {
        if (
          m.slug === "solventless-lamination-machine" ||
          m.slug === "rotogravure-printing-machine" ||
          m.slug === "centre-slitting-machine" ||
          m.slug === "cantilever-slitting-machine"
        )
          s += 30;
        if (m.slug === "dry-wet-lamination-machine" || m.slug === "separator-machine") s += 20;
      } else if (substrate === "thick_pvc") {
        if (
          m.slug === "heavy-gauge-slitter-rewinder" ||
          m.slug === "surface-slitting-machine" ||
          m.slug === "cantilever-slitting-machine"
        )
          s += 35;
      } else if (substrate === "paper") {
        if (
          m.slug === "dry-wet-lamination-machine" ||
          m.slug === "centre-slitting-machine" ||
          m.slug === "surface-slitting-machine" ||
          m.slug === "rotogravure-printing-machine"
        )
          s += 35;
      }

      if (
        speedTier === "ultra" &&
        (m.slug === "cantilever-slitting-machine" ||
          m.slug === "solventless-lamination-machine" ||
          m.slug === "separator-machine")
      )
        s += 20;
      if (
        speedTier === "medium" &&
        (m.slug === "centre-slitting-machine" ||
          m.slug === "surface-slitting-machine" ||
          m.slug === "foil-stock-rewinder" ||
          m.slug === "heavy-gauge-slitter-rewinder" ||
          m.slug === "rotogravure-printing-machine")
      )
        s += 15;
      if (
        speedTier === "standard" &&
        (m.slug === "vmch-coating-machine" ||
          m.slug === "alu-alu-lamination-machine" ||
          m.slug === "heat-press-lamination-machine" ||
          m.slug === "dry-wet-lamination-machine")
      )
        s += 15;

      return { machine: m, score: s };
    });

    return scores.sort((a, b) => b.score - a.score).slice(0, 3);
  }, [process, substrate, speedTier]);

  const yieldCalc = useMemo(() => {
    const w = Math.max(100, Number(widthMm) || 1000);
    const spd = Math.max(10, Number(speedMpm) || 100);
    const oee = Math.min(100, Math.max(10, Number(oeePct) || 80)) / 100;
    const g = Math.max(5, Number(gsm) || 40);
    const thMm = Math.max(1, Number(thicknessUm) || 20) / 1000;
    const od = Math.max(100, Number(rollOdMm) || 600);
    const cod = Math.min(od - 5, Math.max(30, Number(coreOdMm) || 96));

    const linearMetersPerHr = spd * 60 * oee;
    const kgPerHr = (linearMetersPerHr * (w / 1000) * g) / 1000;
    const kgPerShift8h = kgPerHr * 8;

    const annularMm2 = (Math.PI / 4) * (od * od - cod * cod);
    const rollLengthM = annularMm2 / (thMm * 1000);
    const rollNetWeightKg = (rollLengthM * (w / 1000) * g) / 1000;

    const slitW = Math.max(10, Number(slitWidthMm) || 50);
    const lanes = Math.floor(Math.max(0, w - 20) / slitW);
    const weightPerSlitKg = rollNetWeightKg * (slitW / w);

    return {
      linearMetersPerHr,
      kgPerHr,
      kgPerShift8h,
      rollLengthM,
      rollNetWeightKg,
      lanes,
      weightPerSlitKg,
    };
  }, [widthMm, speedMpm, oeePct, gsm, thicknessUm, rollOdMm, coreOdMm, slitWidthMm]);

  return (
    <div className="space-y-12">
      {/* TOOL 1: MACHINE FINDER */}
      <section className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-brand-navy text-white p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-blue-500/20 text-amber-400 flex items-center justify-center shrink-0">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
                Interactive Configurator
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-0.5">
                Find the Right Gupta Enterprise Machine
              </h2>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-2">
                1. Converting Process Required
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: "slitting", label: "Slitting & Doctoring" },
                    { id: "foil-converting", label: "Foil & Heavy Rewinding" },
                    { id: "coating", label: "VMCH / Foil Coating" },
                    { id: "lamination", label: "Lamination / Alu-Alu" },
                    { id: "printing", label: "Rotogravure Printing" },
                    { id: "all", label: "Compare All Lines" },
                  ] as const
                ).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setProcess(p.id)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-bold text-left transition cursor-pointer ${
                      process === p.id
                        ? "border-brand-blue bg-blue-50 text-brand-blue"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-white"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-2">
                2. Primary Web Substrate
              </label>
              <select
                value={substrate}
                onChange={(e) => setSubstrate(e.target.value as SubstrateChoice)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-900"
              >
                <option value="blister_foil">Pharma Blister Al Foil (20–25 µm)</option>
                <option value="foil_stock">Mill Foil Stock (100–800 µm, CB → MS Spool)</option>
                <option value="alu_alu_pvc">Alu-Alu Cold Form / Rigid PVC / PVDC</option>
                <option value="films">Flexible Films (PET, BOPP, LDPE, Laminates)</option>
                <option value="thick_pvc">Heavy-Gauge PVC / Thick Foil (50–350 µm)</option>
                <option value="paper">Coated / Kraft / Laminated Paper</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-2">
                3. Target Production Speed Tier
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "standard", label: "100–150 MPM" },
                    { id: "medium", label: "200–400 MPM" },
                    { id: "ultra", label: "Up to 750 MPM" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSpeedTier(t.id)}
                    className={`rounded-xl border px-2.5 py-2 text-xs font-bold transition cursor-pointer ${
                      speedTier === t.id
                        ? "border-brand-navy bg-brand-navy text-white"
                        : "border-slate-200 bg-slate-50 text-slate-700"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3.5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Recommended Machines for Your Plant Spec
            </div>
            {recommended.map(({ machine }, idx) => (
              <div
                key={machine.slug}
                className={`rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  idx === 0
                    ? "border-brand-blue bg-blue-50/40"
                    : "border-slate-200 bg-slate-50/60"
                }`}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {idx === 0 && (
                      <span className="rounded-full bg-brand-blue text-white px-2.5 py-0.5 text-[10px] font-bold">
                        Best Match
                      </span>
                    )}
                    <span className="text-xs font-mono font-bold text-amber-700">
                      {machine.modelCode}
                    </span>
                    <span className="text-sm font-extrabold text-slate-900">
                      {machine.name}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">{machine.tagline}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href={`/products/${machine.slug}`}
                    className="rounded-xl border border-slate-300 bg-white hover:bg-slate-100 px-3.5 py-2 text-xs font-bold text-slate-800"
                  >
                    Specs
                  </Link>
                  <Link
                    href={`/contact?machine=${encodeURIComponent(machine.name)}`}
                    className="inline-flex items-center gap-1 rounded-xl bg-brand-blue hover:bg-blue-700 px-3.5 py-2 text-xs font-bold text-white"
                  >
                    Quote
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOOL 2: SLITTING OUTPUT & ROLL YIELD ESTIMATOR */}
      <section className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Production Throughput, Roll Length &amp; Slit-Lane Estimator
              </h2>
              <p className="text-xs text-slate-500">
                Simulate real shift capacity &amp; roll meters across Gupta Enterprise machine widths and speeds
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { lbl: "Web Width (mm)", v: widthMm, s: setWidthMm, step: 50 },
              { lbl: "Run Speed (MPM)", v: speedMpm, s: setSpeedMpm, step: 25 },
              { lbl: "Line OEE (%)", v: oeePct, s: setOeePct, step: 5 },
              { lbl: "Material GSM", v: gsm, s: setGsm, step: 1 },
              { lbl: "Thickness (µm)", v: thicknessUm, s: setThicknessUm, step: 1 },
              { lbl: "Roll OD (mm)", v: rollOdMm, s: setRollOdMm, step: 20 },
              { lbl: "Core OD (mm)", v: coreOdMm, s: setCoreOdMm, step: 2 },
              { lbl: "Slit Width (mm)", v: slitWidthMm, s: setSlitWidthMm, step: 5 },
            ].map((f) => (
              <div key={f.lbl}>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  {f.lbl}
                </label>
                <input
                  type="number"
                  step={f.step}
                  value={f.v}
                  onChange={(e) => f.s(parseFloat(e.target.value) || 0)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-mono font-bold text-slate-900"
                />
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 bg-brand-navy text-white rounded-2xl p-5 space-y-4">
            <div className="grid grid-cols-2 gap-3.5 font-mono">
              <div className="bg-slate-900 rounded-xl p-3.5 border border-slate-800">
                <div className="text-[11px] font-sans text-slate-400">
                  Hourly Line Output
                </div>
                <div className="text-xl font-extrabold text-emerald-400 mt-0.5">
                  {yieldCalc.kgPerHr.toFixed(0)} kg/hr
                </div>
                <div className="text-[11px] text-slate-400">
                  {Math.round(yieldCalc.kgPerShift8h).toLocaleString()} kg / 8h shift
                </div>
              </div>

              <div className="bg-slate-900 rounded-xl p-3.5 border border-slate-800">
                <div className="text-[11px] font-sans text-slate-400">
                  Roll Length ({rollOdMm} mm OD)
                </div>
                <div className="text-xl font-extrabold text-amber-300 mt-0.5">
                  {Math.round(yieldCalc.rollLengthM).toLocaleString()} m
                </div>
                <div className="text-[11px] text-slate-400">
                  {yieldCalc.rollNetWeightKg.toFixed(1)} kg jumbo net
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-slate-900/70 border border-slate-800 px-4 py-3 text-xs space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Effective Linear Output / Hr</span>
                <span className="font-mono font-bold text-white">
                  {Math.round(yieldCalc.linearMetersPerHr).toLocaleString()} m/hr
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Slit Reels ({slitWidthMm} mm wide)</span>
                <span className="font-mono font-bold text-blue-300">
                  {yieldCalc.lanes} lanes ({yieldCalc.weightPerSlitKg.toFixed(1)} kg/reel)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Need exact drive kW &amp; machine quote for these volumes?</span>
              <Link
                href="/contact"
                className="font-bold text-amber-300 hover:underline shrink-0"
              >
                Ask Engineers →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
