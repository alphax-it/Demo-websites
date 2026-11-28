"use client";

import Link from "next/link";
import { ArrowLeft, Heart, ShoppingBag } from "lucide-react";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { DemoToolbar } from "@/components/shared/DemoToolbar";

export function GiftsNavbar() {
  const { carts, wishlists, openDrawer } = useEcommerceStore();
  const cartCount = (carts.gifts || []).reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = (wishlists.gifts || []).length;

  return (
    <header className="sticky top-0 z-40 border-b border-[#EBC5B5]/50 bg-[#FFFCF7]/95 backdrop-blur-md text-[#49354F] font-[var(--font-jakarta)]">
      <DemoToolbar currentStore="gifts" />
      <div className="bg-[#49354F] text-[#FFFCF7] text-[11px] py-1.5 px-4 text-center tracking-wide">
        Complimentary wax-sealed greeting card &amp; ribbon wrapping with every order (Demo)
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#49354F]/15 bg-[#E9E2F5]/60 px-3 py-1 text-xs font-medium text-[#49354F] sm:hidden"
          >
            <ArrowLeft className="h-3 w-3" />
          </Link>

          <Link href="/gifts">
            <span className="font-[var(--font-fraunces)] text-2xl font-semibold tracking-tight text-[#49354F]">
              The Gift Story
            </span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#49354F]/75">
          <a href="/gifts#shop" className="hover:text-[#49354F] transition-colors">
            Personalized
          </a>
          <a href="/gifts#hampers" className="hover:text-[#49354F] transition-colors">
            Hampers
          </a>
          <a href="/gifts#hamper-builder" className="hover:text-[#49354F] transition-colors">
            Build a Box
          </a>
          <a href="/gifts#gallery" className="hover:text-[#49354F] transition-colors">
            Inspiration
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => openDrawer("gifts", "wishlist")}
            className="relative rounded-full p-2.5 hover:bg-[#E9E2F5]/70 transition-colors"
            aria-label="Open Gift Wishlist"
          >
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#EBC5B5] text-[10px] font-bold text-[#49354F]">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            onClick={() => openDrawer("gifts", "cart")}
            className="inline-flex items-center gap-2 rounded-full bg-[#49354F] px-4 py-2 text-xs sm:text-sm font-medium text-[#FFFCF7] hover:bg-[#38273D] transition-colors"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Bag ({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
