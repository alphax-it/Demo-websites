"use client";

import Link from "next/link";
import { ArrowLeft, Heart, ShoppingBag } from "lucide-react";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { DemoToolbar } from "@/components/shared/DemoToolbar";

export function CakesNavbar() {
  const { carts, wishlists, openDrawer } = useEcommerceStore();
  const cartCount = (carts.cakes || []).reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = (wishlists.cakes || []).length;

  return (
    <header className="sticky top-0 z-40 border-b border-[#D9A5A5]/30 bg-[#FFF8F0]/95 backdrop-blur-md text-[#482C24] font-[var(--font-dm-sans)]">
      <DemoToolbar currentStore="cakes" />
      <div className="bg-[#482C24] text-[#FFF8F0] text-[11px] py-1.5 px-4 text-center tracking-wide">
        Handcrafted daily in small batches • Complimentary chilled delivery on orders above ₹2,000 (Demo)
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#482C24]/15 bg-[#EDE0D4]/60 px-3 py-1 text-xs font-medium text-[#482C24] hover:bg-[#EDE0D4] transition-colors sm:hidden"
          >
            <ArrowLeft className="h-3 w-3" />
          </Link>

          <Link href="/cakes">
            <span className="font-[var(--font-playfair)] text-2xl font-semibold tracking-tight text-[#482C24]">
              The Velvet Oven
            </span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#482C24]/80">
          <a href="/cakes#occasions" className="hover:text-[#482C24] transition-colors">
            Occasions
          </a>
          <a href="/cakes#bestsellers" className="hover:text-[#482C24] transition-colors">
            Menu
          </a>
          <a href="/cakes#builder" className="hover:text-[#482C24] transition-colors">
            Custom Builder
          </a>
          <a href="/cakes#seasonal" className="hover:text-[#482C24] transition-colors">
            Seasonal
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => openDrawer("cakes", "wishlist")}
            className="relative rounded-full p-2.5 hover:bg-[#EDE0D4]/70 transition-colors"
            aria-label="Open Cake Wishlist"
          >
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#D9A5A5] text-[10px] font-bold text-[#482C24]">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            onClick={() => openDrawer("cakes", "cart")}
            className="inline-flex items-center gap-2 rounded-full bg-[#482C24] px-4 py-2 text-xs sm:text-sm font-medium text-[#FFF8F0] hover:bg-[#3A221B] transition-colors"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Bag ({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
