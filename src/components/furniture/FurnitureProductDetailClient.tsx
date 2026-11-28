"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Heart, Ruler, ShoppingBag, Truck } from "lucide-react";
import type { FurnitureProduct } from "@/types/store";
import { FURNITURE_PRODUCTS } from "@/data/furniture";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { formatPrice } from "@/lib/format";
import { FurnitureNavbar } from "@/components/furniture/FurnitureNavbar";
import { RecentlyViewedSection } from "@/components/shared/RecentlyViewedSection";
import { AlphaXFooter } from "@/components/shared/AlphaXFooter";

export function FurnitureProductDetailClient({ product }: { product: FurnitureProduct }) {
  const { addToCart, toggleWishlist, isWishlisted, openDrawer, trackRecentlyViewed } =
    useEcommerceStore();

  const [selectedImg, setSelectedImg] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState(product.finishes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colorVariants[0].name);
  const [unit, setUnit] = useState<"cm" | "in">("cm");

  useEffect(() => {
    trackRecentlyViewed({
      storeId: "furniture",
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.price,
      category: product.category,
    });
  }, [product, trackRecentlyViewed]);

  const wishlisted = isWishlisted("furniture", product.id);
  const related = FURNITURE_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);
  const fmtDim = (cm: number) => (unit === "cm" ? `${cm} cm` : `${(cm / 2.54).toFixed(1)} in`);

  const handleAdd = () => {
    addToCart({
      storeId: "furniture",
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      unitPrice: product.price,
      quantity: 1,
      options: {
        Finish: selectedFinish,
        Color: selectedColor,
        Dimensions: `${product.dimensions.widthCm}×${product.dimensions.depthCm}×${product.dimensions.heightCm} cm`,
      },
    });
    openDrawer("furniture", "cart");
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#3A2B23] font-[var(--font-inter)]">
      <FurnitureNavbar />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <Link
          href="/furniture"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#604638]/75 hover:text-[#604638] mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Oak &amp; Origin
        </Link>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#604638]/15 bg-[#E8DFD1]/30">
              <Image
                src={product.images[selectedImg]}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImg(i)}
                  className={`relative h-20 w-24 overflow-hidden rounded-xl border-2 ${
                    selectedImg === i ? "border-[#604638]" : "border-transparent opacity-65"
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#747C59] font-semibold">
              {product.room} • {product.material}
            </p>
            <h1 className="mt-2 font-[var(--font-cormorant)] text-4xl font-semibold text-[#604638]">
              {product.name}
            </h1>
            <p className="mt-3 text-2xl font-bold">{formatPrice(product.price)}</p>
            <p className="mt-4 text-sm text-[#604638]/80 leading-relaxed">{product.description}</p>

            {/* Finish & Color */}
            <div className="mt-6">
              <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                Timber / Surface Finish
              </label>
              <div className="flex flex-wrap gap-2">
                {product.finishes.map((f) => (
                  <button
                    key={f}
                    onClick={() => setSelectedFinish(f)}
                    className={`rounded-full px-4 py-2 text-xs font-medium ${
                      selectedFinish === f
                        ? "bg-[#604638] text-[#FAF8F4]"
                        : "border border-[#604638]/25 bg-white"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                Color Variant: {selectedColor}
              </label>
              <div className="flex gap-2.5">
                {product.colorVariants.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c.name)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs ${
                      selectedColor === c.name
                        ? "border-[#604638] bg-[#E8DFD1]"
                        : "border-[#604638]/20 bg-white"
                    }`}
                  >
                    <span className="h-3 w-3 rounded-full border border-black/15" style={{ backgroundColor: c.hex }} />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Dimension Guide */}
            <div className="mt-7 rounded-2xl border border-[#604638]/20 bg-white p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#604638]">
                  <Ruler className="h-4 w-4" />
                  Interactive Dimension Guide
                </span>
                <div className="inline-flex rounded-full bg-[#E8DFD1] p-0.5 text-[11px] font-semibold">
                  <button
                    onClick={() => setUnit("cm")}
                    className={`rounded-full px-2.5 py-0.5 ${unit === "cm" ? "bg-[#604638] text-white" : ""}`}
                  >
                    cm
                  </button>
                  <button
                    onClick={() => setUnit("in")}
                    className={`rounded-full px-2.5 py-0.5 ${unit === "in" ? "bg-[#604638] text-white" : ""}`}
                  >
                    inches
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl bg-[#FAF8F4] p-3">
                  <p className="text-[11px] text-[#604638]/65">Width</p>
                  <p className="text-sm font-bold">{fmtDim(product.dimensions.widthCm)}</p>
                </div>
                <div className="rounded-xl bg-[#FAF8F4] p-3">
                  <p className="text-[11px] text-[#604638]/65">Depth</p>
                  <p className="text-sm font-bold">{fmtDim(product.dimensions.depthCm)}</p>
                </div>
                <div className="rounded-xl bg-[#FAF8F4] p-3">
                  <p className="text-[11px] text-[#604638]/65">Height</p>
                  <p className="text-sm font-bold">{fmtDim(product.dimensions.heightCm)}</p>
                </div>
              </div>
              <div className="mt-4 space-y-1.5 text-xs text-[#604638]/80">
                <p><span className="font-semibold">Assembly:</span> {product.assemblyInfo}</p>
                <p><span className="font-semibold">Care:</span> {product.careInstructions}</p>
                <p className="inline-flex items-center gap-1.5 text-[#747C59] font-medium">
                  <Truck className="h-3.5 w-3.5" /> Est. Delivery: {product.estimatedDelivery}
                </p>
              </div>
            </div>

            <div className="mt-7 flex gap-3">
              <button
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#604638] px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#FAF8F4] hover:bg-[#4A362B]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Add to Bag</span>
              </button>
              <button
                onClick={() =>
                  toggleWishlist({
                    storeId: "furniture",
                    productId: product.id,
                    slug: product.slug,
                    name: product.name,
                    image: product.images[0],
                    price: product.price,
                    category: product.category,
                  })
                }
                className="rounded-full border border-[#604638]/30 p-3.5"
                aria-label="Toggle wishlist"
              >
                <Heart className={`h-5 w-5 ${wishlisted ? "fill-[#747C59] text-[#747C59]" : ""}`} />
              </button>
            </div>
          </div>
        </div>

        <section className="mt-20 border-t border-[#604638]/15 pt-12">
          <h2 className="font-[var(--font-cormorant)] text-3xl font-semibold text-[#604638] mb-6">
            Complementary Pieces
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.id}
                href={`/furniture/product/${r.slug}`}
                className="rounded-2xl border border-[#604638]/15 bg-white p-4 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl mb-3">
                  <Image src={r.images[0]} alt={r.name} fill className="object-cover" />
                </div>
                <p className="font-[var(--font-cormorant)] text-xl font-semibold">{r.name}</p>
                <p className="text-sm font-bold text-[#604638] mt-1">{formatPrice(r.price)}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <RecentlyViewedSection
        storeId="furniture"
        excludeProductId={product.id}
        headingClass="font-[var(--font-cormorant)] text-3xl font-semibold text-[#604638]"
        cardClass="rounded-2xl border border-[#604638]/15 bg-white p-3"
      />
      <AlphaXFooter storeName="Oak & Origin" className="bg-[#604638] text-[#FAF8F4]" />
    </div>
  );
}
