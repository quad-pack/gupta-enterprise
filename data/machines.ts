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
  secondaryPhone: "+91 75675 90108",
  phones: ["+91 89809 32268", "+91 75675 90108"],
  whatsappDigits: "918980932268",
  email: "anil.gupta@gupta-enterprise.com",
  emails: [
    "anil.gupta@gupta-enterprise.com",
    "anupam.gupta@gupta-enterprise.com",
    "kashinath.gupta101@gmail.com",
  ],
  address:
    "Building No./Flat No.: PI 9/3 SH.NO.3, Kalpataru Estate, Karoli Road, Taluka - Kalol, District: Gandhinagar, Gujarat – 382721",
  shortLocation: "Kalpataru Estate, Karoli Road, Kalol, Gandhinagar, Gujarat",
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
    secondaryImage: "/images/gallery/shopfloor-cantilever-gcl400.jpg",
    videoSrc: "/videos/cantilever-slitter-client.mp4",
    videoPoster: "/images/gallery/poster-cantilever-slitter-client.jpg",
    videoTitle: "Cantilever Slitting Machine (GE-CANT 750) Running at Client Site",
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
    imageFit: "contain",
    secondaryImage: "/images/gallery/shopfloor-centre-slitter.jpg",
    videoSrc: "/videos/centre-slitter-client.mp4",
    videoPoster: "/images/gallery/poster-centre-slitter-client.jpg",
    videoTitle: "Centre Slitting Rewinding Machine (GE-CENT 400) Running at Client Site",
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
      { label: "Rewinder Diameter", value: "Maximum 600 mm" },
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
      { label: "Rewinder Diameter", value: "Maximum 600 mm" },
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
    videoSrc: "/videos/doctoring-slitter-client.mp4",
    videoPoster: "/images/gallery/poster-doctoring-slitter-client.jpg",
    videoTitle: "Clean-Room Foil Slitting & Inspection Rewinder Running at Client Site",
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
    tagline: "1600 mm Mill Line • 100–800 µm Foil Stock • 2000 mm OD • 14,000 kg Coil Duty",
    summary:
      "Heavy-duty pre-rolling-mill Foil Stock Rewinder cum Centre Cutting & Side Trim line engineered for 1600 mm working widths, 100–800 µm aluminium foil stock (plus custom 6.35–40 µm double-rolled configs), 2000 mm input/output roll OD, and up to 14,000 kg jumbo coils from Cardboard (CB) to Mild Steel (MS) spools.",
    image: "/images/machines/foil-stock-rewinder.jpg",
    secondaryImage: "/images/gallery/shopfloor-foil-stock-gearbox.jpg",
    videoSrc: "/videos/foil-stock-rewinder-client.mp4",
    videoPoster: "/images/gallery/poster-foil-stock-rewinder-client.jpg",
    videoTitle: "Foil Stock Rewinder cum Centre Cutting & Side Trim Running Live at Client Mill",
    maxSpeed: "Up to 300 – 450 MPM (Custom)",
    workingWidth: "Up to 1600 mm (Mill Width)",
    substrates: [
      "Foil Stock 100–800 µm",
      "Double-Rolled Foil 6.35–15 / 20–40 µm",
      "CB Spool Input Coil (14,000 kg)",
      "MS Spool Output Mill Coil (2000 mm OD)",
    ],
    applications: [
      "Upstream Preparation Before Foil Rolling Mill",
      "CB Spool to Mild Steel (MS) Spool Transfer",
      "Centre Cutting, Side Trim & Primary Inspection",
    ],
    features: [
      "Engineered specifically as a Foil Stock Rewinder cum Centre Cutting & Side Trim line converting Cardboard (CB) spool coils cleanly onto heavy Mild Steel (MS) rolling-mill spools.",
      "Processes thick 100 µm to 800 µm aluminium foil stock (and adaptable builds for 6.35–15 µm / 20–40 µm double-rolled foil) under high-torque closed-loop web tension.",
      "Handles full 1600 mm working width jumbo coils up to 2000 mm input/output outer diameter and 14,000 kg coil weight.",
      "Dedicated Primary Inspection table with high-CRI overhead LED lighting plus inline center cutting and rotary side-trim evacuation.",
      "Heavy-duty linear-rail hydraulic shaftless unwind & helical gearbox drive headstocks accommodate heavy 14-ton mill coils cleanly.",
    ],
    specs: [
      { label: "Machine Scope", value: "Foil Stock Rewinder cum Centre Cutting & Side Trim Rewinder" },
      { label: "Working Width", value: "1600 mm (Custom Mill Widths Available)" },
      { label: "Foil Thickness", value: "100 µm – 800 µm Foil Stock (Also 6.35–15 µm / 20–40 µm Double-Rolled Foil)" },
      { label: "Input / Output Roll Dia", value: "Input Roll Dia: 2000 mm Max • Output Roll Dia: 2000 mm Max" },
      { label: "Input Coil Weight", value: "Up to 14,000 kg (14 Tons Heavy Mill Duty)" },
      { label: "Spool Changeover", value: "Cardboard (CB) Spool Unwind → Mild Steel (MS) Rolling-Mill Spool Rewind" },
      { label: "Drive & Tension", value: "Heavy Helical Gearbox + Siemens / Lenze Vector Drives + Hydraulic Shaftless Chucks" },
    ],
    isCustomizableNote:
      "Custom engineered to exact rolling-mill MS spool OD/length, 14,000 kg heavy coil handling, inline center slitting, and edge side trimming.",
  },
  {
    slug: "separator-machine",
    modelCode: "GE-SEP 400",
    name: "Foil Separator Machine",
    shortName: "Foil Separator",
    category: "foil-converting",
    categoryLabel: "Foil & Heavy Rewinding",
    tagline: "Up to 350–400 MPM • Double-Rolled Aluminium Foil Separator (6.35–15 / 20–40 µm)",
    summary:
      "Vertical heavy-frame foil separator and twin-shaft rewinder engineered specifically to separate double-rolled aluminium foil (6.35–15 µm and 20–40 µm) under ultra-low closed-loop PLC tension control with inline inspection bench and trim blower.",
    image: "/images/machines/foil-separator.jpg",
    imageFit: "contain",
    videoSrc: "/videos/foil-separator-client.mp4",
    videoPoster: "/images/gallery/poster-foil-separator-client.jpg",
    videoTitle: "Aluminium Foil Separator Machine (GE-SEP 400) Running at Client Site",
    maxSpeed: "300 – 400 MPM",
    workingWidth: "1000 – 1300 mm (Custom)",
    substrates: ["Double-Rolled Foil 6.35–15 µm", "Double-Rolled Foil 20–40 µm", "Ultra-Thin Converter Foil", "Soft-Temper Thin Foil"],
    applications: ["Rolling Mill Double-Foil Separation", "Pin-Hole Free Thin Foil Rewinding", "Dual-Spool Converter Preparation"],
    features: [
      "Rigid vertical column steel frame eliminates vibration across delicate micro-gauge aluminium foil webs.",
      "Dual independent tension-controlled rewind stations allow simultaneous crease-free separation of matte/bright foil plies.",
      "Touchscreen HMI PLC synchronizes pneumatic nip/dancer cylinders and speed-matched idle rollers.",
      "Dynamically balanced aluminum & rubberized guide rollers prevent foil wrinkling and web breaks.",
    ],
    specs: [
      { label: "Primary Function", value: "Thin Double-Rolled Aluminium Foil Separation / Rewinding" },
      { label: "Foil Thickness", value: "6.35 µm to 15 µm & 20 µm to 40 µm Double-Rolled Aluminium Foil" },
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
    tagline: "150–250 MPM • 2000 mm Unwind OD • High-Torque Thick Foil, Rigid PVC & Sheet Slitter",
    summary:
      "Extra-heavy-duty shear slitting and surface/center rewinding line engineered for thick-gauge aluminium strip/foil (up to 350+ µm), rigid pharma PVC/PVDC, APET sheet, and heavy boards with up to 2000 mm unwind coils.",
    image: "/images/machines/heavy-gauge-slitter.jpg",
    videoSrc: "/videos/heavy-gauge-bst-client.mp4",
    videoPoster: "/images/gallery/poster-heavy-gauge-bst-client.jpg",
    videoTitle: "Heavy-Duty Foil & BST Web-Guided Line Running at Client Site",
    maxSpeed: "150 – 250 MPM",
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
      { label: "Maximum Production Speed", value: "150 MPM to 250 MPM" },
      { label: "Unwind / Rewind OD", value: "Unwinder: 2000 mm OD Max • Rewinder: 1000 mm OD Max" },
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
      "Specialized pharmaceutical aluminium blister foil coater engineered to apply precision VMCH Heat-Seal Lacquer (6 heating + 2 cooling zones) alongside reverse shellac print primer in one continuous pass.",
    image: "/images/machines/vmch-coater.jpg",
    imageFit: "contain",
    videoSrc: "/videos/hsl-coating-client.mp4",
    videoPoster: "/images/gallery/poster-hsl-client.jpg",
    videoTitle: "HSL / VMCH Blister Coating Machine Running at Client Site",
    maxSpeed: "100 MPM",
    workingWidth: "1000 mm",
    substrates: ["Blister Aluminium Foil 20–40 µm"],
    applications: [
      "Pharma Push-Through Blister Foil (20–40 µm)",
      "VMCH Heat-Seal Lacquering",
      "Reverse Print Primer / Shellac Wash",
    ],
    features: [
      "Dual inline stations: Three-Roll coating system for VMCH Heat-Seal Lacquer paired with Gravure Shellac print primer on the reverse surface.",
      "6 independent heating zones + 2 cooling zones inside an insulated high-velocity VMCH tunnel, each with dedicated individual air blowers.",
      "Teflon-coated top dryer rollers prevent heat-seal lacquer pick-off or shifting from freshly coated foil.",
      "Uniform hot-air nozzles positioned opposite idle support rollers prevent flutter on delicate 20–40 µm foil webs.",
      "Pneumatic actuation across pressure rollers, doctor blades, drying tunnel hoods, and nip assemblies.",
    ],
    specs: [
      { label: "Target Substrate", value: "Hard-Temper Pharma Blister Aluminium Foil (20–40 µm)" },
      { label: "Working Width", value: "1000 mm" },
      { label: "Unwinder & Rewinder OD", value: "1000 mm / 1000 mm" },
      { label: "Coating Method", value: "VMCH: 3-Roll Method • Shellac: Gravure Method" },
      { label: "VMCH Drying Tunnel", value: "6 Heating Zones + 2 Cooling Zones (Individual Air Blowers)" },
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
    tagline: "150 MPM (Dry) / 250 MPM (Wet) • Multi-Web Dry-Bond & Water-Based Wet Lamination",
    summary:
      "Versatile gravure-coating dry-bond laminator for Polyester, BOPP, Aluminium Foil, and LDPE/HDPE (up to 150 MPM Dry) with high-speed Wet Lamination attachment for water-based paper-to-foil structures (up to 250 MPM Wet).",
    image: "/images/machines/dry-wet-laminator.jpg",
    maxSpeed: "150 MPM (Dry) / 250 MPM (Wet)",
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
      { label: "Maximum Production Speed", value: "Dry Lamination: 150 MPM Max • Wet Lamination: Up to 250 MPM" },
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
    tagline: "100 MPM • Pharma Foil (20–50 µm) + LDPE (20–100 µm) Strip & Shellac Line",
    summary:
      "Solventless thermal-nip laminator pairing pharma-grade aluminium foil directly with poly film (20–100 µm) over a heated drum, complete with chilled cooling roller and reverse shellac gravure wash unit.",
    image: "/images/machines/heat-press-laminator.jpg",
    imageFit: "contain",
    videoSrc: "/videos/heat-press-client.mp4",
    videoPoster: "/images/gallery/poster-heat-press-client.jpg",
    videoTitle: "Heat & Press Lamination Machine Running at Client Site",
    maxSpeed: "100 MPM",
    workingWidth: "1000 mm",
    substrates: ["Pharma Al Foil 20–50 µm", "LDPE Film 20–100 µm"],
    applications: ["Pharmaceutical Strip Packaging Foil", "Poly-Foil Moisture-Barrier Laminates"],
    features: [
      "Bonds 20–50 µm pharma-grade aluminium foil with 20–100 µm LDPE film via precision hot-drum + pneumatic rubber nip pressure.",
      "Inline rotogravure shellac wash station with high-velocity top tunnel dryer for reverse foil protection.",
      "Dedicated chill roll cools laminated foil-poly composite cleanly prior to high-speed rewinding.",
      "Adjustable tension/spreader rollers compensate for gauge profile variations across incoming jumbo foil reels.",
    ],
    specs: [
      { label: "Primary Unwinder Material", value: "20 to 50 µm Pharma-Grade Aluminium Foil (1000 mm OD)" },
      { label: "Secondary Unwinder Material", value: "20 to 100 µm LDPE Film (500 mm OD)" },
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
      "Precision 3-roller coating system (bath, application & nip roll) with multi-zone high-velocity heated tunnels for OPA / Alu / PVC bonding.",
      "Precision PLC tension-synchronized unwinders prevent elongation on 25 µm OPA and neck-down on 45–60 µm soft-temper foil.",
      "Mirror-finish heated laminating drums paired with chilled cooling cylinders guarantee flat curl-free pharma reels.",
      "Integrated automatic digital edge guiding, pneumatic impression rolls, and explosion-proof blower interlocks.",
    ],
    specs: [
      { label: "Target Structure", value: "3-Ply Cold-Form Alu-Alu (25 µm OPA / 45–60 µm Aluminium Foil / 60 µm PVC)" },
      { label: "Working Width", value: "800 mm / 1000 mm (Custom)" },
      { label: "Coating System", value: "3-Roller Coating System (Bath, Application & Nip Roll)" },
      { label: "Maximum Production Speed", value: "100 MPM to 120 MPM" },
      { label: "Tunnel Heating", value: "Multi-Zone Individual Blower • Electrical / Thermic Fluid" },
      { label: "Drive & Controls", value: "AC Digital Drive – Siemens / Lenze + HMI PLC" },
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
      "Four-roller transfer sleeve precision coating head utilizing jacketed temperature-controlled metering rollers for uniform low-GSM adhesive coat.",
      "100% solids 2-component polyurethane (2K-PU) process eliminates drying tunnels, VOC emissions, and Ethyl Acetate solvent costs.",
      "Siemens / Lenze servo-synchronized web tension system handles delicate gauge polyfilms at high line speeds cleanly.",
      "Available with automatic volumetric meter-mix dispenser integration and motorized web-guide unwinders.",
    ],
    specs: [
      { label: "Process Technology", value: "100% Solids 2-Component Solventless Polyurethane (2K-PU)" },
      { label: "Coating Head", value: "Precision 4-Roller Transfer Sleeve Assembly (Heated Jackets)" },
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
    secondaryImage: "/images/gallery/shopfloor-rotogravure-8c.jpg",
    videoSrc: "/videos/roto-printing-client.mp4",
    videoPoster: "/images/gallery/poster-roto-printing-client.jpg",
    videoTitle: "Rotogravure Printing Machine Running Live at Client Site",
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
  { id: "g3", src: "/images/machines/vmch-coater.jpg", title: "VMCH Blister Foil Coater — 6+2 Zone Tunnel Architecture", category: "Coating", fit: "contain" as const },
  { id: "g4", src: "/images/machines/rotogravure-printer.jpg", title: "Multi-Color Rotogravure Printing Line — Overhead Ducting", category: "Printing", fit: "cover" as const },
  { id: "g5", src: "/images/machines/dry-wet-laminator.jpg", title: "Dry & Wet Lamination Machine (GE-DW 150) — 30-Ft Tunnel Line", category: "Lamination", fit: "cover" as const },
  { id: "g6", src: "/images/machines/solventless-laminator.jpg", title: "Solventless 2K-PU Lamination Machine (GE-SL 350)", category: "Lamination", fit: "cover" as const },
  { id: "g7", src: "/images/machines/foil-stock-rewinder.jpg", title: "Foil Stock Rewinder (GE-FSR 600) — Pre-Rolling Mill CB to MS Spool Line", category: "Foil & Heavy", fit: "cover" as const },
  { id: "g8", src: "/images/machines/foil-separator.jpg", title: "Double-Rolled Foil Separator Machine (GE-SEP 400)", category: "Foil & Heavy", fit: "contain" as const },
  { id: "g9", src: "/images/machines/heavy-gauge-slitter.jpg", title: "Heavy Gauge Slitter Rewinder (GE-HGSR 350)", category: "Foil & Heavy", fit: "cover" as const },
  { id: "g10", src: "/images/machines/centre-slitter.jpg", title: "Centre Slitting Rewinding Machine (GE-CENT 400)", category: "Slitting", fit: "contain" as const },
  { id: "g11", src: "/images/gallery/shopfloor-cantilever-gcl400.jpg", title: "Cantilever Slitter GCL 400 — Authentic Shop-Floor Build", category: "Slitting", fit: "cover" as const },
  { id: "g12", src: "/images/machines/surface-slitter.jpg", title: "Surface Slitting Machine — Heavy Unwind & Blower Assembly", category: "Slitting", fit: "cover" as const },
  { id: "g13", src: "/images/machines/doctoring-slitter.jpg", title: "Mini Slitter Cum Doctoring Station (GE-DOC 500)", category: "Slitting", fit: "cover" as const },
  { id: "g14", src: "/images/machines/alu-alu-laminator.jpg", title: "Alu-Alu Cold-Form Lamination Unwind Stand (GE-ALU 100)", category: "Lamination", fit: "cover" as const },
  { id: "g15", src: "/images/machines/heat-press-laminator.jpg", title: "Heat & Press Foil-LDPE Lamination Unit (GE-HP 100)", category: "Lamination", fit: "contain" as const },
  { id: "g16", src: "/images/gallery/shopfloor-centre-slitter.jpg", title: "Centre Slitting Shop-Floor Assembly — Kalol Works", category: "Factory", fit: "cover" as const },
  { id: "g17", src: "/images/gallery/machine-01.jpg", title: "Rotogravure Press Shop-Floor Assembly — Karoli Works", category: "Factory", fit: "cover" as const },
  { id: "g18", src: "/images/gallery/shopfloor-foil-stock-gearbox.jpg", title: "14-Ton Linear-Rail Mill Unwinder & Helical Gearbox Dispatch", category: "Foil & Heavy", fit: "contain" as const },
  { id: "g19", src: "/images/gallery/shopfloor-foil-stock-drive-motors.jpg", title: "Foil Stock Rewinder — Linear-Rail Helical Drive Headstock", category: "Foil & Heavy", fit: "contain" as const },
  { id: "g20", src: "/images/gallery/shopfloor-foil-stock-frame-front.jpg", title: "Multi-Motor High-Torque Drive Section — Foil Mill Rewinder", category: "Factory", fit: "contain" as const },
  { id: "g21", src: "/images/gallery/shopfloor-foil-stock-unwind-outdoor.jpg", title: "Foil Stock Rewinder Heavy Side-Frame & Spreader Assembly", category: "Factory", fit: "contain" as const },
  { id: "g22", src: "/images/gallery/shopfloor-rotogravure-8c.jpg", title: "8-Color Clean-Room Rotogravure Printing Line — Client Plant", category: "Printing", fit: "cover" as const },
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
      "Installed Heat-Seal Lacquer (VMCH) pharma blister foil coating line operating 6+2 zone digital drying tunnels inline with reverse shellac print primer wash and jumbo rewinding.",
    src: "/videos/hsl-coating-client.mp4",
    poster: "/images/gallery/poster-hsl-client.jpg",
    duration: "3:12 • 720p HD",
  },
  {
    id: "v-roto",
    title: "Multi-Color Rotogravure Printing Line",
    modelCode: "GE-ROTO 250",
    slug: "rotogravure-printing-machine",
    summary:
      "3-drive PLC & HMI controlled multi-station rotogravure press printing extensible films and aluminium blister foil with crisp automatic registration.",
    src: "/videos/roto-printing-client.mp4",
    poster: "/images/gallery/poster-roto-printing-client.jpg",
    duration: "1:06 • 720p HD",
  },
  {
    id: "v-foil-stock",
    title: "Foil Stock Rewinder & Centre Cutting",
    modelCode: "GE-FSR 600",
    slug: "foil-stock-rewinder",
    summary:
      "Heavy mill-duty foil decoiler and dual-recoiler running wide jumbo coils with live diameter tracking, torque control, and rotary centre cutting.",
    src: "/videos/foil-stock-rewinder-client.mp4",
    poster: "/images/gallery/poster-foil-stock-rewinder-client.jpg",
    duration: "1:22 • 720p HD",
  },
  {
    id: "v-foil-sep",
    title: "Aluminium Foil Separator Line",
    modelCode: "GE-SEP 400",
    slug: "separator-machine",
    summary:
      "Precision double-rolled aluminium foil separator running clean-room separation with overhead inspection bench, dancer rollers, and vacuum edge-trim suction blower.",
    src: "/videos/foil-separator-client.mp4",
    poster: "/images/gallery/poster-foil-separator-client.jpg",
    duration: "1:28 • 720p HD",
  },
  {
    id: "v-cantilever",
    title: "Cantilever Slitter Rewinder Platform",
    modelCode: "GE-CANT 750",
    slug: "cantilever-slitting-machine",
    summary:
      "High-speed cantilevered turret slitter running metallized film and laminate rolls with closed-loop PLC HMI tension control at up to 400+ MPM.",
    src: "/videos/cantilever-slitter-client.mp4",
    poster: "/images/gallery/poster-cantilever-slitter-client.jpg",
    duration: "1:29 • 720p HD",
  },
  {
    id: "v-centre-slitter",
    title: "Duplex Centre Slitting Machine",
    modelCode: "GE-CENT 400",
    slug: "centre-slitting-machine",
    summary:
      "Multi-lane differential center winding slitter processing printed laminates and films cleanly across twin duplex shafts (max 600 mm rewind OD).",
    src: "/videos/centre-slitter-client.mp4",
    poster: "/images/gallery/poster-centre-slitter-client.jpg",
    duration: "1:16 • 720p HD",
  },
  {
    id: "v-doctoring",
    title: "Clean-Room Foil Slitting & Inspection",
    modelCode: "GE-DOC 500",
    slug: "mini-slitter-cum-doctoring-machine",
    summary:
      "Precision clean-room inspection and foil slitting rewinder running pharma blister foil and metallized webs with Make-in-India HMI tension control.",
    src: "/videos/doctoring-slitter-client.mp4",
    poster: "/images/gallery/poster-doctoring-slitter-client.jpg",
    duration: "1:12 • 720p HD",
  },
  {
    id: "v-heavy-gauge",
    title: "Heavy-Duty Foil & BST Web-Guided Line",
    modelCode: "GE-HGSR 350",
    slug: "heavy-gauge-slitter-rewinder",
    summary:
      "Heavy shaftless foil unwinder with automatic BST edge-position web guiding, high-capacity edge-trim suction fan, and twin rewind shafts.",
    src: "/videos/heavy-gauge-bst-client.mp4",
    poster: "/images/gallery/poster-heavy-gauge-bst-client.jpg",
    duration: "1:22 • 720p HD",
  },
];

export function getMachineBySlug(slug: string): MachineItem | undefined {
  return MACHINES.find((m) => m.slug === slug);
}
