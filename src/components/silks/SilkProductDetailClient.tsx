"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Heart,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  ZoomIn,
} from "lucide-react";
import type { SilkProduct } from "@/types/store";
import { SILK_PRODUCTS } from "@/data/silks";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { formatPrice } from "@/lib/format";
import { SilksNavbar } from "@/components/silks/SilksNavbar";
import { RecentlyViewedSection } from "@/components/shared/RecentlyViewedSection";
import { AlphaXFooter } from "@/components/shared/AlphaXFooter";

export function SilkProductDetailClient({ product }: { product: SilkProduct }) {
  const { addToCart, toggleWishlist, isWishlisted, openDrawer, trackRecentlyViewed } =
    useEcommerceStore();

  useEffect(() => {
    trackRecentlyViewed({
      storeId: "silks",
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
  const [selectedColor, setSelectedColor] = useState(product.colorVariants[0].name);
  const wishlisted = isWishlisted("silks", product.id);
  const related = SILK_PRODUCTS.filter((s) => s.id !== product.id).slice(0, 3);

  const handleAdd = () => {
    addToCart({
      storeId: "silks",
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      unitPrice: product.price,
      quantity: 1,
      options: {
        Color: selectedColor,
        Collection: product.collection,
        Blouse: "Unstitched Included",
      },
    });
    openDrawer("silks", "cart");
  };

  return (
    <div className="min-h-screen bg-[#FAF6ED] text-[#292524] font-[var(--font-manrope)]">
      <SilksNavbar />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <Link
          href="/silks"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#651C32]/80 hover:text-[#651C32] mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Thanga Weaves
        </Link>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Saree Photography + Zoom */}
          <div className="lg:col-span-6 space-y-4">
            <div
              onClick={() => setZoomed((z) => !z)}
              className="relative aspect-[4/4.6] cursor-zoom-in overflow-hidden rounded-3xl border border-[#B08D57]/40 bg-[#F1E9DA]"
            >
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className={`object-cover transition-transform duration-500 ${
                  zoomed ? "scale-150" : "scale-100"
                }`}
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#FAF6ED]/95 px-3 py-1.5 text-xs font-medium text-[#651C32]">
                <ZoomIn className="h-3.5 w-3.5" />
                {zoomed ? "Reset Zoom" : "Inspect Zari Weave"}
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
                  className={`relative h-24 w-20 overflow-hidden rounded-2xl border-2 transition-all ${
                    selectedImage === idx
                      ? "border-[#651C32]"
                      : "border-transparent opacity-65 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Saree Details */}
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[#B08D57] font-semibold">
              {product.collection} • {product.category}
            </p>
            <h1 className="mt-2 font-[var(--font-cormorant)] text-4xl sm:text-5xl font-semibold text-[#651C32]">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center gap-4">
              <span className="text-2xl font-bold text-[#292524]">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm line-through opacity-45">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#651C32]/10 px-3 py-1 text-xs font-medium text-[#651C32]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {product.stockNote}
              </span>
            </div>

            <p className="mt-5 text-sm text-[#292524]/80 leading-relaxed">
              {product.description}
            </p>

            {/* Color Variants */}
            <div className="mt-7">
              <label className="block text-xs uppercase tracking-wider font-semibold mb-2.5">
                Color Variant: <span className="text-[#651C32]">{selectedColor}</span>
              </label>
              <div className="flex flex-wrap gap-2.5">
                {product.colorVariants.map((cv) => (
                  <button
                    key={cv.name}
                    onClick={() => setSelectedColor(cv.name)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                      selectedColor === cv.name
                        ? "border-[#651C32] bg-[#651C32] text-[#FAF6ED]"
                        : "border-[#B08D57]/40 bg-white/70"
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-black/20"
                      style={{ backgroundColor: cv.hex }}
                    />
                    <span>{cv.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Specifications Table */}
            <div className="mt-8 rounded-2xl border border-[#B08D57]/35 bg-white/75 p-5 space-y-3 text-xs">
              <div className="grid grid-cols-3 gap-2 border-b border-[#B08D57]/15 pb-2.5">
                <span className="font-semibold text-[#651C32]">Fabric</span>
                <span className="col-span-2">{product.fabric}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 border-b border-[#B08D57]/15 pb-2.5">
                <span className="font-semibold text-[#651C32]">Zari Details</span>
                <span className="col-span-2">{product.zariDetails}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 border-b border-[#B08D57]/15 pb-2.5">
                <span className="font-semibold text-[#651C32]">Blouse Piece</span>
                <span className="col-span-2">{product.blousePiece}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 border-b border-[#B08D57]/15 pb-2.5">
                <span className="font-semibold text-[#651C32]">Dimensions</span>
                <span className="col-span-2">{product.dimensions}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="font-semibold text-[#651C32]">Wash & Care</span>
                <span className="col-span-2">{product.washCare}</span>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-[#292524]/70">
              <ShieldCheck className="h-4 w-4 text-[#B08D57]" />
              <span>Includes Silk Mark Authenticity Tag & Unbleached Muslin Storage Bag</span>
            </div>

            {/* Actions */}
            <div className="mt-7 flex gap-3">
              <button
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#651C32] px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#FAF6ED] hover:bg-[#4E1426] transition-colors"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Add to Bag</span>
              </button>
              <button
                onClick={() =>
                  toggleWishlist({
                    storeId: "silks",
                    productId: product.id,
                    slug: product.slug,
                    name: product.name,
                    image: product.images[0],
                    price: product.price,
                    category: product.category,
                  })
                }
                className="rounded-full border border-[#B08D57]/50 px-4 py-3.5 hover:bg-[#B08D57]/15"
                aria-label="Toggle wishlist"
              >
                <Heart className={`h-5 w-5 text-[#651C32] ${wishlisted ? "fill-[#651C32]" : ""}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Related Collections */}
        <section className="mt-24 border-t border-[#B08D57]/25 pt-14">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B08D57] mb-2">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Curated Pairings</span>
          </div>
          <h2 className="font-[var(--font-cormorant)] text-3xl font-semibold text-[#651C32] mb-8">
            Related Heirloom Drapes
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/silks/product/${item.slug}`}
                className="group rounded-3xl border border-[#B08D57]/30 bg-white/75 p-4 hover:shadow-lg transition-all"
              >
                <div className="relative aspect-[4/4.2] overflow-hidden rounded-2xl mb-4">
                  <Image
                    src={item.images[0]}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-[var(--font-cormorant)] text-xl font-semibold">
                  {item.name}
                </h3>
                <p className="mt-1 text-sm font-bold text-[#651C32]">
                  {formatPrice(item.price)}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <RecentlyViewedSection
        storeId="silks"
        excludeProductId={product.id}
        headingClass="font-[var(--font-cormorant)] text-3xl font-semibold text-[#651C32]"
        cardClass="rounded-2xl border border-[#B08D57]/30 bg-white/80 p-3"
      />
      <AlphaXFooter storeName="Thanga Weaves" className="bg-[#651C32] text-[#FAF6ED]" />
    </div>
  );
}
