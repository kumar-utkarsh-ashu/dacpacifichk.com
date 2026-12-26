import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { DesignProvider } from "@/context/DesignContext";
import DesignSwitcher from "@/components/ui/DesignSwitcher";

export const metadata: Metadata = {
  title: {
    default: "DAC Pacific Ltd | International Freight Forwarding & Logistics Hong Kong",
    template: "%s | DAC Pacific Ltd",
  },
  description:
    "DAC Pacific Ltd (dacpacifichk.com) is an international freight forwarder and multimodal logistics provider in Kowloon Bay, Hong Kong. Air freight via HKG, ocean freight (FCL/LCL) via Hong Kong, Shenzhen & Guangdong ports, customs brokerage, and bonded warehousing.",
  keywords: [
    "DAC Pacific Ltd",
    "DAC Pacific Limited",
    "DAC Pacific Hong Kong",
    "dacpacifichk.com",
    "Hong Kong Logistics",
    "Hong Kong Freight Forwarder",
    "China Freight Forwarder",
    "Air Cargo Hong Kong HKG",
    "Ocean Freight Shenzhen Guangdong",
    "Customs Brokerage Hong Kong",
  ],
  metadataBase: new URL("https://dacpacifichk.com"),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "DAC Pacific Ltd | International Freight Forwarding & Logistics Hong Kong",
    description:
      "Official logistics website of DAC Pacific Ltd (dacpacifichk.com): air freight, ocean shipping, customs clearance, and bonded warehousing across Hong Kong & China.",
    url: "https://dacpacifichk.com",
    siteName: "DAC Pacific Ltd",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DAC Pacific Ltd | International Freight Forwarding & Logistics Hong Kong",
    description:
      "Air freight via HKG, ocean container freight (FCL/LCL), customs brokerage, and bonded warehousing in Hong Kong & China.",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "LogisticsService",
  name: "DAC Pacific Ltd",
  alternateName: ["DAC Pacific Limited", "DAC Pacific Ltd Hong Kong"],
  url: "https://dacpacifichk.com",
  email: "info@dacpacific.com",
  telephone: "+852 27987213",
  faxNumber: "+852 27987151",
  address: {
    "@type": "PostalAddress",
    streetAddress: "308-309 ,3/F, Wing Fat Industrial Building, 12 Wang Tai Road",
    addressLocality: "Kowloon Bay",
    addressRegion: "Kowloon",
    addressCountry: "HK",
  },
  areaServed: ["Hong Kong", "China", "Asia-Pacific", "Europe", "North America"],
  openingHours: "Mo-Sa 09:00-18:00",
  knowsAbout: [
    "International Freight Forwarding",
    "Air Freight Forwarding",
    "Ocean Freight FCL LCL",
    "Customs Brokerage & Clearance",
    "Bonded Warehousing & Inland Transport",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-surface-light text-navy antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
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
