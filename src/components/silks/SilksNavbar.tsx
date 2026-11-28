"use client";

import Link from "next/link";
import { ArrowLeft, Heart, ShoppingBag } from "lucide-react";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { DemoToolbar } from "@/components/shared/DemoToolbar";

export function SilksNavbar() {
  const { carts, wishlists, openDrawer } = useEcommerceStore();
  const cartCount = (carts.silks || []).reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = (wishlists.silks || []).length;

  return (
    <header className="sticky top-0 z-40 border-b border-[#B08D57]/30 bg-[#FAF6ED]/95 backdrop-blur-md text-[#292524] font-[var(--font-manrope)]">
      <DemoToolbar currentStore="silks" />
      <div className="bg-[#651C32] text-[#FAF6ED] text-[11px] py-1.5 px-4 text-center tracking-[0.16em] uppercase">
        Silk Mark Certified Handlooms • Insured Express Worldwide Shipping (Demo)
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#B08D57]/40 px-3 py-1 text-xs font-medium text-[#651C32] sm:hidden"
          >
            <ArrowLeft className="h-3 w-3" />
          </Link>

          <Link href="/silks">
            <span className="font-[var(--font-cormorant)] text-2xl sm:text-3xl font-semibold tracking-wide text-[#651C32]">
              THANGA WEAVES
            </span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.14em] font-medium text-[#292524]/80">
          <a href="/silks#collections" className="hover:text-[#651C32] transition-colors">
            Collections
          </a>
          <a href="/silks#catalog" className="hover:text-[#651C32] transition-colors">
            Catalog
          </a>
          <a href="/silks#heritage" className="hover:text-[#651C32] transition-colors">
            Heritage
          </a>
          <a href="/silks#appointment" className="hover:text-[#651C32] transition-colors">
            Virtual Salon
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => openDrawer("silks", "wishlist")}
            className="relative rounded-full p-2.5 hover:bg-[#B08D57]/15 transition-colors"
            aria-label="Open Silk Wishlist"
          >
            <Heart className="h-5 w-5 text-[#651C32]" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#B08D57] text-[10px] font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            onClick={() => openDrawer("silks", "cart")}
            className="inline-flex items-center gap-2 rounded-full bg-[#651C32] px-4 py-2 text-xs font-medium tracking-wider uppercase text-[#FAF6ED] hover:bg-[#4E1426] transition-colors"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Bag ({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
