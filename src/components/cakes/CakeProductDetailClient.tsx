"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
  ZoomIn,
} from "lucide-react";
import type { CakeProduct } from "@/types/store";
import { CAKE_PRODUCTS } from "@/data/cakes";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { formatPrice } from "@/lib/format";
import { CakesNavbar } from "@/components/cakes/CakesNavbar";
import { RecentlyViewedSection } from "@/components/shared/RecentlyViewedSection";
import { AlphaXFooter } from "@/components/shared/AlphaXFooter";

export function CakeProductDetailClient({ product }: { product: CakeProduct }) {
  const { addToCart, toggleWishlist, isWishlisted, openDrawer, trackRecentlyViewed } =
    useEcommerceStore();

  useEffect(() => {
    trackRecentlyViewed({
      storeId: "cakes",
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.price,
      category: product.category,
    });
  }, [product, trackRecentlyViewed]);

  const [selectedImage, setSelectedImage] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [selectedFlavour, setSelectedFlavour] = useState(product.flavours[0]);
  const [selectedWeightIdx, setSelectedWeightIdx] = useState(0);
  const [eggless, setEggless] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [cakeMessage, setCakeMessage] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("2026-12-05");

  const weightObj = product.weights[selectedWeightIdx];
  const unitPrice = Math.round(product.price * weightObj.multiplier + (eggless ? 100 : 0));
  const wishlisted = isWishlisted("cakes", product.id);
  const related = CAKE_PRODUCTS.filter((c) => c.id !== product.id).slice(0, 3);

  const handleAdd = (goToCheckout = false) => {
    addToCart({
      storeId: "cakes",
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      unitPrice,
      quantity,
      options: {
        Flavour: selectedFlavour,
        Weight: weightObj.label,
        Dietary: eggless ? "100% Eggless" : "Classic",
        Message: cakeMessage || "None",
        Delivery: deliveryDate,
      },
    });
    openDrawer("cakes", goToCheckout ? "checkout" : "cart");
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0] text-[#482C24] font-[var(--font-dm-sans)]">
      <CakesNavbar />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <Link
          href="/cakes"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#482C24]/70 hover:text-[#482C24] mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to The Velvet Oven
        </Link>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Gallery & Zoom */}
          <div className="lg:col-span-6 space-y-4">
            <div
              onClick={() => setZoomed((z) => !z)}
              className="relative aspect-square cursor-zoom-in overflow-hidden rounded-[2rem] border border-[#D9A5A5]/40 bg-[#EDE0D4]/30"
            >
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className={`object-cover transition-transform duration-500 ${
                  zoomed ? "scale-150" : "scale-100"
                }`}
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#FFF8F0]/90 px-3 py-1.5 text-xs font-medium">
                <ZoomIn className="h-3.5 w-3.5" />
                {zoomed ? "Click to Reset" : "Click to Zoom"}
              </span>
            </div>

            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedImage(idx);
                    setZoomed(false);
                  }}
                  className={`relative h-20 w-20 overflow-hidden rounded-2xl border-2 transition-all ${
                    selectedImage === idx
                      ? "border-[#482C24]"
                      : "border-transparent opacity-65 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="lg:col-span-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#482C24]/65">
                {product.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium">
                <Star className="h-4 w-4 fill-[#D9A5A5] text-[#D9A5A5]" />
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            <h1 className="mt-2 font-[var(--font-playfair)] text-3xl sm:text-4xl font-semibold">
              {product.name}
            </h1>

            <p className="mt-3 text-2xl font-bold">{formatPrice(unitPrice)}</p>

            <p className="mt-4 text-sm text-[#482C24]/80 leading-relaxed">
              {product.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {product.ingredients.map((ing) => (
                <span
                  key={ing}
                  className="rounded-full bg-[#EDE0D4]/70 px-3 py-1 text-[11px] font-medium"
                >
                  {ing}
                </span>
              ))}
            </div>

            {/* Flavour */}
            <div className="mt-7">
              <label className="block text-xs font-semibold uppercase tracking-wider mb-2.5">
                Select Flavour
              </label>
              <div className="flex flex-wrap gap-2">
                {product.flavours.map((f) => (
                  <button
                    key={f}
                    onClick={() => setSelectedFlavour(f)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                      selectedFlavour === f
                        ? "bg-[#482C24] text-[#FFF8F0]"
                        : "border border-[#D9A5A5]/50 bg-white/70 hover:border-[#482C24]"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Weight */}
            <div className="mt-6">
              <label className="block text-xs font-semibold uppercase tracking-wider mb-2.5">
                Select Weight
              </label>
              <div className="flex flex-wrap gap-2.5">
                {product.weights.map((w, idx) => (
                  <button
                    key={w.label}
                    onClick={() => setSelectedWeightIdx(idx)}
                    className={`rounded-2xl border px-4 py-2.5 text-xs font-semibold transition-all ${
                      selectedWeightIdx === idx
                        ? "border-[#482C24] bg-[#EDE0D4]"
                        : "border-[#D9A5A5]/40 bg-white/60"
                    }`}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Eggless & Quantity */}
            <div className="mt-6 flex flex-wrap items-center gap-6">
              {product.egglessAvailable && (
                <label className="inline-flex items-center gap-2.5 cursor-pointer rounded-xl border border-[#D9A5A5]/50 bg-white/60 px-4 py-2.5 text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={eggless}
                    onChange={(e) => setEggless(e.target.checked)}
                    className="h-4 w-4 accent-[#482C24]"
                  />
                  <span>100% Eggless (+₹100)</span>
                </label>
              )}

              <div className="inline-flex items-center rounded-full border border-[#D9A5A5]/60 bg-white/70">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-2.5"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="px-4 text-sm font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-2.5"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Message & Delivery Date */}
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1.5">
                  Personalized Cake Message
                </label>
                <input
                  type="text"
                  maxLength={40}
                  value={cakeMessage}
                  onChange={(e) => setCakeMessage(e.target.value)}
                  placeholder="Happy Birthday!"
                  className="w-full rounded-xl border border-[#D9A5A5]/50 bg-white/80 px-3.5 py-2.5 text-sm outline-none focus:border-[#482C24]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5">
                  Delivery Date
                </label>
                <div className="relative">
                  <Calendar className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#482C24]/50" />
                  <input
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full rounded-xl border border-[#D9A5A5]/50 bg-white/80 pl-9 pr-3 py-2.5 text-sm outline-none focus:border-[#482C24]"
                  />
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => handleAdd(false)}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#482C24] px-6 py-3.5 text-sm font-medium text-[#FFF8F0] hover:bg-[#3A221B] transition-colors"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Add to Bag</span>
              </button>
              <button
                onClick={() => handleAdd(true)}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#D9A5A5] px-6 py-3.5 text-sm font-semibold text-[#482C24] hover:bg-[#e4b6b6] transition-colors"
              >
                <Sparkles className="h-4 w-4" />
                <span>Buy Now</span>
              </button>
              <button
                onClick={() =>
                  toggleWishlist({
                    storeId: "cakes",
                    productId: product.id,
                    slug: product.slug,
                    name: product.name,
                    image: product.images[0],
                    price: product.price,
                    category: product.category,
                  })
                }
                className="rounded-full border border-[#D9A5A5]/60 p-3.5 hover:bg-[#EDE0D4]/60"
                aria-label="Toggle wishlist"
              >
                <Heart
                  className={`h-5 w-5 ${wishlisted ? "fill-[#D9A5A5]" : ""}`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-24 border-t border-[#D9A5A5]/30 pt-14">
          <h2 className="font-[var(--font-playfair)] text-2xl sm:text-3xl font-semibold mb-8">
            You May Also Adore
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/cakes/product/${item.slug}`}
                className="group rounded-3xl border border-[#D9A5A5]/35 bg-white/75 p-4 hover:shadow-lg transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-4">
                  <Image
                    src={item.images[0]}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-[var(--font-playfair)] text-lg font-semibold">
                  {item.name}
                </h3>
                <p className="mt-1 text-sm font-semibold">{formatPrice(item.price)}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <RecentlyViewedSection
        storeId="cakes"
        excludeProductId={product.id}
        headingClass="font-[var(--font-playfair)] text-2xl font-semibold"
        cardClass="rounded-2xl border border-[#D9A5A5]/35 bg-white/75 p-3"
      />
      <AlphaXFooter storeName="The Velvet Oven" className="bg-[#482C24] text-[#FFF8F0]" />
    </div>
  );
}
