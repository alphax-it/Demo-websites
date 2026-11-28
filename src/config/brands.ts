import type { StoreId } from "@/types/store";

export interface BrandConfig {
  id: StoreId;
  name: string;
  category: string;
  href: string;
  tagline: string;
  description: string;
  heroImage: string;
  palette: string[];
  typography: string;
  theme: {
    bg: string;
    surface: string;
    text: string;
    muted: string;
    accent: string;
    accentText: string;
    border: string;
    headingFont: string;
    bodyFont: string;
    shippingNote: string;
  };
}

export const ALPHAX_CONTACT = {
  company: "AlphaX IT Solutions",
  website: "https://alphaxitsolutions.vercel.app/",
  email: "alphax.itsolution@gmail.com",
  whatsappNumber: process.env.NEXT_PUBLIC_ALPHAX_WHATSAPP || "",
};

export const STORE_BRANDS: Record<StoreId, BrandConfig> = {
  cakes: {
    id: "cakes",
    name: "The Velvet Oven",
    category: "Cake & Bakery",
    href: "/cakes",
    tagline: "Artisanal Patisserie & Bespoke Cakes",
    description:
      "Warm sensory patisserie with an 8-step Custom Cake Builder, flavour & weight selectors, eggless toggles, and chilled delivery scheduling.",
    heroImage: "/images/cakes/hero-cake.jpg",
    palette: ["#FFF8F0", "#482C24", "#D9A5A5", "#EDE0D4"],
    typography: "Playfair Display • DM Sans",
    theme: {
      bg: "bg-[#FFF8F0]",
      surface: "bg-[#EDE0D4]/65",
      text: "text-[#482C24]",
      muted: "text-[#482C24]/70",
      accent: "bg-[#482C24] hover:bg-[#3A221B]",
      accentText: "text-[#FFF8F0]",
      border: "border-[#D9A5A5]/40",
      headingFont: "font-[var(--font-playfair)]",
      bodyFont: "font-[var(--font-dm-sans)]",
      shippingNote: "Chilled artisanal delivery within 4 hours across the city.",
    },
  },
  silks: {
    id: "silks",
    name: "Thanga Weaves",
    category: "Silk & Sarees",
    href: "/silks",
    tagline: "Heirlooms Woven in Pure Zari",
    description:
      "Editorial Indian heritage fashion storefront with multi-facet saree filters, zari craftsmanship, zoom inspection, and virtual draping sessions.",
    heroImage: "/images/silks/hero-saree.jpg",
    palette: ["#651C32", "#FAF6ED", "#B08D57", "#292524"],
    typography: "Cormorant Garamond • Manrope",
    theme: {
      bg: "bg-[#FAF6ED]",
      surface: "bg-[#F1E9DA]",
      text: "text-[#292524]",
      muted: "text-[#292524]/70",
      accent: "bg-[#651C32] hover:bg-[#4E1426]",
      accentText: "text-[#FAF6ED]",
      border: "border-[#B08D57]/35",
      headingFont: "font-[var(--font-cormorant)]",
      bodyFont: "font-[var(--font-manrope)]",
      shippingNote: "Complimentary insured Silk Mark express shipping & muslin wrap.",
    },
  },
  gifts: {
    id: "gifts",
    name: "The Gift Story",
    category: "Personalized Gifts",
    href: "/gifts",
    tagline: "Thoughtful Keepsakes & Custom Hampers",
    description:
      "Emotionally engaging gifting studio featuring live photo & engraving previews, corporate gifting, and a Build Your Own Gift Box builder.",
    heroImage: "/images/gifts/hero-gifts.jpg",
    palette: ["#E9E2F5", "#FFFCF7", "#EBC5B5", "#49354F"],
    typography: "Fraunces • Plus Jakarta Sans",
    theme: {
      bg: "bg-[#FFFCF7]",
      surface: "bg-[#E9E2F5]/55",
      text: "text-[#49354F]",
      muted: "text-[#49354F]/70",
      accent: "bg-[#49354F] hover:bg-[#38273D]",
      accentText: "text-[#FFFCF7]",
      border: "border-[#EBC5B5]/60",
      headingFont: "font-[var(--font-fraunces)]",
      bodyFont: "font-[var(--font-jakarta)]",
      shippingNote: "Includes handwritten wax-sealed note & signature gift ribbon.",
    },
  },
  furniture: {
    id: "furniture",
    name: "Oak & Origin",
    category: "Furniture & Home Decor",
    href: "/furniture",
    tagline: "Architectural Timber & Tactile Living",
    description:
      "Contemporary interior studio with room-based browsing, material filters, interactive dimension guides, and custom furniture quotation requests.",
    heroImage: "/images/furniture/hero-furniture.jpg",
    palette: ["#604638", "#E8DFD1", "#747C59", "#FAF8F4"],
    typography: "Cormorant Garamond • Inter",
    theme: {
      bg: "bg-[#FAF8F4]",
      surface: "bg-[#E8DFD1]/70",
      text: "text-[#3A2B23]",
      muted: "text-[#604638]/75",
      accent: "bg-[#604638] hover:bg-[#4A362B]",
      accentText: "text-[#FAF8F4]",
      border: "border-[#604638]/20",
      headingFont: "font-[var(--font-cormorant)]",
      bodyFont: "font-[var(--font-inter)]",
      shippingNote: "White-glove in-room delivery & complimentary assembly included.",
    },
  },
  jewellery: {
    id: "jewellery",
    name: "Aurelia Jewels",
    category: "Fine Jewellery",
    href: "/jewellery",
    tagline: "Timeless Gold, Solitaires & Bridal Craft",
    description:
      "Luxury fine jewellery atelier featuring high-res zoom, purity & metal filters, illustrative gold rate breakdown, and showroom appointments.",
    heroImage: "/images/jewellery/hero-jewellery.jpg",
    palette: ["#123C32", "#FAF7F0", "#C5A46D", "#242424"],
    typography: "Bodoni Moda • Jost",
    theme: {
      bg: "bg-[#FAF7F0]",
      surface: "bg-[#EFE9DC]",
      text: "text-[#242424]",
      muted: "text-[#242424]/70",
      accent: "bg-[#123C32] hover:bg-[#0D2B24]",
      accentText: "text-[#FAF7F0]",
      border: "border-[#C5A46D]/40",
      headingFont: "font-[var(--font-bodoni)]",
      bodyFont: "font-[var(--font-jost)]",
      shippingNote: "Tamper-evident insured vault courier (demo showcase).",
    },
  },
  electronics: {
    id: "electronics",
    name: "Volt Studio",
    category: "Electronics & Accessories",
    href: "/electronics",
    tagline: "Precision Hardware & Audio Engineering",
    description:
      "Specification-focused tech flagship with multi-attribute filters, storage & color variants, and a 3-device side-by-side comparison matrix.",
    heroImage: "/images/electronics/hero-electronics.jpg",
    palette: ["#181818", "#FFFFFF", "#E9EBEF", "#3158D4"],
    typography: "Space Grotesk • Inter",
    theme: {
      bg: "bg-white",
      surface: "bg-[#E9EBEF]/75",
      text: "text-[#181818]",
      muted: "text-[#181818]/65",
      accent: "bg-[#3158D4] hover:bg-[#2546B0]",
      accentText: "text-white",
      border: "border-[#181818]/12",
      headingFont: "font-[var(--font-space)]",
      bodyFont: "font-[var(--font-inter)]",
      shippingNote: "Express 24-hour dispatch with 1-year demo manufacturer warranty.",
    },
  },
  sports: {
    id: "sports",
    name: "Apex Athletics",
    category: "Sports & Fitness",
    href: "/sports",
    tagline: "Engineered for Peak Matchday Performance",
    description:
      "High-energy athletic retail store with sport & skill-level filters, interactive size guides, equipment weight specs, and training kits.",
    heroImage: "/images/sports/hero-sports.jpg",
    palette: ["#171717", "#F5F4EF", "#C95C28", "#777777"],
    typography: "Barlow Condensed • Inter",
    theme: {
      bg: "bg-[#F5F4EF]",
      surface: "bg-[#E7E5DC]",
      text: "text-[#171717]",
      muted: "text-[#777777]",
      accent: "bg-[#C95C28] hover:bg-[#B04D1F]",
      accentText: "text-white",
      border: "border-[#171717]/15",
      headingFont: "font-[var(--font-barlow)]",
      bodyFont: "font-[var(--font-inter)]",
      shippingNote: "Same-day dispatch for matchday gear & pro equipment.",
    },
  },
};

export const ALL_BRANDS_LIST = Object.values(STORE_BRANDS);
