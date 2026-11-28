"use client";

import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { DemoToolbar } from "@/components/shared/DemoToolbar";

export function ElectronicsNavbar() {
  const { carts, wishlists, openDrawer } = useEcommerceStore();
  const cartCount = (carts.electronics || []).reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = (wishlists.electronics || []).length;

  return (
    <header className="sticky top-0 z-40 border-b border-[#181818]/10 bg-white/95 backdrop-blur-md text-[#181818] font-[var(--font-inter)]">
      <DemoToolbar currentStore="electronics" />
      <div className="bg-[#181818] text-white text-[11px] py-1.5 px-4 text-center tracking-wide">
        24-Hour Express Dispatch • Side-by-Side Spec Comparison Enabled (Demo)
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        <Link href="/electronics" className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#3158D4] text-white text-xs font-bold">
            V
          </span>
          <span className="font-[var(--font-space)] text-xl font-bold tracking-tight">
            VOLT STUDIO
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.12em] font-semibold text-[#181818]/70">
          <a href="/electronics#catalog" className="hover:text-[#3158D4]">Devices</a>
          <a href="/electronics#compare" className="hover:text-[#3158D4]">Compare</a>
          <a href="/electronics#offers" className="hover:text-[#3158D4]">Offers</a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => openDrawer("electronics", "wishlist")}
            className="relative rounded-full p-2.5 hover:bg-[#E9EBEF] transition-colors"
            aria-label="Electronics Wishlist"
          >
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#3158D4] text-[10px] font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            onClick={() => openDrawer("electronics", "cart")}
            className="inline-flex items-center gap-2 rounded-full bg-[#3158D4] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2546B0]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Bag ({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
