"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem, StoreId, ToastMessage, WishlistItem } from "@/types/store";

interface StoreBuckets<T> {
  cakes: T[];
  silks: T[];
  gifts: T[];
}

interface EcommerceState {
  carts: StoreBuckets<CartItem>;
  wishlists: StoreBuckets<WishlistItem>;
  activeDrawer: { storeId: StoreId; type: "cart" | "wishlist" | "checkout" } | null;
  toasts: ToastMessage[];

  addToCart: (item: Omit<CartItem, "cartItemId">) => void;
  removeFromCart: (storeId: StoreId, cartItemId: string) => void;
  updateQuantity: (storeId: StoreId, cartItemId: string, quantity: number) => void;
  clearCart: (storeId: StoreId) => void;

  toggleWishlist: (item: WishlistItem) => void;
  isWishlisted: (storeId: StoreId, productId: string) => boolean;

  openDrawer: (storeId: StoreId, type: "cart" | "wishlist" | "checkout") => void;
  closeDrawer: () => void;

  pushToast: (toast: Omit<ToastMessage, "id">) => void;
  dismissToast: (id: string) => void;
}

const emptyBuckets = <T,>(): StoreBuckets<T> => ({
  cakes: [],
  silks: [],
  gifts: [],
});

export const useEcommerceStore = create<EcommerceState>()(
  persist(
    (set, get) => ({
      carts: emptyBuckets<CartItem>(),
      wishlists: emptyBuckets<WishlistItem>(),
      activeDrawer: null,
      toasts: [],

      addToCart: (item) => {
        const optionKey = JSON.stringify(item.options);
        const cartItemId = `${item.productId}::${optionKey}`;
        set((state) => {
          const storeCart = state.carts[item.storeId];
          const existing = storeCart.find((c) => c.cartItemId === cartItemId);
          const updatedCart = existing
            ? storeCart.map((c) =>
                c.cartItemId === cartItemId
                  ? { ...c, quantity: c.quantity + item.quantity }
                  : c
              )
            : [...storeCart, { ...item, cartItemId }];

          return {
            carts: {
              ...state.carts,
              [item.storeId]: updatedCart,
            },
          };
        });
        get().pushToast({
          storeId: item.storeId,
          title: "Added to bag",
          description: `${item.name} (${item.quantity})`,
        });
      },

      removeFromCart: (storeId, cartItemId) =>
        set((state) => ({
          carts: {
            ...state.carts,
            [storeId]: state.carts[storeId].filter(
              (c) => c.cartItemId !== cartItemId
            ),
          },
        })),

      updateQuantity: (storeId, cartItemId, quantity) =>
        set((state) => ({
          carts: {
            ...state.carts,
            [storeId]:
              quantity <= 0
                ? state.carts[storeId].filter((c) => c.cartItemId !== cartItemId)
                : state.carts[storeId].map((c) =>
                    c.cartItemId === cartItemId ? { ...c, quantity } : c
                  ),
          },
        })),

      clearCart: (storeId) =>
        set((state) => ({
          carts: {
            ...state.carts,
            [storeId]: [],
          },
        })),

      toggleWishlist: (item) => {
        const exists = get().wishlists[item.storeId].some(
          (w) => w.productId === item.productId
        );
        set((state) => ({
          wishlists: {
            ...state.wishlists,
            [item.storeId]: exists
              ? state.wishlists[item.storeId].filter(
                  (w) => w.productId !== item.productId
                )
              : [...state.wishlists[item.storeId], item],
          },
        }));
        get().pushToast({
          storeId: item.storeId,
          title: exists ? "Removed from wishlist" : "Saved to wishlist",
          description: item.name,
        });
      },

      isWishlisted: (storeId, productId) =>
        get().wishlists[storeId].some((w) => w.productId === productId),

      openDrawer: (storeId, type) => set({ activeDrawer: { storeId, type } }),
      closeDrawer: () => set({ activeDrawer: null }),

      pushToast: (toast) => {
        const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        set((state) => ({
          toasts: [...state.toasts.slice(-2), { ...toast, id }],
        }));
        setTimeout(() => {
          get().dismissToast(id);
        }, 3200);
      },

      dismissToast: (id) =>
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        })),
    }),
    {
      name: "alphax-showcase-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        carts: state.carts,
        wishlists: state.wishlists,
      }),
    }
  )
);
