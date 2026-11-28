import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Velvet Oven — Artisanal Cake & Bakery | AlphaX Showcase",
  description:
    "Luxury boutique bakery demo featuring signature cakes, eggless options, and an interactive 8-step Custom Cake Builder.",
};

export default function CakesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
