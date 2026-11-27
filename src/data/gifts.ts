import type { GiftProduct } from "@/types/store";

export const GIFT_CATEGORIES = [
  "All",
  "Personalized Mugs",
  "Photo Frames",
  "Gift Hampers",
  "Customized Keychains",
  "Photo Lamps",
  "Birthday Gifts",
  "Anniversary Gifts",
  "Corporate Gifts",
] as const;

export const GIFT_PRODUCTS: GiftProduct[] = [
  {
    id: "gift-1",
    slug: "lavender-keepsake-luxe-hamper",
    name: "Lavender Keepsake Luxe Hamper",
    category: "Gift Hampers",
    recipient: "Partner",
    occasion: "Anniversary",
    price: 2499,
    originalPrice: 2899,
    rating: 4.9,
    reviewCount: 138,
    badge: "Bestseller",
    shortDescription:
      "Curated rigid keepsake box with soy lavender candle, monogrammed ceramic mug, Belgian pralines, and wax-sealed note.",
    description:
      "Thoughtfully composed to turn an ordinary evening into a cherished memory. Includes a hand-poured French lavender soy candle, matte ceramic mug with custom gold monogram, artisanal pralines, and a calligraphed greeting card.",
    images: [
      "/images/gifts/gift-hamper.jpg",
      "/images/gifts/hero-gifts.jpg",
      "/images/gifts/gift-mug.jpg",
    ],
    supportsText: true,
    supportsPhoto: false,
    textPlaceholder: "Monogram initials or short message (e.g. A & R)",
    maxChars: 36,
    isTrending: true,
    isHamper: true,
  },
  {
    id: "gift-2",
    slug: "warm-amber-engraved-photo-lamp",
    name: "Warm Amber Engraved Photo Lamp",
    category: "Photo Lamps",
    recipient: "Partner",
    occasion: "Birthday",
    price: 1699,
    rating: 4.9,
    reviewCount: 215,
    badge: "Trending",
    shortDescription:
      "Optical-grade laser-engraved acrylic portrait set in a solid walnut LED base with warm 2700K ambient glow.",
    description:
      "Upload your favorite photograph and watch it come alive in warm amber light. Precision-etched onto crystal-clear cast acrylic and paired with a sustainably sourced solid walnut base.",
    images: [
      "/images/gifts/gift-lamp.jpg",
      "/images/gifts/hero-gifts.jpg",
      "/images/gifts/gift-hamper.jpg",
    ],
    supportsText: true,
    supportsPhoto: true,
    textPlaceholder: "Custom caption & date (e.g. Forever & Always • 14.02.25)",
    maxChars: 45,
    isTrending: true,
  },
  {
    id: "gift-3",
    slug: "gold-rim-monogram-ceramic-mug",
    name: "Gold-Rim Monogram Ceramic Mug",
    category: "Personalized Mugs",
    recipient: "Friends",
    occasion: "Just Because",
    price: 799,
    originalPrice: 950,
    rating: 4.8,
    reviewCount: 184,
    badge: "Popular",
    shortDescription:
      "Hand-glazed matte stoneware mug with 24k gold-painted rim and kiln-fired custom name or date.",
    description:
      "Crafted for slow mornings. Each 320ml stoneware mug is finished in a velvety cream-lavender glaze, personalized with your chosen name in minimalist serif typography, and boxed with dried baby's breath.",
    images: [
      "/images/gifts/gift-mug.jpg",
      "/images/gifts/gift-hamper.jpg",
      "/images/gifts/hero-gifts.jpg",
    ],
    supportsText: true,
    supportsPhoto: true,
    textPlaceholder: "Name or quote on mug (e.g. Morning Rituals • Maya)",
    maxChars: 28,
    isTrending: true,
  },
  {
    id: "gift-4",
    slug: "walnut-brass-heirloom-photo-frame",
    name: "Walnut & Brass Heirloom Photo Frame",
    category: "Photo Frames",
    recipient: "Family",
    occasion: "Wedding",
    price: 1450,
    rating: 4.9,
    reviewCount: 92,
    badge: "Heirloom",
    shortDescription:
      "Hand-joined American walnut frame with brushed brass plaque engraving and museum-grade archival print.",
    description:
      "Frame your milestone moments in timeless warmth. Includes archival matte printing of your uploaded photograph and a custom-engraved brushed brass nameplate.",
    images: [
      "/images/gifts/hero-gifts.jpg",
      "/images/gifts/gift-lamp.jpg",
      "/images/gifts/gift-hamper.jpg",
    ],
    supportsText: true,
    supportsPhoto: true,
    textPlaceholder: "Engraved brass plaque text",
    maxChars: 40,
    isTrending: true,
  },
  {
    id: "gift-5",
    slug: "full-grain-leather-brass-keychain",
    name: "Full-Grain Leather & Brass Keychain",
    category: "Customized Keychains",
    recipient: "Colleagues",
    occasion: "Corporate",
    price: 649,
    rating: 4.8,
    reviewCount: 112,
    badge: "Corporate Pick",
    shortDescription:
      "Vegetable-tanned tan leather fob with blind-debossed initials and solid brushed brass clasp in a lavender velvet pouch.",
    description:
      "An everyday luxury piece that ages beautifully. Hand-stitched full-grain leather personalized with crisp blind debossing or gold foil initials.",
    images: [
      "/images/gifts/gift-hamper.jpg",
      "/images/gifts/hero-gifts.jpg",
      "/images/gifts/gift-mug.jpg",
    ],
    supportsText: true,
    supportsPhoto: false,
    textPlaceholder: "Up to 4 initials (e.g. P.K.)",
    maxChars: 12,
  },
  {
    id: "gift-6",
    slug: "celebration-signature-birthday-trunk",
    name: "Celebration Signature Birthday Trunk",
    category: "Birthday Gifts",
    recipient: "Friends",
    occasion: "Birthday",
    price: 3200,
    rating: 5.0,
    reviewCount: 64,
    badge: "Curated Box",
    shortDescription:
      "All-in-one birthday unboxing experience with photo frame, scented candle, gourmet hot chocolate, and confetti card.",
    description:
      "Designed to delight from the very first untied ribbon. Packed in our signature soft-lavender keepsake trunk with personalized photo print and handwritten note.",
    images: [
      "/images/gifts/hero-gifts.jpg",
      "/images/gifts/gift-hamper.jpg",
      "/images/gifts/gift-lamp.jpg",
    ],
    supportsText: true,
    supportsPhoto: true,
    textPlaceholder: "Birthday wish for the wax-sealed card",
    maxChars: 80,
    isHamper: true,
  },
  {
    id: "gift-7",
    slug: "executive-welcome-corporate-kit",
    name: "Executive Welcome Corporate Kit",
    category: "Corporate Gifts",
    recipient: "Colleagues",
    occasion: "Corporate",
    price: 2150,
    rating: 4.9,
    reviewCount: 51,
    badge: "B2B Ready",
    shortDescription:
      "Monogrammed ceramic mug, leather keychain, linen notebook, and welcome card customized with your brand or recipient name.",
    description:
      "Elevate client onboarding and milestone celebrations with cohesive, tactile corporate gifting wrapped in understated luxury.",
    images: [
      "/images/gifts/gift-hamper.jpg",
      "/images/gifts/gift-mug.jpg",
      "/images/gifts/hero-gifts.jpg",
    ],
    supportsText: true,
    supportsPhoto: false,
    textPlaceholder: "Recipient name or company monogram",
    maxChars: 30,
    isHamper: true,
  },
  {
    id: "gift-8",
    slug: "eternal-story-anniversary-edition",
    name: "Eternal Story Anniversary Edition",
    category: "Anniversary Gifts",
    recipient: "Partner",
    occasion: "Anniversary",
    price: 2850,
    rating: 5.0,
    reviewCount: 77,
    badge: "Romantic",
    shortDescription:
      "Engraved warm-amber photo lamp paired with matching monogrammed mugs and dried lavender keepsake bundle.",
    description:
      "Our most romantic pairing — combining the warm glow of your favorite memory with two heirloom ceramic mugs for quiet mornings together.",
    images: [
      "/images/gifts/gift-lamp.jpg",
      "/images/gifts/gift-mug.jpg",
      "/images/gifts/hero-gifts.jpg",
    ],
    supportsText: true,
    supportsPhoto: true,
    textPlaceholder: "Couple names & anniversary date",
    maxChars: 40,
    isHamper: true,
  },
];

