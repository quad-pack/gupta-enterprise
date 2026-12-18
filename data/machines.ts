export type MachineCategory =
  | "slitting"
  | "foil-converting"
  | "lamination"
  | "coating"
  | "printing";

export interface MachineSpecRow {
  label: string;
  value: string;
}

export interface MachineItem {
  slug: string;
  modelCode: string;
  name: string;
  shortName: string;
  category: MachineCategory;
  categoryLabel: string;
  tagline: string;
  summary: string;
  image: string;
  secondaryImage?: string;
  imageFit?: "cover" | "contain";
  videoSrc?: string;
  videoPoster?: string;
  videoTitle?: string;
  maxSpeed: string;
  workingWidth: string;
  substrates: string[];
  applications: string[];
  features: string[];
  specs: MachineSpecRow[];
  isCustomizableNote?: string;
}

export const COMPANY_INFO = {
  name: "GUPTA ENTERPRISE",
  legalLine: "Gupta Enterprise — Total Solution Provider for Converting Industries",
  phone: "+91 89809 32268",
  whatsappDigits: "918980932268",
  email: "kashinath.gupta101@gmail.com",
  address:
    "Survey No. 158, Plot No. 34, Kalpataru Industrial Estate, Near Khatraj Cross Road, Vill: Karoli, Ta: Kalol, Dist. Gandhinagar, Gujarat – 382721",
  shortLocation: "Karoli (Khatraj Cross Road), Kalol, Gandhinagar, Gujarat",
  gstn: "24AGKPG9664N1ZQ",
};

