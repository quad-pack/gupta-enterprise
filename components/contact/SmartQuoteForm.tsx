"use client";

import { FormEvent, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { COMPANY_INFO, MACHINES } from "@/data/machines";

export default function SmartQuoteForm() {
  const searchParams = useSearchParams();
  const initialMachine = searchParams.get("machine") ?? "";

  const [machineName, setMachineName] = useState(
    initialMachine || MACHINES[0].name
  );
  const [webWidth, setWebWidth] = useState("1000 mm");
  const [drivePref, setDrivePref] = useState("Siemens Digital AC Drive");
  const [substrate, setSubstrate] = useState("Blister Al Foil / Flexible Laminates");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (initialMachine) setMachineName(initialMachine);
  }, [initialMachine]);

  const formattedBody = [
    `Machine Inquiry: ${machineName}`,
    `Working Width: ${webWidth}`,
    `Drive Preference: ${drivePref}`,
    `Target Substrate: ${substrate}`,
    `Name: ${name || "-"}`,
    `Company: ${company || "-"}`,
    `Phone / WhatsApp: ${phone || "-"}`,
    `Email: ${email || "-"}`,
    `Notes: ${message || "-"}`,
  ].join("\n");

  const mailtoHref = `mailto:${COMPANY_INFO.email}?cc=${encodeURIComponent(
    COMPANY_INFO.emails.slice(1).join(",")
  )}&subject=${encodeURIComponent(
    `Machine Quotation Request — ${machineName}`
  )}&body=${encodeURIComponent(formattedBody)}`;

  const waHref = `https://wa.me/${COMPANY_INFO.whatsappDigits}?text=${encodeURIComponent(
    `Hello Gupta Enterprise,\nI would like a quotation for:\n${formattedBody}`
  )}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8">
      <h2 className="text-xl font-extrabold text-slate-900">
        Request Machine Specification &amp; Commercial Quotation
      </h2>
      <p className="text-xs text-slate-600 mt-1 mb-6">
        Select your target model, working width, and substrates below—send instantly via WhatsApp or Email without outdated captchas.
      </p>

      {sent ? (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 space-y-4">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-base">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            <span>Inquiry Prepared — Choose Dispatch Channel Below</span>
          </div>
          <pre className="text-xs font-mono bg-white border border-emerald-200 rounded-xl p-4 text-slate-700 whitespace-pre-wrap">
            {formattedBody}
          </pre>
          <div className="flex flex-wrap gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 text-xs font-bold text-white"
            >
              <MessageCircle className="w-4 h-4" />
              Send Now on WhatsApp
            </a>
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-navy hover:bg-slate-800 px-5 py-2.5 text-xs font-bold text-white"
            >
              <Mail className="w-4 h-4" />
              Open in Email Client
            </a>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 cursor-pointer"
            >
              Edit Specs
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Machine Model
              </label>
              <select
                value={machineName}
                onChange={(e) => setMachineName(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-900"
              >
                {MACHINES.map((m) => (
                  <option key={m.slug} value={m.name}>
                    {m.modelCode} — {m.name}
                  </option>
                ))}
                <option value="Complete Converting Line Package">
                  Complete Multi-Machine Package
                </option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Required Web Width
              </label>
              <select
                value={webWidth}
                onChange={(e) => setWebWidth(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-900"
              >
                <option value="500 mm (Doctoring / Mini)">500 mm (Doctoring / Mini)</option>
                <option value="800 mm">800 mm</option>
                <option value="1000 mm">1000 mm</option>
                <option value="1200 mm">1200 mm</option>
                <option value="1300 mm">1300 mm</option>
                <option value="1500 mm">1500 mm</option>
                <option value="Custom Width">Custom Width</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Drive System Preference
              </label>
              <select
                value={drivePref}
                onChange={(e) => setDrivePref(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-900"
              >
                <option value="Siemens Digital AC Drive">Siemens Digital AC Drive</option>
                <option value="Lenze AC Drive System">Lenze AC Drive System</option>
                <option value="Customized Budget AC Drive">Customized Budget AC Drive</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Primary Substrate / Application
              </label>
              <input
                type="text"
                value={substrate}
                onChange={(e) => setSubstrate(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-xs font-semibold text-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Your Name *
              </label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-xs text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Company / Plant Name
              </label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g., XYZ Pharma Foils Pvt. Ltd."
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-xs text-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Phone / WhatsApp *
              </label>
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 ..."
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-xs text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Email Address *
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-xs text-slate-900"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Additional Project / Delivery Details
            </label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Core ID (76 / 152 mm), Roll OD, heating media preference (electrical / thermic fluid), target timeline..."
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-900"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-blue hover:bg-blue-700 px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-sm cursor-pointer transition"
            >
              <Send className="w-4 h-4" />
              Generate RFQ &amp; Contact Now
            </button>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-3 text-xs sm:text-sm font-bold text-white transition"
            >
              <MessageCircle className="w-4 h-4" />
              Direct WhatsApp ({COMPANY_INFO.phone})
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
