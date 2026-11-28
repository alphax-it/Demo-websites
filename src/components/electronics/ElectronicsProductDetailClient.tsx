"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Heart, ShieldCheck, ShoppingBag, Star, Zap } from "lucide-react";
import type { ElectronicsProduct } from "@/types/store";
import { ELECTRONICS_PRODUCTS } from "@/data/electronics";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { formatPrice } from "@/lib/format";
import { ElectronicsNavbar } from "@/components/electronics/ElectronicsNavbar";
import { RecentlyViewedSection } from "@/components/shared/RecentlyViewedSection";
import { AlphaXFooter } from "@/components/shared/AlphaXFooter";

export function ElectronicsProductDetailClient({ product }: { product: ElectronicsProduct }) {
  const { addToCart, toggleWishlist, isWishlisted, openDrawer, trackRecentlyViewed } =
    useEcommerceStore();

  const [selectedImg, setSelectedImg] = useState(0);
  const [storageIdx, setStorageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colorVariants[0].name);

  useEffect(() => {
    trackRecentlyViewed({
      storeId: "electronics",
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.price,
      category: product.category,
    });
  }, [product, trackRecentlyViewed]);

  const storageObj = product.storageOptions[storageIdx];
  const finalPrice = product.price + storageObj.delta;
  const wishlisted = isWishlisted("electronics", product.id);
  const related = ELECTRONICS_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const handleAdd = (goCheckout = false) => {
    addToCart({
      storeId: "electronics",
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      unitPrice: finalPrice,
      quantity: 1,
      options: {
        Configuration: storageObj.label,
        Color: selectedColor,
      },
    });
    openDrawer("electronics", goCheckout ? "checkout" : "cart");
  };

  return (
    <div className="min-h-screen bg-white text-[#181818] font-[var(--font-inter)]">
      <ElectronicsNavbar />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <Link
          href="/electronics"
          className="inline-flex items-center gap-2 text-xs font-medium text-neutral-500 hover:text-[#3158D4] mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Volt Studio
        </Link>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#181818]/12 bg-[#E9EBEF]/45">
              <Image src={product.images[selectedImg]} alt={product.name} fill className="object-cover" />
            </div>
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImg(i)}
                  className={`relative h-20 w-24 overflow-hidden rounded-xl border-2 ${
                    selectedImg === i ? "border-[#3158D4]" : "border-transparent opacity-65"
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-[#3158D4] uppercase tracking-wider">{product.brand} • {product.category}</span>
              <span className="inline-flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-[#3158D4] text-[#3158D4]" />
                {product.rating} ({product.reviewCount} sample ratings)
              </span>
            </div>

            <h1 className="mt-2 font-[var(--font-space)] text-3xl sm:text-4xl font-bold">
              {product.name}
            </h1>
            <p className="mt-3 text-2xl font-bold text-[#3158D4]">{formatPrice(finalPrice)}</p>
            <p className="mt-3 text-sm text-neutral-600 leading-relaxed">{product.description}</p>

            {/* Storage & Color */}
            <div className="mt-6">
              <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                Storage / Edition
              </label>
              <div className="flex flex-wrap gap-2">
                {product.storageOptions.map((s, idx) => (
                  <button
                    key={s.label}
                    onClick={() => setStorageIdx(idx)}
                    className={`rounded-xl border px-4 py-2 text-xs font-semibold ${
                      storageIdx === idx
                        ? "border-[#3158D4] bg-[#3158D4] text-white"
                        : "border-neutral-200 bg-white"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                Finish: {selectedColor}
              </label>
              <div className="flex gap-2.5">
                {product.colorVariants.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c.name)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs ${
                      selectedColor === c.name ? "border-[#3158D4] bg-[#E9EBEF]" : "border-neutral-200"
                    }`}
                  >
                    <span className="h-3 w-3 rounded-full border border-black/20" style={{ backgroundColor: c.hex }} />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Technical Specs */}
            <div className="mt-7 rounded-2xl border border-[#181818]/12 bg-[#E9EBEF]/45 p-5 space-y-2.5 text-xs">
              <p className="font-[var(--font-space)] text-sm font-bold mb-2">Technical Specifications</p>
              <div className="flex justify-between"><span className="text-neutral-500">Processor</span><span className="font-medium">{product.specs.processor}</span></div>
              <div className="flex justify-between"><span className="text-neutral-500">Display</span><span className="font-medium">{product.specs.display}</span></div>
              <div className="flex justify-between"><span className="text-neutral-500">Memory</span><span className="font-medium">{product.ram}</span></div>
              <div className="flex justify-between"><span className="text-neutral-500">Battery</span><span className="font-medium">{product.specs.battery}</span></div>
              <div className="flex justify-between"><span className="text-neutral-500">Connectivity</span><span className="font-medium">{product.specs.connectivity}</span></div>
              <div className="flex justify-between"><span className="text-neutral-500">Weight</span><span className="font-medium">{product.specs.weight}</span></div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-neutral-600">
              <ShieldCheck className="h-4 w-4 text-[#3158D4]" />
              <span>{product.warranty} • {product.inStock ? "In Stock" : "Backorder"}</span>
            </div>

            <div className="mt-7 flex gap-3">
              <button
                onClick={() => handleAdd(false)}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#181818] px-6 py-3.5 text-xs uppercase tracking-wider font-semibold text-white hover:bg-neutral-800"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Add to Bag</span>
              </button>
              <button
                onClick={() => handleAdd(true)}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#3158D4] px-6 py-3.5 text-xs uppercase tracking-wider font-semibold text-white hover:bg-[#2546B0]"
              >
                <Zap className="h-4 w-4" />
                <span>Buy Now</span>
              </button>
              <button
                onClick={() =>
                  toggleWishlist({
                    storeId: "electronics",
                    productId: product.id,
                    slug: product.slug,
                    name: product.name,
                    image: product.images[0],
                    price: product.price,
                    category: product.category,
                  })
                }
                className="rounded-full border border-neutral-300 p-3.5"
                aria-label="Toggle wishlist"
              >
                <Heart className={`h-5 w-5 ${wishlisted ? "fill-[#3158D4] text-[#3158D4]" : ""}`} />
              </button>
            </div>
          </div>
        </div>

        <section className="mt-20 border-t border-[#181818]/10 pt-12">
          <h2 className="font-[var(--font-space)] text-2xl font-bold mb-6">Compatible Gear</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.id}
                href={`/electronics/product/${r.slug}`}
                className="rounded-2xl border border-[#181818]/12 bg-white p-4 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl mb-3">
                  <Image src={r.images[0]} alt={r.name} fill className="object-cover" />
                </div>
                <p className="font-[var(--font-space)] text-base font-bold">{r.name}</p>
                <p className="text-sm font-bold text-[#3158D4] mt-1">{formatPrice(r.price)}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <RecentlyViewedSection
        storeId="electronics"
        excludeProductId={product.id}
        headingClass="font-[var(--font-space)] text-2xl font-bold"
        cardClass="rounded-2xl border border-[#181818]/12 bg-white p-3"
      />
      <AlphaXFooter storeName="Volt Studio" className="bg-[#181818] text-white" />
    </div>
  );
}
