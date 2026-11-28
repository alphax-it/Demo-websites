import type { Metadata } from "next";
import {
  Playfair_Display,
  DM_Sans,
  Cormorant_Garamond,
  Manrope,
  Fraunces,
  Plus_Jakarta_Sans,
  Inter,
  Bodoni_Moda,
  Jost,
  Space_Grotesk,
  Barlow_Condensed,
} from "next/font/google";
import "./globals.css";
import { ToastContainer } from "@/components/shared/ToastContainer";
import { StoreDrawer } from "@/components/shared/StoreDrawer";
import { ClientEnquiryModal } from "@/components/shared/ClientEnquiryModal";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AlphaX Showcase — Premium Multi-Store E-commerce Demo",
  description:
    "Explore seven bespoke, production-grade e-commerce storefronts crafted by AlphaX IT Solutions across bakery, silk, gifting, furniture, jewellery, electronics, and sports.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${cormorant.variable} ${manrope.variable} ${fraunces.variable} ${plusJakarta.variable} ${inter.variable} ${bodoni.variable} ${jost.variable} ${spaceGrotesk.variable} ${barlowCondensed.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-neutral-900 font-[var(--font-inter)] overflow-x-hidden">
        {children}
        <StoreDrawer />
        <ClientEnquiryModal />
        <ToastContainer />
      </body>
    </html>
  );
}
