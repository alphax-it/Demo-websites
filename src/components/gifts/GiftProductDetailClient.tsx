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
  Upload,
} from "lucide-react";
import type { GiftProduct } from "@/types/store";
import { GIFT_PRODUCTS, WRAPPING_STYLES } from "@/data/gifts";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { formatPrice } from "@/lib/format";
import { GiftsNavbar } from "@/components/gifts/GiftsNavbar";
import { RecentlyViewedSection } from "@/components/shared/RecentlyViewedSection";
import { AlphaXFooter } from "@/components/shared/AlphaXFooter";

export function GiftProductDetailClient({ product }: { product: GiftProduct }) {
  const { addToCart, toggleWishlist, isWishlisted, openDrawer, trackRecentlyViewed } =
    useEcommerceStore();

  useEffect(() => {
    trackRecentlyViewed({
      storeId: "gifts",
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.price,
      category: product.category,
    });
  }, [product, trackRecentlyViewed]);

  const [selectedImage, setSelectedImage] = useState(0);
  const [customText, setCustomText] = useState("");
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState("");
  const [wrapId, setWrapId] = useState(WRAPPING_STYLES[0].id);
  const [greetingCard, setGreetingCard] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("2026-12-06");
  const [quantity, setQuantity] = useState(1);

  const selectedWrap =
    WRAPPING_STYLES.find((w) => w.id === wrapId) ?? WRAPPING_STYLES[0];
  const unitPrice = product.price + selectedWrap.price;
  const wishlisted = isWishlisted("gifts", product.id);
  const related = GIFT_PRODUCTS.filter((g) => g.id !== product.id).slice(0, 3);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPhotoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAdd = () => {
    addToCart({
      storeId: "gifts",
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: photoPreview || product.images[0],
      unitPrice,
      quantity,
      options: {
        Personalization: customText || "Standard",
        Photo: photoName || "Default",
        Wrapping: selectedWrap.name,
        "Greeting Card": greetingCard || "None",
        Delivery: deliveryDate,
      },
    });
    openDrawer("gifts", "cart");
  };

  return (
    <div className="min-h-screen bg-[#FFFCF7] text-[#49354F] font-[var(--font-jakarta)]">
      <GiftsNavbar />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <Link
          href="/gifts"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#49354F]/70 hover:text-[#49354F] mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to The Gift Story
        </Link>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Gallery + Live Personalization Preview */}
          <div className="lg:col-span-6 space-y-5">
            <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-[#EBC5B5]/60 bg-[#E9E2F5]/30">
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className="object-cover"
              />
              {(customText || photoPreview) && (
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-[#EBC5B5] bg-[#FFFCF7]/95 backdrop-blur-md p-4 shadow-lg flex items-center gap-4">
                  {photoPreview && (
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#EBC5B5]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photoPreview}
                        alt="Uploaded personalization"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider text-[#49354F]/60 font-semibold">
                      Live Personalization Preview
                    </p>
                    <p className="font-[var(--font-fraunces)] text-base font-semibold truncate">
                      {customText || "Custom Photo Applied"}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative h-20 w-20 overflow-hidden rounded-2xl border-2 transition-all ${
                    selectedImage === idx
                      ? "border-[#49354F]"
                      : "border-transparent opacity-65 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Customization Form */}
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#49354F]/60">
              {product.category} • For {product.recipient}
            </span>

            <h1 className="mt-2 font-[var(--font-fraunces)] text-3xl sm:text-4xl font-semibold">
              {product.name}
            </h1>

            <p className="mt-3 text-2xl font-bold">{formatPrice(unitPrice)}</p>
            <p className="mt-3 text-sm text-[#49354F]/80 leading-relaxed">
              {product.description}
            </p>

            {/* Custom Text Input */}
            {product.supportsText && (
              <div className="mt-6">
                <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                  Custom Engraving / Print Text
                </label>
                <input
                  type="text"
                  maxLength={product.maxChars ?? 40}
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder={product.textPlaceholder}
                  className="w-full rounded-xl border border-[#EBC5B5] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#49354F]"
                />
              </div>
            )}

            {/* Photo Upload */}
            {product.supportsPhoto && (
              <div className="mt-5">
                <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                  Upload Your Photo (Local Preview)
                </label>
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[#49354F]/35 bg-[#E9E2F5]/35 px-4 py-3 text-xs font-medium hover:bg-[#E9E2F5]/60 transition-colors">
                  <Upload className="h-4 w-4" />
                  <span>{photoName || "Choose a photo from your device"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
              </div>
            )}

            {/* Gift Wrapping */}
            <div className="mt-6">
              <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                Select Gift Wrapping
              </label>
              <div className="space-y-2">
                {WRAPPING_STYLES.map((w) => (
                  <button
                    key={w.id}
                    onClick={() => setWrapId(w.id)}
                    className={`w-full flex items-center justify-between rounded-xl border px-4 py-2.5 text-xs font-medium transition-all ${
                      wrapId === w.id
                        ? "border-[#49354F] bg-[#E9E2F5]/60"
                        : "border-[#EBC5B5]/60 bg-white"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: w.color }}
                      />
                      {w.name}
                    </span>
                    <span>+{formatPrice(w.price)}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Greeting Card + Delivery Date */}
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1.5">
                  Greeting Card Message
                </label>
                <input
                  type="text"
                  value={greetingCard}
                  onChange={(e) => setGreetingCard(e.target.value)}
                  placeholder="With all my love..."
                  className="w-full rounded-xl border border-[#EBC5B5] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#49354F]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5">
                  Delivery Date
                </label>
                <div className="relative">
                  <Calendar className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#49354F]/50" />
                  <input
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full rounded-xl border border-[#EBC5B5] bg-white pl-9 pr-3 py-2.5 text-sm outline-none focus:border-[#49354F]"
                  />
                </div>
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-[#EBC5B5] bg-white">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-3"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="px-4 text-sm font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-3"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#49354F] px-6 py-3.5 text-sm font-medium text-[#FFFCF7] hover:bg-[#38273D] transition-colors"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Add to Bag • {formatPrice(unitPrice * quantity)}</span>
              </button>

              <button
                onClick={() =>
                  toggleWishlist({
                    storeId: "gifts",
                    productId: product.id,
                    slug: product.slug,
                    name: product.name,
                    image: product.images[0],
                    price: product.price,
                    category: product.category,
                  })
                }
                className="rounded-full border border-[#EBC5B5] p-3.5 hover:bg-[#E9E2F5]/50"
                aria-label="Toggle wishlist"
              >
                <Heart className={`h-5 w-5 ${wishlisted ? "fill-[#EBC5B5]" : ""}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Related Gifts */}
        <section className="mt-24 border-t border-[#EBC5B5]/40 pt-14">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#49354F]/60 mb-2">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Thoughtful Pairings</span>
          </div>
          <h2 className="font-[var(--font-fraunces)] text-2xl sm:text-3xl font-semibold mb-8">
            More Personalized Keepsakes
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/gifts/product/${item.slug}`}
                className="group rounded-3xl border border-[#EBC5B5]/50 bg-white p-4 hover:shadow-lg transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-3.5">
                  <Image
                    src={item.images[0]}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-[var(--font-fraunces)] text-lg font-semibold">
                  {item.name}
                </h3>
                <p className="mt-1 text-sm font-bold">{formatPrice(item.price)}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <RecentlyViewedSection
        storeId="gifts"
        excludeProductId={product.id}
        headingClass="font-[var(--font-fraunces)] text-2xl font-semibold"
        cardClass="rounded-2xl border border-[#EBC5B5]/50 bg-white p-3"
      />
      <AlphaXFooter storeName="The Gift Story" className="bg-[#49354F] text-[#FFFCF7]" />
    </div>
  );
}
