import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aurelia Jewels — Fine Gold, Solitaires & Bridal | AlphaX Showcase",
  description:
    "Luxury fine jewellery storefront with purity and metal filters, illustrative price breakdown, and showroom appointment booking.",
};

export default function JewelleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
