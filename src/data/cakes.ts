import type { CakeProduct } from "@/types/store";

export const CAKE_CATEGORIES = [
  "All",
  "Birthday Cakes",
  "Wedding Cakes",
  "Anniversary Cakes",
  "Chocolate Cakes",
  "Cupcakes",
  "Custom Cakes",
] as const;

export const CAKE_PRODUCTS: CakeProduct[] = [
  {
    id: "cake-1",
    slug: "belgian-dark-truffle-reserve",
    name: "Belgian Dark Truffle Reserve",
    category: "Chocolate Cakes",
    price: 1850,
    originalPrice: 2150,
    rating: 4.9,
    reviewCount: 142,
    badge: "Bestseller",
    shortDescription:
      "70% single-origin Belgian couverture ganache layered with moist espresso cocoa sponge and 24k edible gold leaf.",
    description:
      "Crafted for true chocolate connoisseurs, our Belgian Dark Truffle Reserve pairs three tiers of slow-baked Valrhona cocoa sponge with velvety 70% Callebaut dark ganache. Finished with hand-piped rosettes and edible 24k gold leaf.",
    images: [
      "/images/cakes/cake-truffle.jpg",
      "/images/cakes/hero-cake.jpg",
      "/images/cakes/cake-rose.jpg",
    ],
    flavours: ["70% Belgian Dark", "Hazelnut Praline", "Mocha Espresso"],
    weights: [
      { label: "500g", multiplier: 1 },
      { label: "1 kg", multiplier: 1.85 },
      { label: "2 kg", multiplier: 3.4 },
    ],
    egglessAvailable: true,
    isSignature: true,
    isBestseller: true,
    ingredients: [
      "70% Belgian Couverture Chocolate",
      "Organic Cultured Butter",
      "Madagascar Vanilla",
      "Single-Origin Cocoa",
    ],
  },
  {
    id: "cake-2",
    slug: "raspberry-mascarpone-velvet",
    name: "Raspberry Mascarpone Velvet",
    category: "Birthday Cakes",
    price: 2100,
    rating: 4.9,
    reviewCount: 98,
    badge: "Signature",
    shortDescription:
      "Madagascar vanilla bean sponge with whipped Italian mascarpone, tart raspberry compote, and fresh orchard berries.",
    description:
      "Light, cloud-soft vanilla bean sponge soaked in elderflower syrup, layered with house-churned mascarpone cream and bright raspberry compote. Crowned with fresh berries and organic micro-florals.",
    images: [
      "/images/cakes/cake-berry.jpg",
      "/images/cakes/hero-cake.jpg",
      "/images/cakes/cake-rose.jpg",
    ],
    flavours: ["Vanilla & Raspberry", "Strawberry Chantilly", "Lemon Elderflower"],
    weights: [
      { label: "500g", multiplier: 1 },
      { label: "1 kg", multiplier: 1.85 },
      { label: "2 kg", multiplier: 3.4 },
    ],
    egglessAvailable: true,
    isSignature: true,
    isBestseller: true,
    isSeasonal: true,
    ingredients: [
      "Italian Mascarpone",
      "Fresh Raspberries",
      "Madagascar Vanilla Bean",
      "Almond Flour",
    ],
  },
  {
    id: "cake-3",
    slug: "persian-rose-pistachio-royale",
    name: "Persian Rose & Pistachio Royale",
    category: "Anniversary Cakes",
    price: 2400,
    originalPrice: 2700,
    rating: 5.0,
    reviewCount: 76,
    badge: "Chef's Choice",
    shortDescription:
      "Cardamom-scented sponge, Iranian pistachio praline crunch, and delicate Damask rosewater Swiss meringue buttercream.",
    description:
      "An aromatic celebration cake inspired by royal patisseries. Fragrant green cardamom sponge meets roasted Iranian pistachio praline and silky rosewater Swiss meringue buttercream, dusted with crushed pistachios and dried Damask petals.",
    images: [
      "/images/cakes/cake-rose.jpg",
      "/images/cakes/hero-cake.jpg",
      "/images/cakes/cake-berry.jpg",
    ],
    flavours: ["Rose & Pistachio", "Saffron Almond", "Vanilla Rose"],
    weights: [
      { label: "500g", multiplier: 1 },
      { label: "1 kg", multiplier: 1.85 },
      { label: "2 kg", multiplier: 3.4 },
    ],
    egglessAvailable: true,
    isSignature: true,
    isSeasonal: true,
    ingredients: [
      "Damask Rosewater",
      "Roasted Pistachios",
      "Green Cardamom",
      "Swiss Meringue",
    ],
  },
  {
    id: "cake-4",
    slug: "atelier-three-tier-wedding-cake",
    name: "Atelier Three-Tier Wedding Cake",
    category: "Wedding Cakes",
    price: 9800,
    rating: 5.0,
    reviewCount: 41,
    badge: "Bespoke",
    shortDescription:
      "Architectural three-tier ivory buttercream wedding centerpiece adorned with handcrafted sugar gardenias and pearl accents.",
    description:
      "Designed for intimate ceremonies and grand receptions alike. Each tier is baked to order with your choice of signature fillings and finished in satin-smooth ivory Swiss meringue with handcrafted botanical sugar work.",
    images: [
      "/images/cakes/hero-cake.jpg",
      "/images/cakes/cake-rose.jpg",
      "/images/cakes/cake-berry.jpg",
    ],
    flavours: [
      "Champagne Berry",
      "Belgian Chocolate & Caramel",
      "Lemon & White Chocolate",
    ],
    weights: [
      { label: "3 kg (3 Tier)", multiplier: 1 },
      { label: "5 kg (3 Tier)", multiplier: 1.55 },
      { label: "7 kg (4 Tier)", multiplier: 2.1 },
    ],
    egglessAvailable: true,
    isSignature: true,
    ingredients: [
      "French Cultured Butter",
      "Belgian White Chocolate",
      "Organic Sugar Paste",
      "Vanilla Bean",
    ],
  },
  {
    id: "cake-5",
    slug: "velvet-rose-atelier-cupcake-box",
    name: "Velvet Rose Atelier Cupcake Box",
    category: "Cupcakes",
    price: 1250,
    rating: 4.8,
    reviewCount: 164,
    badge: "Gift Favorite",
    shortDescription:
      "Box of 6 gourmet cupcakes topped with whipped cream cheese, dusty rose buttercream, macarons, and edible pearls.",
    description:
      "Our curated tasting box of six signature cupcakes — featuring Red Velvet, Salted Caramel, Belgian Chocolate, and Raspberry Rose — crowned with mini French macarons and presented in our keepsake ribbon box.",
    images: [
      "/images/cakes/cake-cupcakes.jpg",
      "/images/cakes/cake-rose.jpg",
      "/images/cakes/cake-berry.jpg",
    ],
    flavours: ["Assorted Signature (6 pcs)", "All Chocolate (6 pcs)", "Berry & Rose (6 pcs)"],
    weights: [
      { label: "Box of 6", multiplier: 1 },
      { label: "Box of 12", multiplier: 1.9 },
      { label: "Box of 24", multiplier: 3.6 },
    ],
    egglessAvailable: true,
    isBestseller: true,
    ingredients: [
      "Philadelphia Cream Cheese",
      "Almond Macaron Shells",
      "Callebaut Cocoa",
      "Madagascar Vanilla",
    ],
  },
  {
    id: "cake-6",
    slug: "garden-floral-celebration-cake",
    name: "Garden Floral Celebration Cake",
    category: "Custom Cakes",
    price: 3600,
    rating: 4.9,
    reviewCount: 63,
    badge: "Custom",
    shortDescription:
      "Two-tier celebration cake in warm cream buttercream with fresh dusty-rose garden blooms and gold-leaf accents.",
    description:
      "A timeless centerpiece for milestone birthdays and anniversaries. Softly textured warm-cream buttercream finished with organic garden roses and delicate gold-leaf highlights.",
    images: [
      "/images/cakes/hero-cake.jpg",
      "/images/cakes/cake-truffle.jpg",
      "/images/cakes/cake-berry.jpg",
    ],
    flavours: ["Salted Caramel Praline", "Vanilla Berry", "Belgian Truffle"],
    weights: [
      { label: "1.5 kg", multiplier: 1 },
      { label: "2.5 kg", multiplier: 1.6 },
      { label: "4 kg", multiplier: 2.4 },
    ],
    egglessAvailable: true,
    isBestseller: true,
    isSeasonal: true,
    ingredients: [
      "Organic Garden Roses",
      "Salted Caramel",
      "Belgian Buttercream",
      "24k Gold Leaf",
    ],
  },
];

export const CAKE_TESTIMONIALS = [
  {
    name: "Ananya Rao",
    occasion: "30th Birthday Celebration",
    quote:
      "The Raspberry Mascarpone Velvet looked like a magazine editorial and tasted even better. Not overly sweet — pure patisserie craft.",
  },
  {
    name: "Vikram & Meera",
    occasion: "Intimate Garden Wedding",
    quote:
      "Our three-tier Atelier cake was the centerpiece of the evening. Guests are still asking about the Persian Rose & Pistachio tier.",
  },
  {
    name: "Rhea Menon",
    occasion: "Corporate Gifting",
    quote:
      "Ordered 25 Velvet Rose cupcake boxes for our studio launch. Every box arrived chilled, pristine, and ribbon-tied.",
  },
];
