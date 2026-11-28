"use client";

import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { DemoToolbar } from "@/components/shared/DemoToolbar";

export function FurnitureNavbar() {
  const { carts, wishlists, openDrawer } = useEcommerceStore();
  const cartCount = (carts.furniture || []).reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = (wishlists.furniture || []).length;

  return (
    <header className="sticky top-0 z-40 border-b border-[#604638]/15 bg-[#FAF8F4]/95 backdrop-blur-md text-[#3A2B23] font-[var(--font-inter)]">
      <DemoToolbar currentStore="furniture" />
      <div className="bg-[#604638] text-[#FAF8F4] text-[11px] py-1.5 px-4 text-center tracking-wide">
        Complimentary white-glove delivery &amp; in-room assembly (Demo)
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        <Link href="/furniture">
          <span className="font-[var(--font-cormorant)] text-2xl sm:text-3xl font-semibold tracking-wide text-[#604638]">
            OAK &amp; ORIGIN
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.14em] font-medium text-[#604638]/80">
          <a href="/furniture#rooms" className="hover:text-[#604638]">Rooms</a>
          <a href="/furniture#catalog" className="hover:text-[#604638]">Catalog</a>
          <a href="/furniture#designer" className="hover:text-[#604638]">Designer Edit</a>
          <a href="/furniture#custom-studio" className="hover:text-[#604638]">Bespoke</a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => openDrawer("furniture", "wishlist")}
            className="relative rounded-full p-2.5 hover:bg-[#E8DFD1]/70 transition-colors"
            aria-label="Furniture Wishlist"
          >
            <Heart className="h-5 w-5 text-[#604638]" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#747C59] text-[10px] font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </button>
          <button
            onClick={() => openDrawer("furniture", "cart")}
            className="inline-flex items-center gap-2 rounded-full bg-[#604638] px-4 py-2 text-xs font-medium text-[#FAF8F4] hover:bg-[#4A362B] transition-colors"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Bag ({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
