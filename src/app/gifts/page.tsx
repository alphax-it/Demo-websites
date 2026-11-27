"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Gift,
  Heart,
  ShoppingBag,
  Sparkles,
  Star,
} from "lucide-react";
import { GiftsNavbar } from "@/components/gifts/GiftsNavbar";
import { GiftHamperBuilder } from "@/components/gifts/GiftHamperBuilder";
import {
  GIFT_CATEGORIES,
  GIFT_PRODUCTS,
  GIFT_TESTIMONIALS,
} from "@/data/gifts";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { formatPrice } from "@/lib/format";

export default function GiftsStorePage() {
  const { addToCart, toggleWishlist, isWishlisted } = useEcommerceStore();
  const [category, setCategory] = useState<string>("All");
  const [recipient, setRecipient] = useState<string>("All");

  const recipients = ["All", "Partner", "Family", "Friends", "Colleagues"];

  const filteredGifts = useMemo(() => {
    return GIFT_PRODUCTS.filter((g) => {
      if (category !== "All" && g.category !== category) return false;
      if (recipient !== "All" && g.recipient !== recipient) return false;
      return true;
    });
  }, [category, recipient]);

  const curatedHampers = GIFT_PRODUCTS.filter((g) => g.isHamper);

  return (
    <div className="min-h-screen bg-[#FFFCF7] text-[#49354F] font-[var(--font-jakarta)]">
      <GiftsNavbar />

      {/* Creative Lifestyle Hero */}
      <section className="relative overflow-hidden bg-[#E9E2F5]/45 border-b border-[#EBC5B5]/50">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-12 items-center gap-10 px-6 py-16 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FFFCF7] border border-[#EBC5B5] px-4 py-1.5 text-xs font-semibold text-[#49354F]">
              <Sparkles className="h-3.5 w-3.5" />
              Thoughtful Keepsakes & Custom Hampers
            </span>

            <h1 className="mt-6 font-[var(--font-fraunces)] text-5xl sm:text-6xl font-semibold leading-[1.06] tracking-tight">
              Every Gift Tells a{" "}
              <span className="italic font-normal text-[#765680]">
                Personal Story.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base text-[#49354F]/75 leading-relaxed">
              From laser-engraved amber photo lamps to monogrammed stoneware and wax-sealed hampers — personalize every detail in real time.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#49354F] px-7 py-3.5 text-sm font-medium text-[#FFFCF7] hover:bg-[#38273D] transition-colors"
              >
                <span>Shop Personalized Gifts</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#hamper-builder"
                className="inline-flex items-center gap-2 rounded-full border border-[#49354F]/25 bg-[#FFFCF7] px-7 py-3.5 text-sm font-medium hover:border-[#49354F] transition-colors"
              >
                <Gift className="h-4 w-4" />
                <span>Build Your Own Box</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2.25rem] border border-[#EBC5B5]/60 shadow-2xl shadow-[#49354F]/10">
              <Image
                src="/images/gifts/hero-gifts.jpg"
                alt="Curated personalized gift boxes"
                fill
                priority
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Shop by Recipient & Occasion */}
      <section id="shop" className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#49354F]/60">
              Shop by Occasion & Recipient
            </p>
            <h2 className="mt-2 font-[var(--font-fraunces)] text-3xl sm:text-4xl font-semibold">
              Trending Personalized Gifts
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {recipients.map((r) => (
              <button
                key={r}
                onClick={() => setRecipient(r)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  recipient === r
                    ? "bg-[#49354F] text-[#FFFCF7]"
                    : "bg-[#E9E2F5]/65 text-[#49354F] hover:bg-[#E9E2F5]"
                }`}
              >
                {r === "All" ? "All Recipients" : `For ${r}`}
              </button>
            ))}
          </div>
        </div>

        {/* Category Chips */}
        <div className="flex flex-wrap gap-2 mb-10">
          {GIFT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                category === cat
                  ? "border-[#49354F] bg-[#EBC5B5]/55 text-[#49354F] font-semibold"
                  : "border-[#EBC5B5]/60 bg-white hover:border-[#49354F]/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gift Product Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {filteredGifts.map((gift) => {
            const wishlisted = isWishlisted("gifts", gift.id);
            return (
              <div
                key={gift.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#EBC5B5]/55 bg-white transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-[#49354F]/5"
              >
                <div className="relative aspect-square overflow-hidden bg-[#E9E2F5]/30">
                  <Link href={`/gifts/product/${gift.slug}`}>
                    <Image
                      src={gift.images[0]}
                      alt={gift.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </Link>
                  {gift.badge && (
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-[#FFFCF7]/95 px-3 py-1 text-[11px] font-semibold text-[#49354F]">
                      {gift.badge}
                    </span>
                  )}
                  <button
                    onClick={() =>
                      toggleWishlist({
                        storeId: "gifts",
                        productId: gift.id,
                        slug: gift.slug,
                        name: gift.name,
                        image: gift.images[0],
                        price: gift.price,
                        category: gift.category,
                      })
                    }
                    className="absolute top-3.5 right-3.5 rounded-full bg-[#FFFCF7]/90 p-2 text-[#49354F] hover:scale-110 transition-transform"
                    aria-label="Save gift to wishlist"
                  >
                    <Heart className={`h-4 w-4 ${wishlisted ? "fill-[#EBC5B5] text-[#49354F]" : ""}`} />
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between text-[11px] text-[#49354F]/60">
                    <span>{gift.occasion}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#49354F]">
                      <Star className="h-3 w-3 fill-[#EBC5B5] text-[#EBC5B5]" />
                      {gift.rating}
                    </span>
                  </div>

                  <Link
                    href={`/gifts/product/${gift.slug}`}
                    className="mt-1.5 font-[var(--font-fraunces)] text-lg font-semibold leading-snug hover:underline"
                  >
                    {gift.name}
                  </Link>

                  <p className="mt-2 flex-1 text-xs text-[#49354F]/70 line-clamp-2 leading-relaxed">
                    {gift.shortDescription}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-[#EBC5B5]/35 pt-3.5">
                    <span className="text-base font-bold">
                      {formatPrice(gift.price)}
                    </span>
                    <button
                      onClick={() =>
                        addToCart({
                          storeId: "gifts",
                          productId: gift.id,
                          slug: gift.slug,
                          name: gift.name,
                          image: gift.images[0],
                          unitPrice: gift.price,
                          quantity: 1,
                          options: {
                            Wrapping: "Soft Lavender & Satin Ribbon",
                          },
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#49354F] px-3.5 py-2 text-xs font-medium text-[#FFFCF7] hover:bg-[#38273D]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Curated Gift Hampers */}
      <section id="hampers" className="border-y border-[#EBC5B5]/40 bg-[#E9E2F5]/35 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#49354F]/60">
              Ready to Impress
            </p>
            <h2 className="mt-2 font-[var(--font-fraunces)] text-3xl sm:text-4xl font-semibold">
              Curated Gift Hampers
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {curatedHampers.map((hamper) => (
              <Link
                key={hamper.id}
                href={`/gifts/product/${hamper.slug}`}
                className="group rounded-3xl bg-[#FFFCF7] p-4 border border-[#EBC5B5]/50 hover:shadow-lg transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-3.5">
                  <Image
                    src={hamper.images[0]}
                    alt={hamper.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-[var(--font-fraunces)] text-lg font-semibold leading-snug">
                  {hamper.name}
                </h3>
                <p className="mt-1 text-sm font-bold text-[#49354F]">
                  {formatPrice(hamper.price)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Gift Hamper Builder */}
      <GiftHamperBuilder />

      {/* Testimonials */}
      <section className="border-t border-[#EBC5B5]/40 bg-[#EBC5B5]/20 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-[var(--font-fraunces)] text-3xl font-semibold text-center mb-12">
            Moments We Helped Unwrap
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {GIFT_TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-3xl border border-[#EBC5B5]/60 bg-[#FFFCF7] p-7"
              >
                <p className="text-sm text-[#49354F]/85 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-5 pt-4 border-t border-[#EBC5B5]/40">
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-[#49354F]/60">{t.occasion}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gift Inspiration Gallery */}
      <section id="gallery" className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="font-[var(--font-fraunces)] text-2xl sm:text-3xl font-semibold mb-8">
          Gift Inspiration Gallery
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "/images/gifts/hero-gifts.jpg",
            "/images/gifts/gift-hamper.jpg",
            "/images/gifts/gift-lamp.jpg",
            "/images/gifts/gift-mug.jpg",
          ].map((src, i) => (
            <div
              key={i}
              className="relative aspect-square overflow-hidden rounded-3xl border border-[#EBC5B5]/50 group"
            >
              <Image
                src={src}
                alt={`Gift inspiration ${i + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#EBC5B5]/50 bg-[#49354F] text-[#FFFCF7]">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-6 py-10 text-xs">
          <p className="opacity-85">
            © 2026 The Gift Story — Demo Storefront by AlphaX Showcase.
          </p>
          <Link href="/" className="underline hover:text-[#EBC5B5]">
            Return to AlphaX Showcase
          </Link>
        </div>
      </footer>
    </div>
  );
}
