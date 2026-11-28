export type StoreId =
  | "cakes"
  | "silks"
  | "gifts"
  | "furniture"
  | "jewellery"
  | "electronics"
  | "sports";

export interface BaseProduct {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  shortDescription: string;
  description: string;
  images: string[];
  inStock: boolean;
}

export interface CakeProduct extends BaseProduct {
  category:
    | "Birthday Cakes"
    | "Wedding Cakes"
    | "Anniversary Cakes"
    | "Chocolate Cakes"
    | "Cupcakes"
    | "Custom Cakes";
  flavours: string[];
  weights: { label: string; multiplier: number }[];
  egglessAvailable: boolean;
  isSignature?: boolean;
  isBestseller?: boolean;
  isSeasonal?: boolean;
  ingredients: string[];
}

export interface SilkProduct extends BaseProduct {
  category:
    | "Kanchipuram Silk"
    | "Soft Silk"
    | "Bridal Silk"
    | "Banarasi Silk"
    | "Cotton Silk"
    | "Designer Sarees";
  collection: string;
  occasion: "Wedding" | "Festive" | "Reception" | "Heritage" | "Contemporary";
  fabric: string;
  zariDetails: string;
  blousePiece: string;
  dimensions: string;
  washCare: string;
  colorVariants: { name: string; hex: string }[];
  stockNote: string;
  isNewArrival?: boolean;
  isBestseller?: boolean;
  isWedding?: boolean;
}

export interface GiftProduct extends BaseProduct {
  category:
    | "Personalized Mugs"
    | "Photo Frames"
    | "Gift Hampers"
    | "Customized Keychains"
    | "Photo Lamps"
    | "Birthday Gifts"
    | "Anniversary Gifts"
    | "Corporate Gifts";
  recipient: "Partner" | "Family" | "Friends" | "Colleagues" | "Anyone";
  occasion: "Birthday" | "Anniversary" | "Wedding" | "Corporate" | "Just Because";
  supportsText: boolean;
  supportsPhoto: boolean;
  textPlaceholder?: string;
  maxChars?: number;
  isTrending?: boolean;
  isHamper?: boolean;
}

export interface FurnitureProduct extends BaseProduct {
  category:
    | "Sofas"
    | "Beds"
    | "Dining Tables"
    | "Chairs"
    | "Wardrobes"
    | "Office Furniture"
    | "Lighting"
    | "Home Decor";
  room: "Living Room" | "Bedroom" | "Dining" | "Workspace" | "Entryway";
  material: "American Walnut" | "White Oak" | "Bouclé & Timber" | "Travertine & Brass" | "Linen & Teak";
  finishes: string[];
  colorVariants: { name: string; hex: string }[];
  dimensions: { widthCm: number; depthCm: number; heightCm: number };
  assemblyInfo: string;
  careInstructions: string;
  estimatedDelivery: string;
  isFeatured?: boolean;
  isDesigner?: boolean;
}

export interface JewelleryProduct extends BaseProduct {
  category:
    | "Rings"
    | "Necklaces"
    | "Earrings"
    | "Bangles"
    | "Bracelets"
    | "Bridal Jewellery"
    | "Silver Jewellery";
  metalType: "Yellow Gold" | "Rose Gold" | "White Gold" | "Sterling Silver";
  purity: "22K (916)" | "18K (750)" | "14K (585)" | "925 Silver";
  occasion: "Bridal" | "Everyday Elegance" | "Festive" | "Gifting";
  weightGrams: number;
  stoneDetails: string;
  sizes: string[];
  certificationNote: string;
  makingChargePercent: number;
  isBridal?: boolean;
  isEveryday?: boolean;
}

export interface ElectronicsProduct extends BaseProduct {
  category:
    | "Smartphones"
    | "Laptops"
    | "Tablets"
    | "Headphones"
    | "Smartwatches"
    | "Speakers"
    | "Chargers"
    | "Accessories";
  brand: "Volt" | "Aether" | "Kinetix" | "Pulse" | "Nova";
  storageOptions: { label: string; delta: number }[];
  ram: string;
  features: string[];
  colorVariants: { name: string; hex: string }[];
  warranty: string;
  specs: {
    processor: string;
    display: string;
    battery: string;
    connectivity: string;
    weight: string;
  };
  isFeatured?: boolean;
  isOffer?: boolean;
}

export interface SportsProduct extends BaseProduct {
  category:
    | "Cricket"
    | "Football"
    | "Badminton"
    | "Tennis"
    | "Gym Equipment"
    | "Sportswear"
    | "Running Shoes"
    | "Fitness Accessories";
  brand: "Apex Pro" | "Strider" | "Vanguard" | "AeroCore";
  gender: "Men" | "Women" | "Unisex";
  skillLevel: "Beginner" | "Intermediate" | "Pro";
  sizes: string[];
  colorVariants: { name: string; hex: string }[];
  materialSpec: string;
  performanceFeatures: string[];
  equipmentWeight: string;
  isFeatured?: boolean;
  isNewArrival?: boolean;
}

export interface CartItem {
  cartItemId: string;
  storeId: StoreId;
  productId: string;
  slug: string;
  name: string;
  image: string;
  unitPrice: number;
  quantity: number;
  options: Record<string, string>;
}

export interface WishlistItem {
  storeId: StoreId;
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  category: string;
}

export interface RecentlyViewedItem {
  storeId: StoreId;
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  category: string;
}

export interface ToastMessage {
  id: string;
  storeId: StoreId | "alphax";
  title: string;
  description?: string;
}
