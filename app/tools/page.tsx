import type { Metadata } from "next";
import MachineFinderAndYieldTool from "@/components/tools/MachineFinderAndYieldTool";

export const metadata: Metadata = {
  title: "Machine Finder & Yield Estimator | Gupta Enterprise",
  description:
    "Interactive machine selector and roll-length / slit-lane throughput calculator for Slitter Rewinders, VMCH Coating Lines, and Laminating Machines.",
};

export default function ToolsPage() {
  return (
    <>
      <section className="bg-brand-navy pt-14 pb-16 text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 max-w-3xl">
          <span className="inline-flex rounded-full bg-blue-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-300 border border-blue-400/30">
            Engineering &amp; Sizing Utilities
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold">
            Machine Finder &amp; Slitting Output Estimator
          </h1>
          <p className="mt-4 text-sm text-slate-300 leading-relaxed">
            Match your packaging substrate and production speed to the exact Gupta Enterprise model, and estimate hourly output, jumbo roll meters, and finished slit reels.
          </p>
        </div>
      </section>

      <section className="py-14 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <MachineFinderAndYieldTool />
        </div>
      </section>
    </>
  );
}