export const HAMPER_BOX_SIZES = [
  { id: "petite", name: "Petite Keepsake Box", capacity: 2, basePrice: 350, note: "Fits up to 2 curated items" },
  { id: "signature", name: "Signature Linen Box", capacity: 3, basePrice: 550, note: "Fits up to 3 curated items" },
  { id: "grand", name: "Grand Heirloom Trunk", capacity: 4, basePrice: 850, note: "Fits up to 4 curated items" },
] as const;

export const HAMPER_ADDON_ITEMS = [
  { id: "h-mug", name: "Gold-Rim Monogram Mug", price: 699, image: "/images/gifts/gift-mug.jpg" },
  { id: "h-candle", name: "French Lavender Soy Candle", price: 549, image: "/images/gifts/gift-hamper.jpg" },
  { id: "h-keychain", name: "Engraved Leather Keychain", price: 599, image: "/images/gifts/gift-hamper.jpg" },
  { id: "h-frame", name: "Walnut Mini Photo Frame", price: 999, image: "/images/gifts/hero-gifts.jpg" },
  { id: "h-choco", name: "Belgian Praline Truffle Box", price: 649, image: "/images/gifts/hero-gifts.jpg" },
  { id: "h-lamp", name: "Mini Engraved Photo Lamp", price: 1299, image: "/images/gifts/gift-lamp.jpg" },
];

export const WRAPPING_STYLES = [
  { id: "lavender-satin", name: "Soft Lavender & Satin Ribbon", price: 120, color: "#E9E2F5" },
  { id: "peach-linen", name: "Muted Peach & Dried Florals", price: 160, color: "#EBC5B5" },
  { id: "ivory-wax", name: "Warm Ivory & Gold Wax Seal", price: 190, color: "#FFFCF7" },
];

export const GIFT_TESTIMONIALS = [
  {
    name: "Sneha Kulkarni",
    occasion: "Anniversary Surprise",
    quote:
      "Seeing our engagement photo engraved on the Warm Amber Lamp brought tears to his eyes. The lavender wrapping felt like a boutique Parisian gift.",
  },
  {
    name: "Arjun & Tanya",
    occasion: "Bridesmaid Hampers",
    quote:
      "The Build Your Own Gift Box tool made curating 8 personalized bridesmaid hampers effortless — every detail matched our wedding palette.",
  },
  {
    name: "Rohan Mehta",
    occasion: "Client Appreciation",
    quote:
      "We ordered custom monogrammed mugs and leather keychains for our VIP clients. Unmatched presentation and fast turnaround.",
  },
];
