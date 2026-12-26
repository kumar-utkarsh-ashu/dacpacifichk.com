import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Track & Trace Carrier Portal",
  description:
    "Track ocean container shipments, air cargo AWBs, and express couriers directly through DAC Pacific Ltd's global carrier directory.",
  alternates: {
    canonical: "/tracking",
  },
};

export default function TrackingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
