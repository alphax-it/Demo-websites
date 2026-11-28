"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import type { SportsProduct } from "@/types/store";
import { SPORTS_PRODUCTS } from "@/data/sports";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { formatPrice } from "@/lib/format";
import { SportsNavbar } from "@/components/sports/SportsNavbar";
import { RecentlyViewedSection } from "@/components/shared/RecentlyViewedSection";
import { AlphaXFooter } from "@/components/shared/AlphaXFooter";

export function SportsProductDetailClient({ product }: { product: SportsProduct }) {
  const { addToCart, toggleWishlist, isWishlisted, openDrawer, trackRecentlyViewed } =
    useEcommerceStore();

  const [selectedImg, setSelectedImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colorVariants[0].name);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    trackRecentlyViewed({
      storeId: "sports",
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.price,
      category: product.category,
    });
  }, [product, trackRecentlyViewed]);

  const wishlisted = isWishlisted("sports", product.id);
  const related = SPORTS_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const handleAdd = () => {
    addToCart({
      storeId: "sports",
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      unitPrice: product.price,
      quantity,
      options: {
        Size: selectedSize,
        Color: selectedColor,
        "Skill Level": product.skillLevel,
      },
    });
    openDrawer("sports", "cart");
  };

  return (
    <div className="min-h-screen bg-[#F5F4EF] text-[#171717] font-[var(--font-inter)]">
      <SportsNavbar />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <Link
          href="/sports"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#777777] hover:text-[#C95C28] mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Apex Athletics
        </Link>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#171717]/12 bg-white">
              <Image src={product.images[selectedImg]} alt={product.name} fill className="object-cover" />
            </div>
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImg(i)}
                  className={`relative h-20 w-24 overflow-hidden rounded-xl border-2 ${
                    selectedImg === i ? "border-[#C95C28]" : "border-transparent opacity-65"
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C95C28]">
              {product.brand} • {product.category} • {product.skillLevel} Level
            </p>
            <h1 className="mt-2 font-[var(--font-barlow)] text-4xl sm:text-5xl font-bold uppercase">
              {product.name}
            </h1>
            <p className="mt-3 text-2xl font-bold">{formatPrice(product.price)}</p>
            <p className="mt-4 text-sm text-[#777777] leading-relaxed">{product.description}</p>

            {/* Size & Color */}
            <div className="mt-6">
              <label className="block text-xs font-bold uppercase tracking-wider mb-2">
                Select Size / Spec
              </label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`rounded-xl border px-4 py-2 text-xs font-bold ${
                      selectedSize === s
                        ? "border-[#171717] bg-[#171717] text-white"
                        : "border-[#171717]/20 bg-white"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <label className="block text-xs font-bold uppercase tracking-wider mb-2">
                Colorway: {selectedColor}
              </label>
              <div className="flex gap-2.5">
                {product.colorVariants.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c.name)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                      selectedColor === c.name ? "border-[#C95C28] bg-white" : "border-black/15"
                    }`}
                  >
                    <span className="h-3 w-3 rounded-full border border-black/15" style={{ backgroundColor: c.hex }} />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Performance & Material Specs */}
            <div className="mt-7 rounded-2xl border border-[#171717]/12 bg-white p-5 space-y-2.5 text-xs">
              <div className="flex justify-between"><span className="text-[#777777]">Material</span><span className="font-semibold">{product.materialSpec}</span></div>
              <div className="flex justify-between"><span className="text-[#777777]">Equipment Weight</span><span className="font-semibold">{product.equipmentWeight}</span></div>
              <div className="flex justify-between"><span className="text-[#777777]">Recommended For</span><span className="font-semibold">{product.skillLevel} Athletes ({product.gender})</span></div>
              <div className="pt-2 flex flex-wrap gap-1.5">
                {product.performanceFeatures.map((pf) => (
                  <span key={pf} className="rounded bg-[#F5F4EF] px-2.5 py-1 font-semibold">
                    {pf}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-[#171717]/20 bg-white">
                <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="p-3" aria-label="Decrease">
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="px-4 text-sm font-bold">{quantity}</span>
                <button onClick={() => setQuantity((q) => q + 1)} className="p-3" aria-label="Increase">
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <button
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#C95C28] px-6 py-3.5 text-xs uppercase tracking-wider font-bold text-white hover:bg-[#B04D1F]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Add to Bag • {formatPrice(product.price * quantity)}</span>
              </button>
              <button
                onClick={() =>
                  toggleWishlist({
                    storeId: "sports",
                    productId: product.id,
                    slug: product.slug,
                    name: product.name,
                    image: product.images[0],
                    price: product.price,
                    category: product.category,
                  })
                }
                className="rounded-full border border-[#171717]/20 bg-white p-3.5"
                aria-label="Toggle wishlist"
              >
                <Heart className={`h-5 w-5 ${wishlisted ? "fill-[#C95C28] text-[#C95C28]" : ""}`} />
              </button>
            </div>
          </div>
        </div>

        <section className="mt-20 border-t border-[#171717]/12 pt-12">
          <h2 className="font-[var(--font-barlow)] text-3xl font-bold uppercase mb-6">
            Complete Your Kit
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.id}
                href={`/sports/product/${r.slug}`}
                className="rounded-2xl border border-[#171717]/12 bg-white p-4 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl mb-3">
                  <Image src={r.images[0]} alt={r.name} fill className="object-cover" />
                </div>
                <p className="font-[var(--font-barlow)] text-xl font-bold uppercase">{r.name}</p>
                <p className="text-sm font-bold text-[#C95C28] mt-1">{formatPrice(r.price)}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <RecentlyViewedSection
        storeId="sports"
        excludeProductId={product.id}
        headingClass="font-[var(--font-barlow)] text-3xl font-bold uppercase"
        cardClass="rounded-2xl border border-[#171717]/12 bg-white p-3"
      />
      <AlphaXFooter storeName="Apex Athletics" className="bg-[#171717] text-[#F5F4EF]" />
    </div>
  );
}
