import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Gift Story — Personalized Gifts & Hampers | AlphaX Showcase",
  description:
    "Personalized gifting storefront with live text and photo previews and an interactive Build Your Own Gift Box builder.",
};

export default function GiftsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
