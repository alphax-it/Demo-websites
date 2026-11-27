"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Heart,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Video,
} from "lucide-react";
import { SilksNavbar } from "@/components/silks/SilksNavbar";
import {
  SILK_CATEGORIES,
  SILK_PRODUCTS,
  SILK_TESTIMONIALS,
} from "@/data/silks";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { formatPrice } from "@/lib/format";

export default function SilksStorePage() {
  const { addToCart, toggleWishlist, isWishlisted, pushToast } = useEcommerceStore();

  const [category, setCategory] = useState<string>("All");
  const [occasion, setOccasion] = useState<string>("All");
  const [collectionFilter, setCollectionFilter] = useState<string>("All");
  const [colorFilter, setColorFilter] = useState<string>("All");
  const [availabilityFilter, setAvailabilityFilter] = useState<"All" | "InStock">("All");
  const [maxPrice, setMaxPrice] = useState<number>(40000);

  const [apptBooked, setApptBooked] = useState(false);
  const [apptName, setApptName] = useState("");
  const [apptDate, setApptDate] = useState("2026-12-06");

  const collections = ["All", ...Array.from(new Set(SILK_PRODUCTS.map((s) => s.collection)))];
  const occasions = ["All", "Wedding", "Festive", "Reception", "Heritage", "Contemporary"];
  const colors = [
    { name: "All", hex: "transparent" },
    { name: "Royal Maroon", hex: "#651C32" },
    { name: "Warm Ivory", hex: "#FAF6ED" },
    { name: "Emerald Green", hex: "#1B4D3E" },
    { name: "Mustard Gold", hex: "#C88A2B" },
  ];

  const filteredSilks = useMemo(() => {
    return SILK_PRODUCTS.filter((s) => {
      if (category !== "All" && s.category !== category) return false;
      if (occasion !== "All" && s.occasion !== occasion) return false;
      if (collectionFilter !== "All" && s.collection !== collectionFilter) return false;
      if (availabilityFilter === "InStock" && !s.inStock) return false;
      if (s.price > maxPrice) return false;
      if (
        colorFilter !== "All" &&
        !s.colorVariants.some((c) => c.name === colorFilter)
      ) {
        return false;
      }
      return true;
    });
  }, [category, occasion, collectionFilter, availabilityFilter, maxPrice, colorFilter]);

  const handleBookAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    setApptBooked(true);
    pushToast({
      storeId: "silks",
      title: "Virtual Salon Confirmed",
      description: `A master stylist will host you on ${apptDate}.`,
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF6ED] text-[#292524] font-[var(--font-manrope)]">
      <SilksNavbar />

      {/* Cinematic Hero */}
      <section className="relative overflow-hidden bg-[#651C32] text-[#FAF6ED]">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-12 items-center gap-10 px-6 py-16 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <p className="text-xs uppercase tracking-[0.28em] text-[#B08D57] font-semibold">
              Kanchipuram • Varanasi • Atelier
            </p>
            <h1 className="mt-5 font-[var(--font-cormorant)] text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.03]">
              Heirlooms Woven in Pure Zari.
            </h1>
            <p className="mt-6 max-w-lg text-sm sm:text-base text-[#FAF6ED]/80 leading-relaxed">
              Celebrating three generations of South Indian handloom mastery. Every Thanga Weaves drape carries tested gold-dipped silver zari and Silk Mark certification.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 rounded-full bg-[#B08D57] px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-white hover:bg-[#9c7b49] transition-colors"
              >
                <span>Explore Bridal & Silk</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#appointment"
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF6ED]/35 px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold hover:border-[#FAF6ED] transition-colors"
              >
                <Video className="h-4 w-4" />
                <span>Book Virtual Draping</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[4/4.3] overflow-hidden rounded-t-[10rem] rounded-b-3xl border border-[#B08D57]/50 shadow-2xl">
              <Image
                src="/images/silks/hero-saree.jpg"
                alt="Royal Maroon Kanchipuram Silk Saree"
                fill
                priority
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Shop by Collection */}
      <section id="collections" className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.22em] text-[#B08D57] font-semibold">
            Curated Weaves
          </p>
          <h2 className="mt-2 font-[var(--font-cormorant)] text-4xl font-semibold text-[#651C32]">
            Shop by Silk Craft
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {SILK_CATEGORIES.filter((c) => c !== "All").map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setCategory(cat);
                document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`rounded-2xl border px-4 py-5 text-center transition-all ${
                category === cat
                  ? "border-[#651C32] bg-[#651C32] text-[#FAF6ED]"
                  : "border-[#B08D57]/35 bg-white/70 hover:border-[#651C32]"
              }`}
            >
              <p className="font-[var(--font-cormorant)] text-lg font-semibold leading-tight">
                {cat}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Catalog + Multi-Faceted Filters */}
      <section id="catalog" className="mx-auto max-w-7xl px-6 pb-24">
        <div className="rounded-3xl border border-[#B08D57]/30 bg-white/70 p-6 mb-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#B08D57]/20 pb-4 mb-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#651C32]">
              <SlidersHorizontal className="h-4 w-4" />
              <span>Refine Heirloom Selection ({filteredSilks.length})</span>
            </div>
            <button
              onClick={() => {
                setCategory("All");
                setOccasion("All");
                setCollectionFilter("All");
                setColorFilter("All");
                setAvailabilityFilter("All");
                setMaxPrice(40000);
              }}
              className="text-xs font-medium underline text-[#651C32]/75 hover:text-[#651C32]"
            >
              Reset All Filters
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 items-end">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#292524]/60 mb-1.5">
                Fabric / Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-[#B08D57]/40 bg-[#FAF6ED] px-3 py-2 text-xs font-medium outline-none"
              >
                {SILK_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#292524]/60 mb-1.5">
                Occasion
              </label>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="w-full rounded-xl border border-[#B08D57]/40 bg-[#FAF6ED] px-3 py-2 text-xs font-medium outline-none"
              >
                {occasions.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#292524]/60 mb-1.5">
                Collection
              </label>
              <select
                value={collectionFilter}
                onChange={(e) => setCollectionFilter(e.target.value)}
                className="w-full rounded-xl border border-[#B08D57]/40 bg-[#FAF6ED] px-3 py-2 text-xs font-medium outline-none"
              >
                {collections.map((col) => (
                  <option key={col} value={col}>{col}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#292524]/60 mb-1.5">
                Availability
              </label>
              <select
                value={availabilityFilter}
                onChange={(e) => setAvailabilityFilter(e.target.value as "All" | "InStock")}
                className="w-full rounded-xl border border-[#B08D57]/40 bg-[#FAF6ED] px-3 py-2 text-xs font-medium outline-none"
              >
                <option value="All">All Pieces</option>
                <option value="InStock">Ready to Ship Only</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#292524]/60 mb-1.5">
                Max Price: {formatPrice(maxPrice)}
              </label>
              <input
                type="range"
                min={8000}
                max={40000}
                step={1000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#651C32]"
              />
            </div>
          </div>

          {/* Shop by Color Swatches */}
          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#B08D57]/15 pt-4">
            <span className="text-[11px] uppercase tracking-wider text-[#292524]/60">
              Shop by Color:
            </span>
            {colors.map((c) => (
              <button
                key={c.name}
                onClick={() => setColorFilter(c.name)}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs transition-all ${
                  colorFilter === c.name
                    ? "border-[#651C32] bg-[#651C32] text-white"
                    : "border-[#B08D57]/40 bg-[#FAF6ED]"
                }`}
              >
                {c.hex !== "transparent" && (
                  <span
                    className="h-3 w-3 rounded-full border border-black/15"
                    style={{ backgroundColor: c.hex }}
                  />
                )}
                <span>{c.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Saree Grid */}
        {filteredSilks.length === 0 ? (
          <div className="rounded-3xl border border-[#B08D57]/30 bg-white/60 p-14 text-center">
            <p className="font-[var(--font-cormorant)] text-2xl font-semibold text-[#651C32]">
              No drapes match these exact filters
            </p>
            <p className="mt-2 text-xs text-[#292524]/70">
              Try widening your price range or resetting the color filter.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSilks.map((saree) => {
              const wishlisted = isWishlisted("silks", saree.id);
              return (
                <div
                  key={saree.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#B08D57]/30 bg-white/80 transition-all hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative aspect-[4/4.5] overflow-hidden bg-[#F1E9DA]">
                    <Link href={`/silks/product/${saree.slug}`}>
                      <Image
                        src={saree.images[0]}
                        alt={saree.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>
                    {saree.badge && (
                      <span className="absolute top-4 left-4 rounded-full bg-[#651C32] px-3 py-1 text-[10px] uppercase tracking-widest font-semibold text-[#FAF6ED]">
                        {saree.badge}
                      </span>
                    )}
                    <button
                      onClick={() =>
                        toggleWishlist({
                          storeId: "silks",
                          productId: saree.id,
                          slug: saree.slug,
                          name: saree.name,
                          image: saree.images[0],
                          price: saree.price,
                          category: saree.category,
                        })
                      }
                      className="absolute top-4 right-4 rounded-full bg-[#FAF6ED]/90 p-2 text-[#651C32] hover:scale-110 transition-transform"
                      aria-label="Wishlist saree"
                    >
                      <Heart
                        className={`h-4 w-4 ${wishlisted ? "fill-[#651C32]" : ""}`}
                      />
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#B08D57] font-semibold">
                      <span>{saree.collection}</span>
                      <span>{saree.occasion}</span>
                    </div>

                    <Link
                      href={`/silks/product/${saree.slug}`}
                      className="mt-2 font-[var(--font-cormorant)] text-2xl font-semibold text-[#292524] hover:text-[#651C32] leading-snug"
                    >
                      {saree.name}
                    </Link>

                    <p className="mt-2 flex-1 text-xs text-[#292524]/70 leading-relaxed line-clamp-2">
                      {saree.shortDescription}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-[#B08D57]/20 pt-4">
                      <div>
                        <span className="text-lg font-bold text-[#651C32]">
                          {formatPrice(saree.price)}
                        </span>
                        {saree.originalPrice && (
                          <span className="ml-2 text-xs line-through opacity-45">
                            {formatPrice(saree.originalPrice)}
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() =>
                          addToCart({
                            storeId: "silks",
                            productId: saree.id,
                            slug: saree.slug,
                            name: saree.name,
                            image: saree.images[0],
                            unitPrice: saree.price,
                            quantity: 1,
                            options: {
                              Color: saree.colorVariants[0].name,
                              Blouse: "Unstitched Included",
                            },
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#651C32] px-4 py-2 text-xs font-medium text-[#FAF6ED] hover:bg-[#4E1426]"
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
        )}
      </section>

      {/* Heritage & Craftsmanship */}
      <section id="heritage" className="border-y border-[#B08D57]/30 bg-[#292524] py-24 text-[#FAF6ED]">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-12 gap-12 px-6 items-center">
          <div className="lg:col-span-6 relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#B08D57]/40">
            <Image
              src="/images/silks/saree-maroon.jpg"
              alt="Pure zari handloom weave"
              fill
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#B08D57]">
              <Award className="h-4 w-4" />
              <span>Heritage & Craftsmanship</span>
            </div>
            <h2 className="mt-4 font-[var(--font-cormorant)] text-4xl sm:text-5xl font-semibold">
              21 Days on the Pit Loom. Generations in Your Wardrobe.
            </h2>
            <p className="mt-5 text-sm text-[#FAF6ED]/75 leading-relaxed">
              Every Thanga Weaves Kanchipuram saree is woven with three-ply pure mulberry silk and interlocked korvai borders using traditional throw-shuttles — never powerlooms.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
              <div>
                <p className="font-[var(--font-cormorant)] text-3xl font-semibold text-[#B08D57]">100%</p>
                <p className="text-xs text-[#FAF6ED]/70">Silk Mark Pure</p>
              </div>
              <div>
                <p className="font-[var(--font-cormorant)] text-3xl font-semibold text-[#B08D57]">24k</p>
                <p className="text-xs text-[#FAF6ED]/70">Gold-Dipped Zari</p>
              </div>
              <div>
                <p className="font-[var(--font-cormorant)] text-3xl font-semibold text-[#B08D57]">85+</p>
                <p className="text-xs text-[#FAF6ED]/70">Master Weaver Families</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Virtual Shopping Appointment UI */}
      <section id="appointment" className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-10 rounded-3xl border border-[#B08D57]/40 bg-white/80 p-8 sm:p-12 lg:grid-cols-2 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#651C32]/10 px-3.5 py-1 text-xs font-semibold text-[#651C32]">
              <Sparkles className="h-3.5 w-3.5" />
              Private Bridal & Trousseau Concierge
            </span>
            <h2 className="mt-4 font-[var(--font-cormorant)] text-3xl sm:text-4xl font-semibold text-[#651C32]">
              Book a Virtual Video Draping Session
            </h2>
            <p className="mt-3 text-sm text-[#292524]/75 leading-relaxed">
              Inspect zari sheen under natural light, compare border contrasts, and consult with our senior saree stylists from the comfort of home.
            </p>
          </div>

          <div className="rounded-2xl border border-[#B08D57]/30 bg-[#FAF6ED] p-6">
            {apptBooked ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#651C32] mb-3" />
                <p className="font-[var(--font-cormorant)] text-2xl font-semibold">
                  Salon Session Reserved
                </p>
                <p className="mt-1 text-xs text-[#292524]/75">
                  We look forward to hosting {apptName || "you"} on {apptDate}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookAppointment} className="space-y-4">
                <input
                  required
                  type="text"
                  value={apptName}
                  onChange={(e) => setApptName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full rounded-xl border border-[#B08D57]/40 bg-white px-4 py-2.5 text-sm outline-none"
                />
                <input
                  required
                  type="date"
                  value={apptDate}
                  onChange={(e) => setApptDate(e.target.value)}
                  className="w-full rounded-xl border border-[#B08D57]/40 bg-white px-4 py-2.5 text-sm outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#651C32] py-3 text-xs uppercase tracking-[0.16em] font-semibold text-[#FAF6ED] hover:bg-[#4E1426]"
                >
                  Confirm Virtual Appointment
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-[#B08D57]/25 bg-[#F1E9DA]/60 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-[var(--font-cormorant)] text-3xl sm:text-4xl font-semibold text-center text-[#651C32] mb-12">
            Words from Our Patrons
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {SILK_TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-3xl border border-[#B08D57]/30 bg-[#FAF6ED] p-7"
              >
                <p className="font-[var(--font-cormorant)] text-xl italic leading-relaxed text-[#292524]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-5 pt-4 border-t border-[#B08D57]/20">
                  <p className="text-sm font-semibold text-[#651C32]">{t.name}</p>
                  <p className="text-xs text-[#292524]/60">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#B08D57]/30 bg-[#651C32] text-[#FAF6ED]">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-6 py-10 text-xs">
          <p className="opacity-85">
            © 2026 Thanga Weaves — Luxury Heritage Demo by AlphaX Showcase.
          </p>
          <Link href="/" className="underline hover:text-[#B08D57]">
            Return to AlphaX Showcase
          </Link>
        </div>
      </footer>
    </div>
  );
}
