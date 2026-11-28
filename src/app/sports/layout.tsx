import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Apex Athletics — Performance Sports & Fitness | AlphaX Showcase",
  description:
    "Energetic sports & fitness retail storefront with sport, skill-level, and gender filters, interactive size guides, and gear recommendations.",
};

export default function SportsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
