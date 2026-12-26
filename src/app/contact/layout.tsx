import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us & Request a Freight Quote",
  description:
    "Contact DAC Pacific Ltd in Kowloon Bay, Hong Kong for air freight, ocean freight (FCL/LCL), customs brokerage, and bonded warehousing quotes.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
