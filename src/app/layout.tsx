import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { DesignProvider } from "@/context/DesignContext";
import DesignSwitcher from "@/components/ui/DesignSwitcher";

export const metadata: Metadata = {
  title: "DAC Pacific Limited | Hong Kong & China International Freight Forwarding",
  description: "Modern freight forwarding and supply chain solutions in Hong Kong & China. Air freight via HKG, ocean container logistics (FCL/LCL) across Hong Kong, Shenzhen & Guangdong ports, licensed customs brokerage, and bonded warehousing.",
  keywords: [
    "DAC Pacific Limited",
    "Hong Kong Logistics",
    "China Freight Forwarder",
    "Air Cargo Hong Kong HKG",
    "Ocean Freight Shenzhen Guangdong",
    "Customs Brokerage Hong Kong",
    "dacpacifichk.com",
  ],
  metadataBase: new URL("https://dacpacifichk.com"),
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "DAC Pacific Limited | Hong Kong & China Logistics",
    description: "International freight logistics, air cargo, ocean shipping, customs clearance, and bonded warehousing across Hong Kong & China.",
    url: "https://dacpacifichk.com",
    siteName: "DAC Pacific Limited",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-surface-light text-navy antialiased">
        <DesignProvider>
          <Header />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
          <DesignSwitcher />
        </DesignProvider>
      </body>
    </html>
  );
}
