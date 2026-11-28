import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thanga Weaves — Luxury Heritage Silk & Sarees | AlphaX Showcase",
  description:
    "Indian heritage silk saree storefront with multi-facet filters, zari craftsmanship, and virtual draping appointments.",
};

export default function SilksLayout({ children }: { children: React.ReactNode }) {
  return children;
}
