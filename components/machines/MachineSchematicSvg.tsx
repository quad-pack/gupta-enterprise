import { MachineItem } from "@/data/machines";

export default function MachineSchematicSvg({
  machine,
}: {
  machine: MachineItem;
}) {
  const isCoater = machine.slug === "vmch-coating-machine";
  const isHeatPress = machine.slug === "heat-press-lamination-machine";
  const isSL = machine.slug === "solventless-lamination-machine";
  const isDryWet = machine.slug === "dry-wet-lamination-machine";
  const isAluAlu = machine.slug === "alu-alu-lamination-machine";
  const isRoto = machine.slug === "rotogravure-printing-machine";
  const isSep = machine.slug === "separator-machine";
  const isFoilStock = machine.slug === "foil-stock-rewinder";
  const isHeavyGauge = machine.slug === "heavy-gauge-slitter-rewinder";

  return (
    <div className="bg-slate-950 rounded-2xl p-4 sm:p-5 border border-slate-800">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-400">
          {machine.modelCode} • Process Web-Path Schematic
        </span>
        <span className="text-[11px] font-mono text-slate-300 bg-slate-900 px-2.5 py-0.5 rounded border border-slate-700">
          {machine.maxSpeed} • {machine.workingWidth}
        </span>
      </div>

      <svg
        viewBox="0 0 800 190"
        className="w-full h-auto select-none"
        role="img"
        aria-label={`${machine.name} Engineering Web Path`}
      >
        <rect x="0" y="0" width="800" height="190" rx="10" fill="#0B1528" />

        {/* Unwind Stand */}
        <circle cx="70" cy="115" r="28" fill="#1E293B" stroke="#3B82F6" strokeWidth="3" />
        <circle cx="70" cy="115" r="8" fill="#64748B" />
        <text x="70" y="158" fill="#E2E8F0" fontSize="9.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
          UNWINDER
        </text>
        <text x="70" y="172" fill="#93C5FD" fontSize="8" fontFamily="monospace" textAnchor="middle">
          {isSL || isDryWet || isHeatPress || isAluAlu
            ? "Primary Web"
            : isSep
              ? "Double Web / Foil"
              : isFoilStock
                ? "CB SPOOL (150-600µm)"
                : "Jumbo Roll"}
        </text>

        <line x1="98" y1="115" x2="210" y2="115" stroke="#3B82F6" strokeWidth="3" />

        {isCoater ? (
          <>
            {/* Shellac Wash + VMCH 3-Roll + 5+2 Tunnel */}
            <rect x="150" y="75" width="90" height="34" rx="6" fill="#111827" stroke="#F59E0B" strokeWidth="1.8" />
            <text x="195" y="90" fill="#FDE68A" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              VMCH 3-ROLL
            </text>
            <text x="195" y="102" fill="#94A3B8" fontSize="7.5" fontFamily="monospace" textAnchor="middle">
              + Rev. Shellac
            </text>
            <rect x="270" y="88" width="220" height="48" rx="6" fill="#450A0A" stroke="#FB7185" strokeWidth="1.8" />
            <text x="380" y="108" fill="#FECDD3" fontSize="9.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              5 HEATING + 2 COOLING ZONES
            </text>
            <text x="380" y="124" fill="#FDA4AF" fontSize="8" fontFamily="monospace" textAnchor="middle">
              Teflon Top Dryer Rollers • Individual Air Blowers
            </text>
            <line x1="210" y1="115" x2="700" y2="115" stroke="#F59E0B" strokeWidth="3" />
          </>
        ) : isHeatPress ? (
          <>
            {/* Foil Unwind -> Hot Drum & Nip <- LDPE Unwind -> Shellac -> Chill Roll */}
            <circle cx="290" cy="48" r="20" fill="#1E293B" stroke="#10B981" strokeWidth="2.5" />
            <text x="290" y="20" fill="#A7F3D0" fontSize="8.5" fontFamily="monospace" textAnchor="middle">
              LDPE 100-150µm
            </text>
            <line x1="290" y1="68" x2="290" y2="115" stroke="#10B981" strokeWidth="2.5" />
            <circle cx="290" cy="115" r="22" fill="#7C2D12" stroke="#F59E0B" strokeWidth="2.5" />
            <text x="290" y="150" fill="#FCD34D" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              HOT DRUM + NIP
            </text>
            <rect x="370" y="84" width="130" height="40" rx="6" fill="#1E293B" stroke="#F97316" strokeWidth="1.6" />
            <text x="435" y="102" fill="#FED7AA" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              SHELLAC TOP DRYER
            </text>
            <text x="435" y="114" fill="#FDBA74" fontSize="7.5" fontFamily="monospace" textAnchor="middle">
              Gravure Wash Station
            </text>
            <circle cx="560" cy="115" r="18" fill="#082F49" stroke="#38BDF8" strokeWidth="2.5" />
            <text x="560" y="148" fill="#7DD3FC" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              CHILL ROLL
            </text>
            <line x1="210" y1="115" x2="700" y2="115" stroke="#38BDF8" strokeWidth="3.5" />
          </>
        ) : isSL ? (
          <>
            {/* 5-Roller Coating -> Zero Oven -> Sec Unwind + Heated Nip */}
            <rect x="175" y="82" width="125" height="44" rx="6" fill="#0F172A" stroke="#14B8A6" strokeWidth="1.8" />
            <text x="237" y="101" fill="#5EEAD4" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              5-ROLLER 2K-PU HEAD
            </text>
            <text x="237" y="115" fill="#99F6E4" fontSize="7.5" fontFamily="monospace" textAnchor="middle">
              100% Solids • Jacketed
            </text>
            <line x1="210" y1="115" x2="700" y2="115" stroke="#14B8A6" strokeWidth="3.5" />
            <text x="395" y="102" fill="#2DD4BF" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              ZERO DRYING TUNNEL • ZERO VOC
            </text>
            <circle cx="540" cy="48" r="20" fill="#1E293B" stroke="#F59E0B" strokeWidth="2.5" />
            <text x="540" y="20" fill="#FDE68A" fontSize="8.5" fontFamily="monospace" textAnchor="middle">
              WEB 2 UNWIND
            </text>
            <line x1="540" y1="68" x2="540" y2="115" stroke="#F59E0B" strokeWidth="2.5" />
            <circle cx="540" cy="115" r="14" fill="#1E293B" stroke="#38BDF8" strokeWidth="2.2" />
            <text x="540" y="148" fill="#38BDF8" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              HEATED NIP
            </text>
          </>
        ) : isDryWet ? (
          <>
            {/* Gravure Head -> 30ft Tunnel -> Sec Unwind + Pneumatic Dry Nip */}
            <rect x="165" y="80" width="95" height="42" rx="6" fill="#0F172A" stroke="#D97706" strokeWidth="1.8" />
            <text x="212" y="99" fill="#FDE68A" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              GRAVURE COATER
            </text>
            <text x="212" y="112" fill="#CBD5E1" fontSize="7.5" fontFamily="monospace" textAnchor="middle">
              Dry / Wet Head
            </text>
            <rect x="285" y="88" width="180" height="46" rx="6" fill="#450A0A" stroke="#F87171" strokeWidth="1.6" />
            <text x="375" y="108" fill="#FECACA" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              30-FT DRYING TUNNEL
            </text>
            <text x="375" y="122" fill="#FCA5A5" fontSize="7.5" fontFamily="monospace" textAnchor="middle">
              Pneumatic Hood • Balanced Exhaust
            </text>
            <circle cx="540" cy="48" r="20" fill="#1E293B" stroke="#38BDF8" strokeWidth="2.5" />
            <text x="540" y="20" fill="#BAE6FD" fontSize="8.5" fontFamily="monospace" textAnchor="middle">
              WEB CHASER + POLY
            </text>
            <line x1="540" y1="68" x2="540" y2="115" stroke="#38BDF8" strokeWidth="2.5" />
            <circle cx="540" cy="115" r="14" fill="#1E293B" stroke="#10B981" strokeWidth="2.2" />
            <text x="540" y="148" fill="#6EE7B7" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              DRY NIP
            </text>
            <line x1="210" y1="115" x2="700" y2="115" stroke="#38BDF8" strokeWidth="3.5" />
          </>
        ) : isAluAlu ? (
          <>
            {/* OPA/Alu Gravure + Heated Tunnel -> Sec PVC Web -> Chill & Hot Nip */}
            <rect x="155" y="80" width="110" height="42" rx="6" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.8" />
            <text x="210" y="99" fill="#FDE68A" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              PU GRAVURE HEAD
            </text>
            <text x="210" y="112" fill="#CBD5E1" fontSize="7.5" fontFamily="monospace" textAnchor="middle">
              OPA 25µm + Al 45µm
            </text>
            <rect x="290" y="88" width="170" height="46" rx="6" fill="#450A0A" stroke="#FB7185" strokeWidth="1.6" />
            <text x="375" y="108" fill="#FECDD3" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              MULTI-ZONE TUNNEL
            </text>
            <text x="375" y="122" fill="#FDA4AF" fontSize="7.5" fontFamily="monospace" textAnchor="middle">
              Individual Blowers
            </text>
            <circle cx="535" cy="48" r="20" fill="#1E293B" stroke="#10B981" strokeWidth="2.5" />
            <text x="535" y="20" fill="#A7F3D0" fontSize="8.5" fontFamily="monospace" textAnchor="middle">
              PVC 60µm / ALU
            </text>
            <line x1="535" y1="68" x2="535" y2="115" stroke="#10B981" strokeWidth="2.5" />
            <circle cx="535" cy="115" r="16" fill="#7C2D12" stroke="#F59E0B" strokeWidth="2.2" />
            <text x="535" y="148" fill="#FCD34D" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              HOT NIP + CHILL
            </text>
            <line x1="210" y1="115" x2="700" y2="115" stroke="#38BDF8" strokeWidth="3.5" />
          </>
        ) : isRoto ? (
          <>
            {/* Multi-Color Gravure Stations + Overhead Drying Chambers + ARC */}
            <rect x="160" y="82" width="115" height="44" rx="6" fill="#4C0519" stroke="#FB7185" strokeWidth="1.8" />
            <text x="217" y="101" fill="#FECDD3" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              6-8 COLOR DECKS
            </text>
            <text x="217" y="114" fill="#FDA4AF" fontSize="7.5" fontFamily="monospace" textAnchor="middle">
              Gravure + Doctor Blade
            </text>
            <rect x="305" y="82" width="175" height="44" rx="6" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.8" />
            <text x="392" y="101" fill="#E0F2FE" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              OVERHEAD DRY CHAMBERS
            </text>
            <text x="392" y="114" fill="#7DD3FC" fontSize="7.5" fontFamily="monospace" textAnchor="middle">
              Auto Color Register (ARC)
            </text>
            <rect x="510" y="86" width="110" height="38" rx="6" fill="#1E293B" stroke="#10B981" strokeWidth="1.6" />
            <text x="565" y="103" fill="#A7F3D0" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              WEB INSPECTION
            </text>
            <text x="565" y="115" fill="#6EE7B7" fontSize="7.5" fontFamily="monospace" textAnchor="middle">
              ELS Synchronized
            </text>
            <line x1="210" y1="115" x2="700" y2="115" stroke="#FB7185" strokeWidth="3.5" />
          </>
        ) : isSep ? (
          <>
            {/* Foil Separation Span -> Pneumatic Nip & Dancer -> Dual Rewind */}
            <rect x="180" y="84" width="135" height="44" rx="6" fill="#064E3B" stroke="#34D399" strokeWidth="1.8" />
            <text x="247" y="103" fill="#D1FAE5" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              PRECISION DANCER
            </text>
            <text x="247" y="116" fill="#6EE7B7" fontSize="7.5" fontFamily="monospace" textAnchor="middle">
              Low-Tension Foil Control
            </text>
            <rect x="355" y="84" width="165" height="44" rx="6" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.8" />
            <text x="437" y="103" fill="#E0F2FE" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              SEPARATION ROLLERS
            </text>
            <text x="437" y="116" fill="#7DD3FC" fontSize="7.5" fontFamily="monospace" textAnchor="middle">
              Split Path to Twin Shafts
            </text>
            <line x1="210" y1="115" x2="700" y2="88" stroke="#10B981" strokeWidth="2.8" />
            <line x1="210" y1="115" x2="700" y2="132" stroke="#34D399" strokeWidth="2.8" />
          </>
        ) : isFoilStock ? (
          <>
            {/* CB Spool (150-600 um) -> Flattener / Trim -> Primary Inspection -> MS Mill Spool Rewind */}
            <rect x="165" y="84" width="130" height="44" rx="6" fill="#0F172A" stroke="#14B8A6" strokeWidth="1.8" />
            <text x="230" y="103" fill="#5EEAD4" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              FLATTENER + BRIDLE
            </text>
            <text x="230" y="116" fill="#99F6E4" fontSize="7.5" fontFamily="monospace" textAnchor="middle">
              150–600µm Foil Stock
            </text>
            <rect x="330" y="84" width="170" height="44" rx="6" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.8" />
            <text x="415" y="103" fill="#FDE68A" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              PRIMARY INSPECTION
            </text>
            <text x="415" y="116" fill="#FCD34D" fontSize="7.5" fontFamily="monospace" textAnchor="middle">
              LED Table + Splice / Trim
            </text>
            <rect x="530" y="86" width="110" height="38" rx="6" fill="#064E3B" stroke="#34D399" strokeWidth="1.6" />
            <text x="585" y="103" fill="#D1FAE5" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              HIGH-TORQUE TENSION
            </text>
            <text x="585" y="115" fill="#6EE7B7" fontSize="7.5" fontFamily="monospace" textAnchor="middle">
              Pre-Rolling Mill Ready
            </text>
            <line x1="210" y1="115" x2="700" y2="115" stroke="#5EEAD4" strokeWidth="3.8" />
          </>
        ) : isHeavyGauge ? (
          <>
            {/* Hydraulic Shaftless -> Driven Rotary Shear -> Twin Heavy Lay-On Rewind */}
            <rect x="170" y="84" width="130" height="44" rx="6" fill="#1E1B4B" stroke="#818CF8" strokeWidth="1.8" />
            <text x="235" y="103" fill="#E0E7FF" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              HYDRAULIC BRAKE
            </text>
            <text x="235" y="116" fill="#A5B4FC" fontSize="7.5" fontFamily="monospace" textAnchor="middle">
              50–350µm Heavy Web
            </text>
            <rect x="340" y="84" width="160" height="44" rx="6" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.8" />
            <text x="420" y="103" fill="#FDE68A" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              DRIVEN ROTARY SHEAR
            </text>
            <text x="420" y="116" fill="#FCD34D" fontSize="7.5" fontFamily="monospace" textAnchor="middle">
              Top/Bottom Burr-Free Cut
            </text>
            <line x1="210" y1="115" x2="700" y2="115" stroke="#818CF8" strokeWidth="3.8" />
          </>
        ) : (
          <>
            {/* Slitting / Doctoring Path: Web Guide -> Load-Cell Brake -> Slit Unit -> Duplex Rewind */}
            <rect x="175" y="86" width="115" height="44" rx="6" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.8" />
            <text x="232" y="105" fill="#E0F2FE" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              DIGITAL WEB GUIDE
            </text>
            <text x="232" y="119" fill="#7DD3FC" fontSize="7.5" fontFamily="monospace" textAnchor="middle">
              Load-Cell / Ultrasonic Tension
            </text>

            <rect x="335" y="84" width="145" height="48" rx="6" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.8" />
            <text x="407" y="105" fill="#FDE68A" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              {machine.slug === "cantilever-slitting-machine"
                ? "BALL-SCREW + RAZOR"
                : machine.slug === "surface-slitting-machine"
                  ? "ROTARY + GROOVE ROLL"
                  : machine.slug === "mini-slitter-cum-doctoring-machine"
                    ? "INSPECTION / DOCTORING"
                    : "ROTARY / RAZOR SLIT"}
            </text>
            <text x="407" y="120" fill="#FCD34D" fontSize="7.5" fontFamily="monospace" textAnchor="middle">
              High-Capacity Trim Disposal Chute
            </text>
            <line x1="210" y1="115" x2="700" y2="115" stroke="#10B981" strokeWidth="3.5" />
          </>
        )}

        {/* Duplex Rewinder Stand */}
        <circle cx="710" cy="84" r="20" fill="#1E293B" stroke="#10B981" strokeWidth="3" />
        <circle cx="710" cy="132" r="20" fill="#1E293B" stroke="#10B981" strokeWidth="3" />
        <text x="710" y="168" fill="#6EE7B7" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
          {machine.slug === "cantilever-slitting-machine"
            ? "CANTILEVER"
            : machine.slug === "surface-slitting-machine"
              ? "TWIN SURFACE"
              : machine.slug === "separator-machine"
                ? "DUAL FOIL COILS"
                : machine.slug === "foil-stock-rewinder"
                  ? "MS MILL SPOOL"
                  : machine.slug === "heavy-gauge-slitter-rewinder"
                    ? "HEAVY LAY-ON"
                    : "DUPLEX REWIND"}
        </text>
      </svg>
    </div>
  );
}
