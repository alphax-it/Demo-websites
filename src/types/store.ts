export type StoreId = "cakes" | "silks" | "gifts";

export interface CakeProduct {
  id: string;
  slug: string;
  name: string;
  category:
    | "Birthday Cakes"
    | "Wedding Cakes"
    | "Anniversary Cakes"
    | "Chocolate Cakes"
    | "Cupcakes"
    | "Custom Cakes";
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  shortDescription: string;
  description: string;
  images: string[];
  flavours: string[];
  weights: { label: string; multiplier: number }[];
  egglessAvailable: boolean;
  isSignature?: boolean;
  isBestseller?: boolean;
  isSeasonal?: boolean;
  ingredients: string[];
}

export interface SilkProduct {
  id: string;
  slug: string;
  name: string;
  category:
    | "Kanchipuram Silk"
    | "Soft Silk"
    | "Bridal Silk"
    | "Banarasi Silk"
    | "Cotton Silk"
    | "Designer Sarees";
  collection: string;
  occasion: "Wedding" | "Festive" | "Reception" | "Heritage" | "Contemporary";
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  shortDescription: string;
  description: string;
  images: string[];
  fabric: string;
  zariDetails: string;
  blousePiece: string;
  dimensions: string;
  washCare: string;
  colorVariants: { name: string; hex: string }[];
  inStock: boolean;
  stockNote: string;
  isNewArrival?: boolean;
  isBestseller?: boolean;
  isWedding?: boolean;
}

export interface GiftProduct {
  id: string;
  slug: string;
  name: string;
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
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  shortDescription: string;
  description: string;
  images: string[];
  supportsText: boolean;
  supportsPhoto: boolean;
  textPlaceholder?: string;
  maxChars?: number;
  isTrending?: boolean;
  isHamper?: boolean;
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

export interface ToastMessage {
  id: string;
  storeId: StoreId | "alphax";
  title: string;
  description?: string;
}
