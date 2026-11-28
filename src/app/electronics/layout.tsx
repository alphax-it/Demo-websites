import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Volt Studio — Precision Electronics & Audio | AlphaX Showcase",
  description:
    "Modern electronics storefront featuring multi-attribute tech filters, side-by-side 3-device comparison, and detailed specifications.",
};

export default function ElectronicsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
