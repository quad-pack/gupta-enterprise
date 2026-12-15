export interface ClientRecord {
  id: string;
  name: string;
  location: string;
  market: "Domestic" | "Export";
  sector: string;
}

export const CLIENTS: ClientRecord[] = [
  // Domestic Customers (India)
  {
    id: "d1",
    name: "Hindalco Industries Limited",
    location: "Nagpur",
    market: "Domestic",
    sector: "Aluminium Rolling & Industrial Foil",
  },
  {
    id: "d2",
    name: "Jindal Aluminium Limited",
    location: "Bangalore",
    market: "Domestic",
    sector: "Aluminium Extrusion & Foil Mill",
  },
  {
    id: "d3",
    name: "P.G. Holographic",
    location: "Indore",
    market: "Domestic",
    sector: "Holographic Films & Security Packaging",
  },
  {
    id: "d4",
    name: "Amar Aluminium",
    location: "Rajkot",
    market: "Domestic",
    sector: "Aluminium Foil Converting",
  },
  {
    id: "d5",
    name: "D.B. International",
    location: "Ahmedabad",
    market: "Domestic",
    sector: "Flexible & Pharma Packaging",
  },
  {
    id: "d6",
    name: "K B S Alu Foil",
    location: "Baroda (Vadodara)",
    market: "Domestic",
    sector: "Aluminium Blister & Packaging Foil",
  },
  {
    id: "d7",
    name: "Rivan Aluminium",
    location: "Wada, Pali",
    market: "Domestic",
    sector: "Aluminium Foil & Converting",
  },
  {
    id: "d8",
    name: "Daga Poly Laminator",
    location: "Jodhpur, Rajasthan",
    market: "Domestic",
    sector: "Multi-Layer Flexible Laminates",
  },
  {
    id: "d9",
    name: "Poly Pals Pvt. Ltd.",
    location: "Haridwar",
    market: "Domestic",
    sector: "Pharma & Industrial Polymer Packaging",
  },
  {
    id: "d10",
    name: "M.V. Foils",
    location: "Roorkee",
    market: "Domestic",
    sector: "Pharma Strip & Blister Foil",
  },
  {
    id: "d11",
    name: "MVH Printers",
    location: "Surendranagar, Gujarat",
    market: "Domestic",
    sector: "Printed Flexible Packaging",
  },
  {
    id: "d12",
    name: "AAA Corp",
    location: "Karnal, Haryana",
    market: "Domestic",
    sector: "Converted Packaging Materials",
  },
  {
    id: "d13",
    name: "Radiance Polymer",
    location: "Kale Aamb, Baddi",
    market: "Domestic",
    sector: "Pharma Packaging Hub",
  },
  {
    id: "d14",
    name: "Flexifoil Packaging Pvt. Ltd.",
    location: "Bangalore",
    market: "Domestic",
    sector: "Pharma Blister & Flexible Foil",
  },
  {
    id: "d15",
    name: "Toriox Pharma Pack Pvt. Ltd.",
    location: "Chandigarh",
    market: "Domestic",
    sector: "Pharmaceutical Primary Packaging",
  },
  {
    id: "d16",
    name: "Toriox PRJ Packaging Pvt. Ltd.",
    location: "Bangalore",
    market: "Domestic",
    sector: "Pharmaceutical Packaging Solutions",
  },
  {
    id: "d17",
    name: "Global Rotographics",
    location: "Delhi",
    market: "Domestic",
    sector: "Rotogravure Cylinders & Converting",
  },

  // Export Customers
  {
    id: "e1",
    name: "Fine Pack Industries Limited",
    location: "Ghana, West Africa",
    market: "Export",
    sector: "International Flexible Packaging",
  },
  {
    id: "e2",
    name: "Bio Pharma Pvt. Ltd.",
    location: "Nigeria",
    market: "Export",
    sector: "International Pharma Blister Packaging",
  },
];