export const MACHINES: MachineItem[] = [
  {
    slug: "cantilever-slitting-machine",
    modelCode: "GE-CANT 750",
    name: "Cantilever Slitting Machine",
    shortName: "Cantilever Slitter",
    category: "slitting",
    categoryLabel: "Slitting & Doctoring",
    tagline: "300–750 MPM • 3-Drive Siemens Digital AC + HMI PLC Control",
    summary:
      "High-speed 3-drive cantilever center-winding slitter rewinder engineered for zero-defect pharmaceutical blister foils, Alu-Alu, rigid PVC/PVDC, and extensible packaging films.",
    image: "/images/machines/cantilever-slitter.jpg",
    maxSpeed: "300 – 750 MPM",
    workingWidth: "Custom Built per Customer Requirement",
    substrates: [
      "Blister Al Foil",
      "Alu-Alu Cold Form",
      "PVC / PVDC",
      "PVC / PE / PVDC",
      "Coated & Laminated Paper",
      "PET / BOPP Films",
    ],
    applications: [
      "Pharmaceutical Blister Reels",
      "High-Speed FFS Pouch Stock",
      "Laminated & Extensible Film Rolls",
    ],
    features: [
      "Three-drive Siemens Digital AC drive architecture with HMI touchscreen PLC interface for low-maintenance precision.",
      "Cantilever center-winding rewinders enabling ultra-fast roll unloading and minimal operator downtime.",
      "Combo ball-screw rotary cutter and razor-blade slitting unit for rapid slit-width changeover (25 mm / 50 mm+).",
      "Separate heavy-duty shaftless unwinder for 76 / 152 mm cores with I&D digital edge/line guide on a 50 mm tracking trolley.",
      "Ultrasonic / load-cell unwind tension control coupled with a 6-caliper imported pneumatic brake.",
      "High-capacity trim disposal blower with extraction chute and full sequence safety interlocks.",
    ],
    specs: [
      { label: "Materials Processed", value: "Aluminium Foils, Blister Foil, Alu-Alu, PVC/PVDC, Films & Coated Paper" },
      { label: "Machine Architecture", value: "Cantilever Center Winding • Shaftless Unwind" },
      { label: "Working Width", value: "Customized as per customer requirement" },
      { label: "Core ID Adaptors", value: "76 mm (3\") / 152 mm (6\")" },
      { label: "Minimum Slit Width", value: "25 mm / 50 mm (application dependent)" },
      { label: "Maximum Production Speed", value: "300 MPM to 750 MPM" },
      { label: "Drive & Automation", value: "3-Drive Siemens Digital AC Drive + Touchscreen HMI PLC" },
      { label: "Cutting System", value: "Ball-Screw Rotary Shear + Razor Combo Slitting" },
      { label: "Web Guide & Tension", value: "Digital Traveling Trolley (50 mm stroke) + Ultrasonic / Load-Cell Brake" },
    ],
  },
  {
    slug: "centre-slitting-machine",
    modelCode: "GE-CENT 400",
    name: "Centre Slitting Machine",
    shortName: "Centre Slitter",
    category: "slitting",
    categoryLabel: "Slitting & Doctoring",
    tagline: "200–400 MPM • Versatile Duplex Air / Mechanical Shaft Center Winder",
    summary:
      "Heavy-duty duplex center slitter rewinder designed to process high-tensile polymeric films, aluminium foils, papers, and multi-layer flexible laminates cleanly.",
    image: "/images/machines/centre-slitter.jpg",
    secondaryImage: "/images/machines/centre-slitter-wide.jpg",
    maxSpeed: "200 – 400 MPM",
    workingWidth: "Custom Built per Customer Requirement",
    substrates: ["PET / BOPP Films", "Aluminium Foil", "Kraft & Poster Paper", "Multi-Ply Laminates"],
    applications: ["Flexible Pouch Laminates", "Converted Film Rolls", "Aluminium & Paper Converting"],
    features: [
      "Duplex mechanical or air-shaft center-winding system configurable directly to customer substrate tension profiles.",
      "Digital AC drive control from Siemens or Lenze with load-cell or diameter-sensor pneumatic / motorized tension control.",
      "Digital unwind web-cum-line guide system mounted on a heavy-duty traveling unwind trolley.",
      "Integrated safety interlocks across all mechanical, pneumatic, and drive sequences with standard industrial motors.",
    ],
    specs: [
      { label: "Materials Processed", value: "High-Tensile Films, Aluminium Foils, Papers & Flexible Laminates" },
      { label: "Rewind Shaft Type", value: "Duplex Mechanical or Air Shaft (Center Winding)" },
      { label: "Rewinder Diameter", value: "Minimum 600 mm (higher on order)" },
      { label: "Minimum Slit Size", value: "50 mm" },
      { label: "Maximum Production Speed", value: "200 MPM to 400 MPM (based on application)" },
      { label: "Drive System", value: "Siemens / Lenze Digital AC Drive + Load-Cell / Dia-Sensor Tension" },
      { label: "Web Guiding", value: "Digital Unwind Web & Line Guide on Heavy Traveling Trolley" },
    ],
  },
  {
    slug: "surface-slitting-machine",
    modelCode: "GE-SURF 350",
    name: "Surface Slitting Machine",
    shortName: "Surface Slitter",
    category: "slitting",
    categoryLabel: "Slitting & Doctoring",
    tagline: "200–350 MPM • Wide-Web Twin Surface Drum Winder up to 1500 mm",
    summary:
      "Robust duplex surface-drum slitter rewinder built for wide webs (up to 1500 mm), rigid heavy PVC, thick aluminium foils, polyfilms, and coated papers.",
    image: "/images/machines/surface-slitter.jpg",
    maxSpeed: "200 – 350 MPM",
    workingWidth: "800 / 1000 / 1200 / 1500 mm",
    substrates: ["Rigid PVC Film", "Thick Aluminium Foil", "Polyfilms (LDPE / CPP)", "Kraft & Coated Papers"],
    applications: ["Heavy-Gauge PVC & Foil Reels", "Wide-Width Polyfilm Converting", "High-Torque Roll Winding"],
    features: [
      "Dual-mode slitting using top/bottom rotary blades alongside groove-roll razor slitting for rapid format changeovers.",
      "Twin rewinder stations riding on a heavy surface drum to stagger alternate slit rolls without web interleaving.",
      "Pneumatic rewind arm lifting system delivering safe heavy-roll handling and programmable positive winding pressure.",
      "Heavy-duty traveling unwinder assembly (1000 mm OD) with automatic web guiding and trim blower chute.",
    ],
    specs: [
      { label: "Materials Processed", value: "Thick PVC, Aluminium Foils, Polyfilms, Papers & Flexible Webs" },
      { label: "Standard Working Widths", value: "800 mm, 1000 mm, 1200 mm, 1500 mm" },
      { label: "Unwinder Diameter", value: "1000 mm" },
      { label: "Rewinder Diameter", value: "Minimum 600 mm" },
      { label: "Minimum Slit Width", value: "50 mm" },
      { label: "Maximum Production Speed", value: "200 MPM to 350 MPM" },
      { label: "Cutting System", value: "Top & Bottom Rotary + Groove-Roll Razor Blades + Trim Chute" },
    ],
  },
  {
    slug: "mini-slitter-cum-doctoring-machine",
    modelCode: "GE-DOC 500",
    name: "Mini Slitter Cum Doctoring Machine",
    shortName: "Doctoring Machine",
    category: "slitting",
    categoryLabel: "Slitting & Doctoring",
    tagline: "Up to 500 mm OD • Single-Operator Reel Salvage, Edge Trim & Re-Inspection",
    summary:
      "Compact, fast-changeover doctoring and mini-slitting station built to salvage telescoped, edge-shifted, or print-defective laminated reels up to 500 mm diameter.",
    image: "/images/machines/doctoring-slitter.jpg",
    maxSpeed: "Fast Re-Inspection Speed",
    workingWidth: "Compact Format up to 500 mm Roll OD",
    substrates: ["Printed Films", "Laminated Reels", "Blister Foil Rolls", "BOPP / PET Webs"],
    applications: ["Salvaging Telescoped Reels", "Splice & Print Defect Removal", "Final Pharma QC Re-Winding"],
    features: [
      "Operated easily by a single operator to recover misaligned, telescoped, or splice-defective finished reels.",
      "Pneumatic air shafts on both unwinder and rewinder allow rapid core loading and minimal downtime.",
      "All web-passing idler rollers are heavy-duty and dynamically balanced for scratch-free reverse inspection.",
      "Equipped with a digital web-guide mounted on a heavy traveling trolley for accurate edge alignment.",
    ],
    specs: [
      { label: "Application", value: "Reel Salvage, Inspection & Edge-Trim Rewinding" },
      { label: "Max Reel Diameter", value: "Up to 500 mm OD" },
      { label: "Shaft Configuration", value: "Pneumatic Air Shafts on Unwinder & Rewinder" },
      { label: "Web Alignment", value: "Web-Guide Mounted Heavy Traveling Trolley" },
      { label: "Roller Spec", value: "Heavy-Duty Dynamically Balanced Idler Rollers" },
      { label: "Crew Requirement", value: "Single-Operator Operation" },
    ],
  },
  {
    slug: "foil-stock-rewinder",
    modelCode: "GE-FSR 600",
    name: "Foil Stock Rewinder",
    shortName: "Foil Stock Rewinder",
    category: "foil-converting",
    categoryLabel: "Foil & Heavy Rewinding",
    tagline: "Pre-Rolling-Mill Line • 150–600 µm Foil Stock (CB Spool → MS Spool) & Primary Inspection",
    summary:
      "Heavy-duty pre-rolling-mill Foil Stock Rewinder engineered to transfer thick 150–600 µm aluminium foil stock from incoming Cardboard (CB) spools onto Mild Steel (MS) rolling-mill spools with inline primary inspection and trimming prior to Foil Rolling Mills.",
    image: "/images/machines/foil-stock-rewinder.jpg",
    maxSpeed: "Up to 300 – 450 MPM (Custom)",
    workingWidth: "1000 – 1600 mm (Mill Width)",
    substrates: [
      "Foil Stock 150–600 µm",
      "CB Spool Input Coil",
      "MS Spool Output Mill Coil",
      "Hot / Cold Rolled Al Stock",
    ],
    applications: [
      "Upstream Preparation Before Foil Rolling Mill",
      "CB Spool to Mild Steel (MS) Spool Transfer",
      "Primary Foil Stock Surface Inspection & Edge Conditioning",
    ],
    features: [
      "Engineered specifically as an upstream pre-rolling-mill station converting Cardboard (CB) spool foil stock coils cleanly onto heavy Mild Steel (MS) rolling-mill spools.",
      "Processes thick 150 µm to 600 µm (0.15–0.60 mm) aluminium foil stock under high-torque closed-loop web tension for compact, telescope-free mill coils.",
      "Dedicated Primary Inspection table equipped with high-CRI overhead LED lighting for early surface pit, oil stain, burr, and edge-crack detection.",
      "Heavy-duty hydraulic shaftless unwind & rewind headstocks accommodate oversized CB/MS spool IDs with hydraulic coil-car loading/unloading option.",
      "Optional multi-roller flattener/bridle stand, edge-trim rotary shear unit, and heavy-gauge ultrasonic/overlap foil splicing unit.",
    ],
    specs: [
      { label: "Process Stage", value: "Upstream Pre-Rolling-Mill Rewinding & Primary Inspection" },
      { label: "Foil Stock Thickness", value: "150 µm to 600 µm (0.15 mm – 0.60 mm Aluminium Foil Stock)" },
      { label: "Spool Changeover", value: "Cardboard (CB) Spool Unwind → Mild Steel (MS) Rolling-Mill Spool Rewind" },
      { label: "Inspection System", value: "Primary Surface Inspection Table + High-CRI Overhead Inspection Lighting" },
      { label: "Working Width", value: "1000 mm to 1600 mm (Matched to Foil Rolling Mill Width)" },
      { label: "Drive & Tension", value: "High-Torque Siemens / Lenze Vector Drives + Hydraulic / Shaftless Chucks" },
    ],
    isCustomizableNote:
      "Custom engineered to exact rolling-mill MS spool OD/length, heavy coil weight (up to 10+ Tons), and optional inline edge trimming.",
  },
  {
    slug: "separator-machine",
    modelCode: "GE-SEP 400",
    name: "Foil Separator Machine",
    shortName: "Foil Separator",
    category: "foil-converting",
    categoryLabel: "Foil & Heavy Rewinding",
    tagline: "Up to 350–400 MPM • Thin-Gauge Double-Rolled Aluminium Foil Separator",
    summary:
      "Vertical heavy-frame foil separator and twin-shaft rewinder engineered specifically to separate double-rolled ultra-thin converter aluminium foil (6.35–9 µm) under ultra-low closed-loop PLC tension control.",
    image: "/images/machines/foil-separator.jpg",
    imageFit: "contain",
    maxSpeed: "300 – 400 MPM",
    workingWidth: "1000 – 1300 mm (Custom)",
    substrates: ["Double-Rolled Al Foil 6.35–9 µm", "Ultra-Thin Converter Foil", "Soft-Temper Thin Foil"],
    applications: ["Rolling Mill Double-Foil Separation", "Pin-Hole Free Thin Foil Rewinding", "Dual-Spool Converter Preparation"],
    features: [
      "Rigid vertical column steel frame eliminates vibration across delicate micro-gauge aluminium foil webs.",
      "Dual independent tension-controlled rewind stations allow simultaneous crease-free separation of matte/bright foil plies.",
      "Touchscreen HMI PLC synchronizes pneumatic nip/dancer cylinders and speed-matched idle rollers.",
      "Dynamically balanced aluminum & rubberized guide rollers prevent foil wrinkling and web breaks.",
    ],
    specs: [
      { label: "Primary Function", value: "Thin Double-Rolled Aluminium Foil Separation / Rewinding" },
      { label: "Foil Thickness", value: "6.35 µm to 15 µm Double-Rolled Aluminium Foil" },
      { label: "Working Width", value: "1000 mm to 1300 mm (Customized per requirement)" },
      { label: "Maximum Production Speed", value: "300 MPM to 400 MPM" },
      { label: "Rewind Architecture", value: "Dual Tension-Controlled Pneumatic Rewind Shafts" },
      { label: "Drive & Control", value: "Digital AC Vector Drives + Touchscreen HMI PLC" },
    ],
    isCustomizableNote:
      "Built specifically for aluminium foil rolling mills and converter foil separation with optional edge-trim knives.",
  },
  {
    slug: "heavy-gauge-slitter-rewinder",
    modelCode: "GE-HGSR 350",
    name: "Heavy Gauge Slitter Rewinder",
    shortName: "Heavy Gauge Slitter",
    category: "foil-converting",
    categoryLabel: "Foil & Heavy Rewinding",
    tagline: "200–350 MPM • High-Torque Thick Foil, Rigid PVC & Sheet Slitter Rewinder",
    summary:
      "Extra-heavy-duty shear slitting and surface/center rewinding line engineered for thick-gauge aluminium strip/foil (up to 300+ µm), rigid pharma PVC/PVDC, APET sheet, and heavy boards.",
    image: "/images/machines/heavy-gauge-slitter.jpg",
    maxSpeed: "200 – 350 MPM",
    workingWidth: "1000 – 1600 mm (Custom)",
    substrates: ["Heavy Gauge Al Foil (50–300 µm)", "Rigid PVC / PVDC Sheet", "Thick APET / HIPS", "Board & Kraft Stock"],
    applications: ["Thick Foil & Tag Stock Converting", "Rigid Blister Thermoforming Reels", "High-Torque Wide-Web Slitting"],
    features: [
      "Heavy fabricated steel side-frames with floor-level hydraulic shaftless unwinder supporting large jumbo coil weights.",
      "Driven heavy-duty top-and-bottom rotary shear knives cleanly slice rigid plastics and thick metallic webs without burrs.",
      "Twin upper/lower rewind stations with hydraulic/pneumatic lay-on pressing arms maintain tight core density.",
      "High-capacity edge trim extraction blower and Siemens HMI PLC synchronization across high-torque vector drives.",
    ],
    specs: [
      { label: "Gauge Range", value: "50 µm to 350+ µm Aluminium Foil / Rigid PVC / APET" },
      { label: "Working Width", value: "1000 mm / 1200 mm / 1500 mm / 1600 mm" },
      { label: "Cutting System", value: "Heavy-Duty Driven Rotary Shear Knives + Trim Extraction" },
      { label: "Maximum Production Speed", value: "200 MPM to 350 MPM" },
      { label: "Unwind / Rewind OD", value: "Up to 1200 mm Unwind • 800 mm Twin Rewind" },
      { label: "Drive & Tension", value: "Heavy-Duty Vector Drives + Multi-Caliper Pneumatic Brake" },
    ],
    isCustomizableNote:
      "Customizable for coreless heavy coil winding, motorized knife positioning, and hydraulic roll unloading carts.",
  },
  {
    slug: "vmch-coating-machine",
    modelCode: "GE-VMCH 100",
    name: "VMCH Coating Machine",
    shortName: "VMCH Blister Coater",
    category: "coating",
    categoryLabel: "Coating Lines",
    tagline: "100 MPM • Single-Pass 3-Roll VMCH Heat-Seal + Reverse Shellac Wash",
    summary:
      "Specialized pharmaceutical aluminium blister foil coater engineered to apply precision VMCH Heat-Seal Lacquer (5 heating + 2 cooling zones) alongside reverse shellac print primer in one continuous pass.",
    image: "/images/machines/vmch-coater.jpg",
    imageFit: "contain",
    videoSrc: "/videos/hsl-coating-client.mp4",
    videoPoster: "/images/gallery/poster-hsl-client.jpg",
    videoTitle: "HSL / VMCH Blister Coating Machine Running at Client Site",
    maxSpeed: "100 MPM",
    workingWidth: "1000 mm",
    substrates: ["Blister Aluminium Foil 20–25 µm"],
    applications: [
      "Pharma Push-Through Blister Foil (20 µm / 25 µm)",
      "VMCH Heat-Seal Lacquering",
      "Reverse Print Primer / Shellac Wash",
    ],
    features: [
      "Dual inline stations: Three-Roll / Gravure system for VMCH Heat-Seal Lacquer plus Gravure Shellac primer on the reverse surface.",
      "5 independent heating zones + 2 cooling zones inside an insulated high-velocity VMCH tunnel, each with dedicated air blowers.",
      "Teflon-coated top dryer rollers prevent heat-seal lacquer pick-off or shifting from freshly coated foil.",
      "Uniform hot-air nozzles positioned opposite idle support rollers prevent flutter on delicate 20–25 µm foil webs.",
      "Pneumatic actuation across pressure rollers, doctor blades, drying tunnel hoods, and nip assemblies.",
    ],
    specs: [
      { label: "Target Substrate", value: "Hard-Temper Pharma Blister Aluminium Foil (20–25 µm)" },
      { label: "Working Width", value: "1000 mm" },
      { label: "Unwinder & Rewinder OD", value: "1000 mm / 1000 mm" },
      { label: "Coating Method", value: "VMCH: 3-Roll / Gravure • Reverse Shellac: Gravure Method" },
      { label: "VMCH Drying Tunnel", value: "5 Heating Zones + 2 Cooling Zones (Individual Air Blowers)" },
      { label: "Shellac Drying Tunnel", value: "Dedicated Insulated Tunnel with Separate Air Blower" },
      { label: "Maximum Production Speed", value: "100 MPM" },
      { label: "Drying Media", value: "Electrical Heaters / Hot-Air Generator" },
    ],
  },
  {
    slug: "dry-wet-lamination-machine",
    modelCode: "GE-DW 150",
    name: "Dry & Wet Lamination Machine",
    shortName: "Dry & Wet Laminator",
    category: "lamination",
    categoryLabel: "Lamination Lines",
    tagline: "150 MPM • Multi-Web Dry-Bond PU + Optional Water-Based Wet Lamination",
    summary:
      "Versatile gravure-coating dry-bond laminator for Polyester, BOPP, Aluminium Foil, and LDPE/HDPE (with optional Wet Lamination attachment for water-based paper-to-foil structures).",
    image: "/images/machines/dry-wet-laminator.jpg",
    maxSpeed: "150 MPM",
    workingWidth: "300 – 1000 mm",
    substrates: ["PET (Polyester)", "BOPP Film", "Aluminium Foil", "LDPE / HDPE", "Paper (Wet Option)"],
    applications: [
      "2-Ply & 3-Ply Flexible Laminates",
      "Specialty Lacquer Coating",
      "Water-Based Wet Paper/Foil Lamination",
    ],
    features: [
      "Gravure coating assembly compatible with both integral-shaft and hollow-type engraved cylinders.",
      "30-foot insulated drying tunnel with pneumatically opening hoods, manual air dampers, and balanced exhaust nozzles.",
      "Flexible heating options: Electrical Radiators, Indirect Burners, or Thermic Fluid Radiator heating.",
      "Primary unwinder edge guiding combined with a Web Chaser unit on the secondary poly unwinder.",
      "Equal-pressure pneumatic dry nip unit with vibration-free operator catwalk and Center or Surface rewinding.",
    ],
    specs: [
      { label: "Substrates Processed", value: "PET, BOPP, Aluminium Foil, LDPE/HDPE (+ Paper with Wet Attachment)" },
      { label: "Working Web Width", value: "300 mm to 1000 mm" },
      { label: "Drying Tunnel", value: "30 Feet Length • Electrical / Thermic Fluid / Imported Burner" },
      { label: "Coating System", value: "Gravure (Integral & Hollow Rollers) • Pneumatic Pressure & Doctor Blade" },
      { label: "Maximum Production Speed", value: "150 MPM" },
      { label: "Web Control & Rewind", value: "Primary Web Guide + Secondary Web Chaser • Center / Surface Rewind" },
    ],
  },
  {
    slug: "heat-press-lamination-machine",
    modelCode: "GE-HP 100",
    name: "Heat & Press Lamination Machine",
    shortName: "Heat & Press Laminator",
    category: "lamination",
    categoryLabel: "Lamination Lines",
    tagline: "100 MPM • Pharma Foil (20–50 µm) + LDPE (100–150 µm) Strip & Shellac Line",
    summary:
      "Solventless thermal-nip laminator pairing pharma-grade aluminium foil directly with poly film over a heated drum, complete with chilled cooling roller and reverse shellac gravure wash unit.",
    image: "/images/machines/heat-press-laminator.jpg",
    imageFit: "contain",
    videoSrc: "/videos/heat-press-client.mp4",
    videoPoster: "/images/gallery/poster-heat-press-client.jpg",
    videoTitle: "Heat & Press Lamination Machine Running at Client Site",
    maxSpeed: "100 MPM",
    workingWidth: "1000 mm",
    substrates: ["Pharma Al Foil 20–50 µm", "LDPE Film 100–150 µm"],
    applications: ["Pharmaceutical Strip Packaging Foil", "Poly-Foil Moisture-Barrier Laminates"],
    features: [
      "Bonds 20–50 µm pharma-grade aluminium foil with 100–150 µm LDPE film via precision hot-drum + pneumatic rubber nip pressure.",
      "Inline rotogravure shellac wash station with high-velocity top tunnel dryer for reverse foil protection.",
      "Dedicated chill roll cools laminated foil-poly composite cleanly prior to high-speed rewinding.",
      "Adjustable tension/spreader rollers compensate for gauge profile variations across incoming jumbo foil reels.",
    ],
    specs: [
      { label: "Primary Unwinder Material", value: "20 to 50 µm Pharma-Grade Aluminium Foil (1000 mm OD)" },
      { label: "Secondary Unwinder Material", value: "100 to 150 µm LDPE Film (500 mm OD)" },
      { label: "Rewinder Diameter", value: "1000 mm OD" },
      { label: "Working Width", value: "1000 mm" },
      { label: "Maximum Production Speed", value: "100 MPM" },
      { label: "Drive & Drying Media", value: "Siemens Digital Drive • Electrical Heater / Hot-Air Generator" },
    ],
  },
  {
    slug: "alu-alu-lamination-machine",
    modelCode: "GE-ALU 100",
    name: "Alu-Alu Lamination Machine",
    shortName: "Alu-Alu Laminator",
    category: "lamination",
    categoryLabel: "Lamination Lines",
    tagline: "100–120 MPM • High-Barrier 3-Ply OPA / Al Foil / PVC Cold-Form Line",
    summary:
      "Multi-station pharmaceutical cold-form Alu-Alu laminating line engineered for zero-curl, pinhole-free bonding of OPA (Nylon), Soft-Temper Aluminium Foil (45–60 µm), and Rigid PVC.",
    image: "/images/machines/alu-alu-laminator.jpg",
    secondaryImage: "/images/machines/alu-alu-laminator-line.jpg",
    videoSrc: "/videos/alu-alu-triplex-client.mp4",
    videoPoster: "/images/gallery/poster-alu-alu-client.jpg",
    videoTitle: "Alu-Alu Cold-Form Triplex Laminator Running at Client Site",
    maxSpeed: "100 – 120 MPM",
    workingWidth: "800 / 1000 mm",
    substrates: ["OPA (25 µm)", "Soft Al Foil (45–60 µm)", "Rigid PVC (60 µm)", "Cold-Form Pharma Foil"],
    applications: [
      "Cold-Form Pharma Blister Packaging (OPA / Alu / PVC)",
      "Tropicalized 100% Moisture & Oxygen Barrier Foils",
      "Deep-Draw Tablet & Capsule Cavities",
    ],
    features: [
      "Dual gravure PU adhesive coating stations with multi-zone high-velocity heated tunnels for two-pass or tandem OPA/Alu/PVC bonding.",
      "Precision PLC tension-synchronized unwinders prevent elongation on 25 µm OPA and neck-down on 45–60 µm soft-temper foil.",
      "Mirror-finish heated laminating drums paired with chilled cooling cylinders guarantee flat curl-free pharma reels.",
      "Integrated automatic digital edge guiding, pneumatic impression rolls, and explosion-proof blower interlocks.",
    ],
    specs: [
      { label: "Target Structure", value: "3-Ply Cold-Form Alu-Alu (25 µm OPA / 45–60 µm Alu / 60 µm PVC)" },
      { label: "Working Width", value: "800 mm / 1000 mm (Custom)" },
      { label: "Coating System", value: "Precision Gravure Rollers with Pneumatic Oscillating Doctor Blade" },
      { label: "Maximum Production Speed", value: "100 MPM to 120 MPM" },
      { label: "Tunnel Heating", value: "Multi-Zone Individual Blower • Electrical / Thermic Fluid" },
      { label: "Drive & Controls", value: "Multi-Drive Siemens AC Vector Control + HMI PLC" },
    ],
    isCustomizableNote:
      "Offered as single-station 2-pass or tandem twin-coating 3-ply continuous Alu-Alu production line.",
  },
  {
    slug: "solventless-lamination-machine",
    modelCode: "GE-SL 350",
    name: "Solventless Lamination Machine",
    shortName: "Solventless Laminator",
    category: "lamination",
    categoryLabel: "Lamination Lines",
    tagline: "Up to 350+ MPM • Zero-Solvent 2K-PU High-Speed Flexible Lamination",
    summary:
      "High-speed, eco-friendly 100%-solids 2K-PU solventless laminating line designed for food-safe, VOC-free, high-output conversion of flexible film and foil laminates with zero drying oven energy.",
    image: "/images/machines/solventless-laminator.jpg",
    maxSpeed: "Up to 350–400 MPM (Custom)",
    workingWidth: "800 – 1300 mm (Custom)",
    substrates: ["PET / VMPET", "BOPP / CPP", "LDPE / LLDPE", "Aluminium Foil"],
    applications: ["Snack, Tea & Biscuit Pouches", "Edible Oil & Liquid Packaging", "High-Volume Detergent & Dry Food"],
    features: [
      "Five-roller precision coating head utilizing jacketed temperature-controlled metering rollers for uniform low-GSM adhesive coat.",
      "100% solids 2-component polyurethane (2K-PU) process eliminates drying tunnels, VOC emissions, and Ethyl Acetate solvent costs.",
      "Siemens / Lenze servo-synchronized web tension system handles delicate gauge polyfilms at high line speeds cleanly.",
      "Available with automatic volumetric meter-mix dispenser integration and motorized web-guide unwinders.",
    ],
    specs: [
      { label: "Process Technology", value: "100% Solids 2-Component Solventless Polyurethane (2K-PU)" },
      { label: "Coating Head", value: "Precision 5-Roller Transfer Sleeve Assembly (Heated Jackets)" },
      { label: "Working Width (Configurable)", value: "1000 mm / 1200 mm / 1300 mm (Tailored to Requirement)" },
      { label: "Target Speed Range", value: "300 MPM to 400 MPM (Substrate Dependent)" },
      { label: "Unwind / Rewind OD", value: "800 mm / 1000 mm Shaftless or Air Shaft" },
      { label: "Drive & Automation", value: "Multi-Drive Siemens / Lenze Servo System + HMI PLC" },
    ],
    isCustomizableNote:
      "Every Solventless Lamination Machine is custom-built to customer web width, speed, and unwinding/turret options.",
  },
  {
    slug: "rotogravure-printing-machine",
    modelCode: "GE-ROTO 250",
    name: "Rotogravure Printing Machine",
    shortName: "Rotogravure Press",
    category: "printing",
    categoryLabel: "Printing Systems",
    tagline: "Up to 250 MPM • Multi-Color Electronic Line-Shaft / ELS Rotogravure Press",
    summary:
      "Multi-color high-speed rotogravure printing press engineered for sharp registration on PET, BOPP, Pearl BOPP, CPP, PVC, and Pharma Blister Aluminium Foil with overhead high-velocity drying chambers.",
    image: "/images/machines/rotogravure-printer.jpg",
    maxSpeed: "200 – 250 MPM (Custom)",
    workingWidth: "800 – 1300 mm (6 to 8+ Colors)",
    substrates: ["PET / BOPP Films", "Pharma Blister Al Foil", "LDPE / CPP", "Coated Packaging Paper"],
    applications: ["Flexible Pouch & Wrapper Printing", "Pharma Blister Foil Reverse Printing", "Shrink & Label Stock"],
    features: [
      "Available in 6-color, 8-color, and custom multi-station configurations with rigid cast-iron / steel side frames.",
      "Overhead high-efficiency reverse-air drying chambers with dual-duct exhaust maintain clean solvent evacuation between stations.",
      "Automatic Web Video Inspection & Auto Color Register Control (ARC) compatibility for micro-accurate registration at 250 MPM.",
      "Heavy-duty oscillating doctor blade assembly, pneumatically actuated impression rollers, and quick-change ink trolleys.",
    ],
    specs: [
      { label: "Station Configurations", value: "4 / 6 / 8 Color (+ Reversible Back Printing Option)" },
      { label: "Print Width Range", value: "800 mm / 1000 mm / 1200 mm / 1300 mm" },
      { label: "Substrates Supported", value: "PET, BOPP, CPP, LDPE, PVC & Pharma Aluminium Blister Foil" },
      { label: "Maximum Printing Speed", value: "200 MPM to 250 MPM (Substrate Dependent)" },
      { label: "Drying System", value: "Overhead Closed-Loop Recirculating Hot-Air Chambers" },
      { label: "Drive Architecture", value: "Electronic Line Shaft (ELS) / Servo-Synchronized HMI PLC" },
    ],
    isCustomizableNote:
      "Custom configurable for Turret Auto-Splicing Unwind/Rewind, Reverse Print Turnbar, and Ink Viscosity Controllers.",
  },
];

