"use client";

import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { DemoToolbar } from "@/components/shared/DemoToolbar";

export function SportsNavbar() {
  const { carts, wishlists, openDrawer } = useEcommerceStore();
  const cartCount = (carts.sports || []).reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = (wishlists.sports || []).length;

  return (
    <header className="sticky top-0 z-40 border-b border-[#171717]/15 bg-[#F5F4EF]/95 backdrop-blur-md text-[#171717] font-[var(--font-inter)]">
      <DemoToolbar currentStore="sports" />
      <div className="bg-[#171717] text-[#F5F4EF] text-[11px] py-1.5 px-4 text-center tracking-wider uppercase font-semibold">
        Matchday Express Dispatch • Interactive Size &amp; Gear Advisor (Demo)
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        <Link href="/sports" className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-xs bg-[#C95C28]" />
          <span className="font-[var(--font-barlow)] text-2xl sm:text-3xl font-bold uppercase tracking-wider">
            APEX ATHLETICS
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.14em] font-bold text-[#171717]/75">
          <a href="/sports#catalog" className="hover:text-[#C95C28]">Gear</a>
          <a href="/sports#advisor" className="hover:text-[#C95C28]">Gear Advisor</a>
          <a href="/sports#size-guide" className="hover:text-[#C95C28]">Size Guide</a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => openDrawer("sports", "wishlist")}
            className="relative rounded-full p-2.5 hover:bg-black/5 transition-colors"
            aria-label="Sports Wishlist"
          >
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#C95C28] text-[10px] font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            onClick={() => openDrawer("sports", "cart")}
            className="inline-flex items-center gap-2 rounded-full bg-[#C95C28] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#B04D1F]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Bag ({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
