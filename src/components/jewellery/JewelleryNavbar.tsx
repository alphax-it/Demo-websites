"use client";

import Link from "next/link";
import { Calendar, Heart, ShoppingBag } from "lucide-react";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { DemoToolbar } from "@/components/shared/DemoToolbar";
import { SAMPLE_GOLD_RATES } from "@/data/jewellery";
import { formatPrice } from "@/lib/format";

export function JewelleryNavbar() {
  const { carts, wishlists, openDrawer } = useEcommerceStore();
  const cartCount = (carts.jewellery || []).reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = (wishlists.jewellery || []).length;

  return (
    <header className="sticky top-0 z-40 border-b border-[#C5A46D]/30 bg-[#FAF7F0]/95 backdrop-blur-md text-[#242424] font-[var(--font-jost)]">
      <DemoToolbar currentStore="jewellery" />
      <div className="bg-[#123C32] text-[#FAF7F0] text-[11px] py-1.5 px-4 text-center tracking-[0.12em]">
        Sample Demo Rate (Illustrative Only): 22K {formatPrice(SAMPLE_GOLD_RATES.rate22kPerGram)}/g • 18K {formatPrice(SAMPLE_GOLD_RATES.rate18kPerGram)}/g • Silver {formatPrice(SAMPLE_GOLD_RATES.rateSilverPerGram)}/g
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        <Link href="/jewellery">
          <span className="font-[var(--font-bodoni)] text-2xl sm:text-3xl font-semibold tracking-wider text-[#123C32]">
            AURELIA JEWELS
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.16em] font-medium text-[#242424]/80">
          <a href="/jewellery#catalog" className="hover:text-[#123C32]">Collections</a>
          <a href="/jewellery#bridal" className="hover:text-[#123C32]">Bridal</a>
          <a href="/jewellery#appointment" className="hover:text-[#123C32]">Showroom</a>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="/jewellery#appointment"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#C5A46D]/60 px-3.5 py-1.5 text-xs font-medium text-[#123C32] hover:bg-[#C5A46D]/15"
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Book Visit</span>
          </a>

          <button
            onClick={() => openDrawer("jewellery", "wishlist")}
            className="relative rounded-full p-2.5 hover:bg-[#EFE9DC] transition-colors"
            aria-label="Jewellery Wishlist"
          >
            <Heart className="h-5 w-5 text-[#123C32]" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#C5A46D] text-[10px] font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            onClick={() => openDrawer("jewellery", "cart")}
            className="inline-flex items-center gap-2 rounded-full bg-[#123C32] px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#FAF7F0] hover:bg-[#0D2B24]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Bag ({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
