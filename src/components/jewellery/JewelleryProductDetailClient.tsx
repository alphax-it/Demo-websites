"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Heart, ShieldCheck, ShoppingBag, ZoomIn } from "lucide-react";
import type { JewelleryProduct } from "@/types/store";
import { JEWELLERY_PRODUCTS, SAMPLE_GOLD_RATES } from "@/data/jewellery";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { formatPrice } from "@/lib/format";
import { JewelleryNavbar } from "@/components/jewellery/JewelleryNavbar";
import { RecentlyViewedSection } from "@/components/shared/RecentlyViewedSection";
import { AlphaXFooter } from "@/components/shared/AlphaXFooter";

export function JewelleryProductDetailClient({ product }: { product: JewelleryProduct }) {
  const { addToCart, toggleWishlist, isWishlisted, openDrawer, trackRecentlyViewed, pushToast } =
    useEcommerceStore();

  const [selectedImg, setSelectedImg] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

  useEffect(() => {
    trackRecentlyViewed({
      storeId: "jewellery",
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.price,
      category: product.category,
    });
  }, [product, trackRecentlyViewed]);

  const wishlisted = isWishlisted("jewellery", product.id);
  const related = JEWELLERY_PRODUCTS.filter((j) => j.id !== product.id).slice(0, 3);

  // Illustrative price breakdown
  const metalBase = Math.round(product.price * 0.78);
  const makingFee = Math.round(product.price * (product.makingChargePercent / 100));
  const stoneEst = Math.max(0, product.price - metalBase - makingFee);

  const handleAdd = () => {
    addToCart({
      storeId: "jewellery",
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      unitPrice: product.price,
      quantity: 1,
      options: {
        Metal: `${product.metalType} (${product.purity})`,
        Size: selectedSize,
        Weight: `${product.weightGrams} g`,
      },
    });
    openDrawer("jewellery", "cart");
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#242424] font-[var(--font-jost)]">
      <JewelleryNavbar />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <Link
          href="/jewellery"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#123C32]/80 hover:text-[#123C32] mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Aurelia Jewels
        </Link>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-4">
            <div
              onClick={() => setZoomed((z) => !z)}
              className="relative aspect-square cursor-zoom-in overflow-hidden rounded-2xl border border-[#C5A46D]/40 bg-[#EFE9DC]"
            >
              <Image
                src={product.images[selectedImg]}
                alt={product.name}
                fill
                className={`object-cover transition-transform duration-500 ${zoomed ? "scale-150" : "scale-100"}`}
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#FAF7F0]/95 px-3 py-1.5 text-xs font-medium text-[#123C32]">
                <ZoomIn className="h-3.5 w-3.5" />
                {zoomed ? "Reset Zoom" : "Inspect Craft"}
              </span>
            </div>
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setSelectedImg(i);
                    setZoomed(false);
                  }}
                  className={`relative h-20 w-20 overflow-hidden rounded-xl border-2 ${
                    selectedImg === i ? "border-[#123C32]" : "border-transparent opacity-65"
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C5A46D] font-semibold">
              {product.metalType} • {product.purity}
            </p>
            <h1 className="mt-2 font-[var(--font-bodoni)] text-4xl font-semibold text-[#123C32]">
              {product.name}
            </h1>
            <p className="mt-3 text-2xl font-bold">{formatPrice(product.price)}</p>
            <p className="mt-4 text-sm text-[#242424]/80 leading-relaxed">{product.description}</p>

            {/* Size Selection */}
            <div className="mt-6">
              <label className="block text-xs uppercase tracking-wider font-semibold mb-2">
                Select Size / Length
              </label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`rounded-full px-4 py-2 text-xs font-medium ${
                      selectedSize === s
                        ? "bg-[#123C32] text-[#FAF7F0]"
                        : "border border-[#C5A46D]/45 bg-white"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Specs & Illustrative Price Breakdown */}
            <div className="mt-7 rounded-2xl border border-[#C5A46D]/35 bg-white p-5 space-y-2.5 text-xs">
              <div className="flex justify-between border-b border-[#C5A46D]/15 pb-2">
                <span className="font-semibold text-[#123C32]">Weight &amp; Purity</span>
                <span>{product.weightGrams} g • {product.purity}</span>
              </div>
              <div className="flex justify-between border-b border-[#C5A46D]/15 pb-2">
                <span className="font-semibold text-[#123C32]">Stone Details</span>
                <span>{product.stoneDetails}</span>
              </div>
              <div className="flex justify-between border-b border-[#C5A46D]/15 pb-2">
                <span className="font-semibold text-[#123C32]">Sample Certification</span>
                <span>{product.certificationNote}</span>
              </div>

              <div className="pt-2">
                <p className="font-semibold text-[#123C32] mb-1.5">
                  Illustrative Price Breakdown (Demo Only)
                </p>
                <div className="flex justify-between text-[#242424]/75">
                  <span>Estimated Metal Value</span>
                  <span>{formatPrice(metalBase)}</span>
                </div>
                <div className="flex justify-between text-[#242424]/75">
                  <span>Making Charges ({product.makingChargePercent}%)</span>
                  <span>{formatPrice(makingFee)}</span>
                </div>
                <div className="flex justify-between text-[#242424]/75">
                  <span>Gemstone &amp; Setting Est.</span>
                  <span>{formatPrice(stoneEst)}</span>
                </div>
                <p className="mt-2 text-[11px] italic text-[#242424]/60">
                  {SAMPLE_GOLD_RATES.disclaimer}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-[#242424]/70">
              <ShieldCheck className="h-4 w-4 text-[#C5A46D]" />
              <span>Demo certification &amp; insured vault delivery</span>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#123C32] px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#FAF7F0] hover:bg-[#0D2B24]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Add to Bag</span>
              </button>
              <button
                onClick={() =>
                  pushToast({
                    storeId: "jewellery",
                    title: "Product Enquiry Logged (Demo)",
                    description: `Our jeweller team noted your interest in ${product.name}.`,
                  })
                }
                className="rounded-full border border-[#123C32]/30 px-5 py-3.5 text-xs font-semibold text-[#123C32]"
              >
                Enquire
              </button>
              <button
                onClick={() =>
                  toggleWishlist({
                    storeId: "jewellery",
                    productId: product.id,
                    slug: product.slug,
                    name: product.name,
                    image: product.images[0],
                    price: product.price,
                    category: product.category,
                  })
                }
                className="rounded-full border border-[#C5A46D]/50 p-3.5"
                aria-label="Toggle wishlist"
              >
                <Heart className={`h-5 w-5 ${wishlisted ? "fill-[#C5A46D] text-[#123C32]" : ""}`} />
              </button>
            </div>
          </div>
        </div>

        <section className="mt-20 border-t border-[#C5A46D]/25 pt-12">
          <h2 className="font-[var(--font-bodoni)] text-3xl font-semibold text-[#123C32] mb-6">
            Related Pieces
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.id}
                href={`/jewellery/product/${r.slug}`}
                className="rounded-2xl border border-[#C5A46D]/30 bg-white p-4 hover:shadow-md"
              >
                <div className="relative aspect-square overflow-hidden rounded-xl mb-3">
                  <Image src={r.images[0]} alt={r.name} fill className="object-cover" />
                </div>
                <p className="font-[var(--font-bodoni)] text-xl font-semibold text-[#123C32]">{r.name}</p>
                <p className="text-sm font-bold mt-1">{formatPrice(r.price)}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <RecentlyViewedSection
        storeId="jewellery"
        excludeProductId={product.id}
        headingClass="font-[var(--font-bodoni)] text-3xl font-semibold text-[#123C32]"
        cardClass="rounded-2xl border border-[#C5A46D]/30 bg-white p-3"
      />
      <AlphaXFooter storeName="Aurelia Jewels" className="bg-[#123C32] text-[#FAF7F0]" />
    </div>
  );
}
