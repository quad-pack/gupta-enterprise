import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title:
    "Gupta Enterprise | Slitter Rewinders, VMCH Coating, Lamination & Printing Machinery",
  description:
    "Manufacturer of high-speed Cantilever Slitters (up to 750 MPM), Foil Stock Rewinders, Foil Separators, Heavy Gauge Slitters, VMCH Blister Coaters, Alu-Alu, Heat & Press, Dry & Wet, Solventless Lamination Machines & Rotogravure Presses in Kalol, Gandhinagar, Gujarat.",
  keywords: [
    "Gupta Enterprise",
    "Cantilever Slitting Machine",
    "Centre Slitting Machine",
    "Surface Slitting Machine",
    "Foil Stock Rewinder",
    "Foil Separator Machine",
    "Heavy Gauge Slitter Rewinder",
    "VMCH Coating Machine",
    "Alu-Alu Lamination Machine",
    "Dry and Wet Lamination Machine",
    "Solventless Lamination Machine",
    "Heat and Press Lamination Machine",
    "Rotogravure Printing Machine",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