export const GALLERY_ITEMS = [
  { id: "g1", src: "/images/machines/cantilever-slitter.jpg", title: "Cantilever Slitter Rewinder (GE-CANT 750) — Showroom Build", category: "Slitting", fit: "cover" as const },
  { id: "g2", src: "/images/machines/alu-alu-laminator-line.jpg", title: "Multi-Station Alu-Alu Lamination Line — Full View", category: "Lamination", fit: "contain" as const },
  { id: "g3", src: "/images/machines/vmch-coater.jpg", title: "VMCH Blister Foil Coater — 5+2 Zone Tunnel Architecture", category: "Coating", fit: "contain" as const },
  { id: "g4", src: "/images/machines/rotogravure-printer.jpg", title: "Multi-Color Rotogravure Printing Line — Overhead Ducting", category: "Printing", fit: "cover" as const },
  { id: "g5", src: "/images/machines/dry-wet-laminator.jpg", title: "Dry & Wet Lamination Machine (GE-DW 150) — 30-Ft Tunnel Line", category: "Lamination", fit: "cover" as const },
  { id: "g6", src: "/images/machines/solventless-laminator.jpg", title: "Solventless 2K-PU Lamination Machine (GE-SL 350)", category: "Lamination", fit: "cover" as const },
  { id: "g7", src: "/images/machines/foil-stock-rewinder.jpg", title: "Foil Stock Rewinder (GE-FSR 600) — Pre-Rolling Mill CB to MS Spool Line", category: "Foil & Heavy", fit: "cover" as const },
  { id: "g8", src: "/images/machines/foil-separator.jpg", title: "Thin-Gauge Foil Separator Machine (GE-SEP 400)", category: "Foil & Heavy", fit: "contain" as const },
  { id: "g9", src: "/images/machines/heavy-gauge-slitter.jpg", title: "Heavy Gauge Slitter Rewinder (GE-HGSR 350)", category: "Foil & Heavy", fit: "cover" as const },
  { id: "g10", src: "/images/machines/centre-slitter.jpg", title: "Centre Slitting Rewinding Machine (GE-CENT 400)", category: "Slitting", fit: "cover" as const },
  { id: "g11", src: "/images/machines/centre-slitter-wide.jpg", title: "Centre Slitting Machine — Wide Frame & Unwinder View", category: "Slitting", fit: "contain" as const },
  { id: "g12", src: "/images/machines/surface-slitter.jpg", title: "Surface Slitting Machine — Heavy Unwind & Blower Assembly", category: "Slitting", fit: "cover" as const },
  { id: "g13", src: "/images/machines/doctoring-slitter.jpg", title: "Mini Slitter Cum Doctoring Station (GE-DOC 500)", category: "Slitting", fit: "cover" as const },
  { id: "g14", src: "/images/machines/alu-alu-laminator.jpg", title: "Alu-Alu Cold-Form Lamination Unwind Stand (GE-ALU 100)", category: "Lamination", fit: "cover" as const },
  { id: "g15", src: "/images/machines/heat-press-laminator.jpg", title: "Heat & Press Foil-LDPE Lamination Unit (GE-HP 100)", category: "Lamination", fit: "contain" as const },
  { id: "g16", src: "/images/gallery/shopfloor-centre-slitter.jpg", title: "Centre Slitting Shop-Floor Assembly — Kalol Works", category: "Factory", fit: "cover" as const },
  { id: "g17", src: "/images/gallery/machine-01.jpg", title: "Rotogravure Press Shop-Floor Assembly — Karoli Works", category: "Factory", fit: "cover" as const },
];

