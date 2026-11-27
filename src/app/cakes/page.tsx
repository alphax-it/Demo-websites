"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Camera,
  Heart,
  Mail,
  ShoppingBag,
  Sparkles,
  Star,
} from "lucide-react";
import { CakesNavbar } from "@/components/cakes/CakesNavbar";
import { CustomCakeBuilder } from "@/components/cakes/CustomCakeBuilder";
import {
  CAKE_CATEGORIES,
  CAKE_PRODUCTS,
  CAKE_TESTIMONIALS,
} from "@/data/cakes";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { formatPrice } from "@/lib/format";

export default function CakesStorePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const { addToCart, toggleWishlist, isWishlisted, pushToast } = useEcommerceStore();

  const filteredCakes =
    selectedCategory === "All"
      ? CAKE_PRODUCTS
      : CAKE_PRODUCTS.filter((c) => c.category === selectedCategory);

  const signatureCakes = CAKE_PRODUCTS.filter((c) => c.isSignature);
  const seasonalCakes = CAKE_PRODUCTS.filter((c) => c.isSeasonal);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    pushToast({
      storeId: "cakes",
      title: "Welcome to The Velvet Oven",
      description: "Your 10% patisserie welcome code is VELVET10.",
    });
    setNewsletterEmail("");
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0] text-[#482C24] font-[var(--font-dm-sans)]">
      <CakesNavbar />

      {/* Full-Width Hero */}
      <section className="relative overflow-hidden border-b border-[#D9A5A5]/30">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-12 items-center gap-10 px-6 py-16 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EDE0D4] px-4 py-1.5 text-xs font-medium text-[#482C24]">
              <Sparkles className="h-3.5 w-3.5" />
              Artisanal Patisserie & Bespoke Cakes
            </span>

            <h1 className="mt-6 font-[var(--font-playfair)] text-5xl sm:text-6xl font-semibold leading-[1.06] tracking-tight">
              Baked with Velvet,
              <br />
              <span className="italic font-normal text-[#8B5E54]">
                Crafted for Moments.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base text-[#482C24]/75 leading-relaxed">
              Small-batch Belgian couverture truffles, Madagascar vanilla bean sponges, and floral buttercream centerpieces sculpted fresh every morning.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#bestsellers"
                className="inline-flex items-center gap-2 rounded-full bg-[#482C24] px-7 py-3.5 text-sm font-medium text-[#FFF8F0] hover:bg-[#3A221B] transition-colors"
              >
                <span>Explore Signature Cakes</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#builder"
                className="inline-flex items-center gap-2 rounded-full border border-[#482C24]/30 bg-white/60 px-7 py-3.5 text-sm font-medium hover:border-[#482C24] transition-colors"
              >
                <span>Build Custom Cake</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2.25rem] border border-[#D9A5A5]/40 shadow-2xl shadow-[#482C24]/10">
              <Image
                src="/images/cakes/hero-cake.jpg"
                alt="The Velvet Oven signature floral celebration cake"
                fill
                priority
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-6 rounded-2xl border border-[#D9A5A5]/40 bg-[#FFF8F0]/95 backdrop-blur-md px-5 py-3.5 shadow-lg">
              <p className="text-xs font-semibold">100% Eggless Options Available</p>
              <p className="text-[11px] text-[#482C24]/65">Same-day chilled delivery</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Shop by Occasion */}
      <section id="occasions" className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#482C24]/60">
              Curated Categories
            </p>
            <h2 className="mt-2 font-[var(--font-playfair)] text-3xl font-semibold">
              Shop by Occasion
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {CAKE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium transition-all ${
                selectedCategory === cat
                  ? "bg-[#482C24] text-[#FFF8F0] shadow-sm"
                  : "border border-[#D9A5A5]/40 bg-[#EDE0D4]/45 text-[#482C24] hover:bg-[#EDE0D4]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Bestseller Collection */}
      <section id="bestsellers" className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCakes.map((cake) => {
            const wishlisted = isWishlisted("cakes", cake.id);
            return (
              <div
                key={cake.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#D9A5A5]/35 bg-white/75 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-[#482C24]/5"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EDE0D4]/40">
                  <Link href={`/cakes/product/${cake.slug}`}>
                    <Image
                      src={cake.images[0]}
                      alt={cake.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </Link>
                  {cake.badge && (
                    <span className="absolute top-4 left-4 rounded-full bg-[#FFF8F0]/95 px-3 py-1 text-[11px] font-semibold text-[#482C24]">
                      {cake.badge}
                    </span>
                  )}
                  <button
                    onClick={() =>
                      toggleWishlist({
                        storeId: "cakes",
                        productId: cake.id,
                        slug: cake.slug,
                        name: cake.name,
                        image: cake.images[0],
                        price: cake.price,
                        category: cake.category,
                      })
                    }
                    className="absolute top-4 right-4 rounded-full bg-[#FFF8F0]/90 p-2 text-[#482C24] transition-transform hover:scale-110"
                    aria-label="Save to wishlist"
                  >
                    <Heart
                      className={`h-4 w-4 ${wishlisted ? "fill-[#D9A5A5] text-[#482C24]" : ""}`}
                    />
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between text-xs text-[#482C24]/65">
                    <span>{cake.category}</span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#482C24]">
                      <Star className="h-3.5 w-3.5 fill-[#D9A5A5] text-[#D9A5A5]" />
                      {cake.rating} ({cake.reviewCount})
                    </span>
                  </div>

                  <Link
                    href={`/cakes/product/${cake.slug}`}
                    className="mt-2 font-[var(--font-playfair)] text-xl font-semibold hover:underline"
                  >
                    {cake.name}
                  </Link>

                  <p className="mt-2 flex-1 text-xs sm:text-sm text-[#482C24]/70 leading-relaxed line-clamp-2">
                    {cake.shortDescription}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#D9A5A5]/25 pt-4">
                    <div>
                      <span className="text-lg font-bold">
                        {formatPrice(cake.price)}
                      </span>
                      {cake.originalPrice && (
                        <span className="ml-2 text-xs line-through opacity-50">
                          {formatPrice(cake.originalPrice)}
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() =>
                        addToCart({
                          storeId: "cakes",
                          productId: cake.id,
                          slug: cake.slug,
                          name: cake.name,
                          image: cake.images[0],
                          unitPrice: cake.price,
                          quantity: 1,
                          options: {
                            Flavour: cake.flavours[0],
                            Weight: cake.weights[0].label,
                            Dietary: "Eggless",
                          },
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#482C24] px-4 py-2 text-xs font-medium text-[#FFF8F0] hover:bg-[#3A221B] transition-colors"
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

      {/* Signature Cakes Strip */}
      <section className="border-y border-[#D9A5A5]/30 bg-[#EDE0D4]/50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#482C24]/60">
              House Icons
            </p>
            <h2 className="mt-2 font-[var(--font-playfair)] text-3xl sm:text-4xl font-semibold">
              Signature Creations
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {signatureCakes.map((cake) => (
              <Link
                key={cake.id}
                href={`/cakes/product/${cake.slug}`}
                className="group rounded-2xl bg-[#FFF8F0] p-4 border border-[#D9A5A5]/30 hover:shadow-lg transition-all"
              >
                <div className="relative aspect-square overflow-hidden rounded-xl mb-4">
                  <Image
                    src={cake.images[0]}
                    alt={cake.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-[var(--font-playfair)] text-lg font-semibold">
                  {cake.name}
                </h3>
                <p className="mt-1 text-xs text-[#482C24]/70">
                  From {formatPrice(cake.price)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Custom Cake Builder */}
      <CustomCakeBuilder />

      {/* Seasonal Collections */}
      <section id="seasonal" className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-8 rounded-[2rem] bg-[#482C24] p-8 sm:p-12 text-[#FFF8F0] lg:grid-cols-12 items-center">
          <div className="lg:col-span-5">
            <span className="inline-block rounded-full bg-[#D9A5A5]/20 px-3.5 py-1 text-xs font-medium text-[#D9A5A5]">
              Seasonal Edit
            </span>
            <h2 className="mt-4 font-[var(--font-playfair)] text-3xl sm:text-4xl font-semibold">
              Autumn Rose & Orchard Berry Collection
            </h2>
            <p className="mt-4 text-sm text-[#FFF8F0]/75 leading-relaxed">
              Limited-run patisserie cakes infused with Damask rosewater, roasted Iranian pistachios, and peak-harvest berries.
            </p>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-3 gap-4">
            {seasonalCakes.map((cake) => (
              <Link
                key={cake.id}
                href={`/cakes/product/${cake.slug}`}
                className="rounded-2xl bg-white/10 p-3.5 hover:bg-white/15 transition-colors"
              >
                <div className="relative aspect-square overflow-hidden rounded-xl mb-3">
                  <Image
                    src={cake.images[0]}
                    alt={cake.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="font-[var(--font-playfair)] text-sm font-semibold line-clamp-1">
                  {cake.name}
                </p>
                <p className="text-xs text-[#D9A5A5] mt-0.5">
                  {formatPrice(cake.price)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-[#D9A5A5]/30 bg-[#EDE0D4]/40 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-[var(--font-playfair)] text-3xl font-semibold text-center mb-12">
            Loved at Every Celebration
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {CAKE_TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-3xl border border-[#D9A5A5]/35 bg-[#FFF8F0] p-7"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-[#D9A5A5] text-[#D9A5A5]"
                    />
                  ))}
                </div>
                <p className="text-sm text-[#482C24]/85 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-5 pt-4 border-t border-[#D9A5A5]/25">
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-[#482C24]/60">{t.occasion}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Gallery */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#482C24]/60">
              @thevelvetoven
            </p>
            <h2 className="mt-1 font-[var(--font-playfair)] text-2xl sm:text-3xl font-semibold">
              Fresh from the Patisserie
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 text-xs font-medium text-[#482C24]/75">
            <Camera className="h-4 w-4" />
            Daily Studio Stories
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {[
            "/images/cakes/hero-cake.jpg",
            "/images/cakes/cake-truffle.jpg",
            "/images/cakes/cake-berry.jpg",
            "/images/cakes/cake-rose.jpg",
            "/images/cakes/cake-cupcakes.jpg",
          ].map((src, i) => (
            <div
              key={i}
              className="relative aspect-square overflow-hidden rounded-2xl border border-[#D9A5A5]/30 group"
            >
              <Image
                src={src}
                alt={`The Velvet Oven gallery ${i + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter + Footer */}
      <footer className="border-t border-[#D9A5A5]/35 bg-[#EDE0D4]/60">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-10 lg:grid-cols-2 items-center border-b border-[#482C24]/15 pb-12">
            <div>
              <h3 className="font-[var(--font-playfair)] text-2xl sm:text-3xl font-semibold">
                Join the Patisserie Tasting List
              </h3>
              <p className="mt-2 text-sm text-[#482C24]/75">
                Receive seasonal menu drops and 10% off your first celebration cake.
              </p>
            </div>
            <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Mail className="absolute left-4 top-3.5 h-4 w-4 text-[#482C24]/50" />
                <input
                  required
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-full border border-[#D9A5A5]/50 bg-[#FFF8F0] pl-11 pr-4 py-3 text-sm outline-none focus:border-[#482C24]"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-[#482C24] px-7 py-3 text-sm font-medium text-[#FFF8F0] hover:bg-[#3A221B] transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#482C24]/70">
            <p>© 2026 The Velvet Oven — Demo Storefront by AlphaX Showcase.</p>
            <Link href="/" className="font-medium underline hover:text-[#482C24]">
              Back to AlphaX Showcase
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
