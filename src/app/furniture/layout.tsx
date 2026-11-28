import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Oak & Origin — Architectural Furniture & Home Decor | AlphaX Showcase",
  description:
    "Contemporary interior design & luxury furniture storefront featuring room browsing, dimension guides, and custom furniture quotations.",
};

export default function FurnitureLayout({ children }: { children: React.ReactNode }) {
  return children;
}