export interface ClientSiteVideo {
  id: string;
  title: string;
  modelCode: string;
  slug: string;
  summary: string;
  src: string;
  poster: string;
  duration: string;
}

export const CLIENT_SITE_VIDEOS: ClientSiteVideo[] = [
  {
    id: "v-alu-alu",
    title: "Alu-Alu Cold-Form Triplex Laminator",
    modelCode: "GE-ALU 100",
    slug: "alu-alu-lamination-machine",
    summary:
      "Cleanroom client-site installation running 3-ply OPA / Soft Aluminium Foil / Rigid PVC cold-form blister laminate cleanly from unwind through heating zones to finished rewind.",
    src: "/videos/alu-alu-triplex-client.mp4",
    poster: "/images/gallery/poster-alu-alu-client.jpg",
    duration: "2:40 • 720p HD",
  },
  {
    id: "v-heat-press",
    title: "Heat & Press Lamination Machine",
    modelCode: "GE-HP 100",
    slug: "heat-press-lamination-machine",
    summary:
      "Full continuous floor walkthrough at a client plant demonstrating pharma-grade aluminium foil + LDPE bonding, reverse shellac gravure wash tunnel, chill roller, and smooth foil-poly rewinding.",
    src: "/videos/heat-press-client.mp4",
    poster: "/images/gallery/poster-heat-press-client.jpg",
    duration: "1:49 • 720p HD",
  },
  {
    id: "v-hsl",
    title: "HSL / VMCH Blister Coating Machine",
    modelCode: "GE-VMCH 100",
    slug: "vmch-coating-machine",
    summary:
      "Installed Heat-Seal Lacquer (VMCH) pharma blister foil coating line operating multi-zone digital drying tunnels inline with reverse shellac print primer wash and jumbo rewinding.",
    src: "/videos/hsl-coating-client.mp4",
    poster: "/images/gallery/poster-hsl-client.jpg",
    duration: "3:11 • 720p HD",
  },
];

export function getMachineBySlug(slug: string): MachineItem | undefined {
  return MACHINES.find((m) => m.slug === slug);
}
