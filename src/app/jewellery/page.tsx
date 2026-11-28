"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Heart,
  Search,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { JewelleryNavbar } from "@/components/jewellery/JewelleryNavbar";
import { AlphaXFooter } from "@/components/shared/AlphaXFooter";
import { RecentlyViewedSection } from "@/components/shared/RecentlyViewedSection";
import {
  JEWELLERY_CATEGORIES,
  JEWELLERY_PRODUCTS,
  SAMPLE_GOLD_RATES,
} from "@/data/jewellery";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { formatPrice } from "@/lib/format";

export default function JewelleryStorePage() {
  const { addToCart, toggleWishlist, isWishlisted, pushToast } = useEcommerceStore();

  const [category, setCategory] = useState<string>("All");
  const [metal, setMetal] = useState<string>("All");
  const [purity, setPurity] = useState<string>("All");
  const [occasion, setOccasion] = useState<string>("All");
  const [maxPrice, setMaxPrice] = useState<number>(300000);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const [apptBooked, setApptBooked] = useState(false);
  const [apptName, setApptName] = useState("");
  const [apptDate, setApptDate] = useState("2026-12-08");
  const [apptTime, setApptTime] = useState("11:30 AM");

  const filtered = useMemo(() => {
    const list = JEWELLERY_PRODUCTS.filter((j) => {
      if (category !== "All" && j.category !== category) return false;
      if (metal !== "All" && j.metalType !== metal) return false;
      if (purity !== "All" && j.purity !== purity) return false;
      if (occasion !== "All" && j.occasion !== occasion) return false;
      if (j.price > maxPrice) return false;
      if (
        search &&
        !`${j.name} ${j.metalType} ${j.stoneDetails}`.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
    if (sortBy === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [category, metal, purity, occasion, maxPrice, search, sortBy]);

  const bridalItems = JEWELLERY_PRODUCTS.filter((j) => j.isBridal).slice(0, 4);

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#242424] font-[var(--font-jost)]">
      <JewelleryNavbar />

      {/* Emerald Luxury Hero */}
      <section className="bg-[#123C32] text-[#FAF7F0]">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-12 items-center gap-10 px-6 py-16 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <p className="text-xs uppercase tracking-[0.26em] text-[#C5A46D] font-medium">
              Fine Gold • Solitaires • Heritage Bridal
            </p>
            <h1 className="mt-5 font-[var(--font-bodoni)] text-5xl sm:text-6xl font-semibold leading-[1.05]">
              Sculpted Light in Pure Gold.
            </h1>
            <p className="mt-5 max-w-lg text-sm sm:text-base text-[#FAF7F0]/80 leading-relaxed">
              Restrained architectural silhouettes, Zambian emerald accents, and heirloom 22K goldsmithing crafted for generations.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 rounded-full bg-[#C5A46D] px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold text-[#123C32] hover:bg-[#d2b37f]"
              >
                <span>Explore Vault</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#appointment"
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F0]/35 px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold hover:border-[#FAF7F0]"
              >
                <Calendar className="h-4 w-4" />
                <span>Private Viewing</span>
              </a>
            </div>
          </motion.div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3.6] overflow-hidden rounded-2xl border border-[#C5A46D]/40 shadow-2xl">
              <Image
                src="/images/jewellery/hero-jewellery.jpg"
                alt="Aurelia Jewels emerald and champagne gold necklace"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sample Gold Rate Disclaimer Strip */}
      <section className="border-b border-[#C5A46D]/30 bg-[#EFE9DC]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-3.5 text-xs">
          <div className="flex flex-wrap items-center gap-5 font-medium">
            <span className="text-[#123C32] font-semibold uppercase tracking-wider">
              Sample Gold Rate (Demo):
            </span>
            <span>22K (916): {formatPrice(SAMPLE_GOLD_RATES.rate22kPerGram)}/g</span>
            <span>18K (750): {formatPrice(SAMPLE_GOLD_RATES.rate18kPerGram)}/g</span>
            <span>925 Silver: {formatPrice(SAMPLE_GOLD_RATES.rateSilverPerGram)}/g</span>
          </div>
          <span className="text-[11px] text-[#242424]/65 italic">
            {SAMPLE_GOLD_RATES.disclaimer}
          </span>
        </div>
      </section>

      {/* Filters & Catalog */}
      <section id="catalog" className="mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-2xl border border-[#C5A46D]/35 bg-white p-5 mb-10 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6 items-center">
            <div className="relative lg:col-span-2">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-[#242424]/45" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search rings, emerald, 22K..."
                className="w-full rounded-xl border border-[#C5A46D]/40 bg-[#FAF7F0] pl-10 pr-3 py-2.5 text-xs outline-none"
              />
            </div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-[#C5A46D]/40 bg-[#FAF7F0] px-3 py-2.5 text-xs font-medium outline-none"
            >
              {JEWELLERY_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select
              value={metal}
              onChange={(e) => setMetal(e.target.value)}
              className="rounded-xl border border-[#C5A46D]/40 bg-[#FAF7F0] px-3 py-2.5 text-xs font-medium outline-none"
            >
              <option value="All">All Metals</option>
              <option value="Yellow Gold">Yellow Gold</option>
              <option value="Rose Gold">Rose Gold</option>
              <option value="White Gold">White Gold</option>
              <option value="Sterling Silver">Sterling Silver</option>
            </select>
            <select
              value={purity}
              onChange={(e) => setPurity(e.target.value)}
              className="rounded-xl border border-[#C5A46D]/40 bg-[#FAF7F0] px-3 py-2.5 text-xs font-medium outline-none"
            >
              <option value="All">All Purities</option>
              <option value="22K (916)">22K (916)</option>
              <option value="18K (750)">18K (750)</option>
              <option value="14K (585)">14K (585)</option>
              <option value="925 Silver">925 Silver</option>
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="rounded-xl border border-[#C5A46D]/40 bg-[#FAF7F0] px-3 py-2.5 text-xs font-medium outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#C5A46D]/20 pt-3.5 text-xs">
            <div className="flex flex-wrap gap-2">
              {["All", "Bridal", "Everyday Elegance", "Festive", "Gifting"].map((occ) => (
                <button
                  key={occ}
                  onClick={() => setOccasion(occ)}
                  className={`rounded-full px-3.5 py-1 transition-all ${
                    occasion === occ
                      ? "bg-[#123C32] text-[#FAF7F0]"
                      : "bg-[#FAF7F0] border border-[#C5A46D]/40"
                  }`}
                >
                  {occ === "All" ? "All Occasions" : occ}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <span>Up to {formatPrice(maxPrice)}</span>
              <input
                type="range"
                min={5000}
                max={300000}
                step={5000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="accent-[#123C32]"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item) => {
            const wishlisted = isWishlisted("jewellery", item.id);
            return (
              <div
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#C5A46D]/30 bg-white transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-square overflow-hidden bg-[#EFE9DC]">
                  <Link href={`/jewellery/product/${item.slug}`}>
                    <Image
                      src={item.images[0]}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </Link>
                  {item.badge && (
                    <span className="absolute top-3 left-3 rounded-full bg-[#123C32] px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-[#FAF7F0]">
                      {item.badge}
                    </span>
                  )}
                  <button
                    onClick={() =>
                      toggleWishlist({
                        storeId: "jewellery",
                        productId: item.id,
                        slug: item.slug,
                        name: item.name,
                        image: item.images[0],
                        price: item.price,
                        category: item.category,
                      })
                    }
                    className="absolute top-3 right-3 rounded-full bg-[#FAF7F0]/90 p-2 text-[#123C32]"
                    aria-label="Wishlist"
                  >
                    <Heart className={`h-4 w-4 ${wishlisted ? "fill-[#C5A46D] text-[#123C32]" : ""}`} />
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex justify-between text-[11px] uppercase tracking-wider text-[#C5A46D] font-semibold">
                    <span>{item.purity}</span>
                    <span>{item.weightGrams}g</span>
                  </div>
                  <Link
                    href={`/jewellery/product/${item.slug}`}
                    className="mt-1.5 font-[var(--font-bodoni)] text-xl font-semibold text-[#123C32] hover:underline leading-snug"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-2 flex-1 text-xs text-[#242424]/70 line-clamp-2">
                    {item.shortDescription}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-[#C5A46D]/20 pt-3.5">
                    <span className="text-base font-bold text-[#123C32]">
                      {formatPrice(item.price)}
                    </span>
                    <button
                      onClick={() =>
                        addToCart({
                          storeId: "jewellery",
                          productId: item.id,
                          slug: item.slug,
                          name: item.name,
                          image: item.images[0],
                          unitPrice: item.price,
                          quantity: 1,
                          options: {
                            Purity: item.purity,
                            Size: item.sizes[0],
                          },
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#123C32] px-3.5 py-2 text-xs font-medium text-[#FAF7F0] hover:bg-[#0D2B24]"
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

      {/* Bridal Vault Strip */}
      <section id="bridal" className="border-y border-[#C5A46D]/30 bg-[#EFE9DC]/65 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#123C32] font-semibold mb-2">
            <Sparkles className="h-3.5 w-3.5 text-[#C5A46D]" />
            <span>Heirloom Bridal Suite</span>
          </div>
          <h2 className="font-[var(--font-bodoni)] text-3xl sm:text-4xl font-semibold text-[#123C32] mb-8">
            Bridal Signature Pieces
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bridalItems.map((b) => (
              <Link
                key={b.id}
                href={`/jewellery/product/${b.slug}`}
                className="rounded-2xl border border-[#C5A46D]/30 bg-white p-4 hover:shadow-md transition-all"
              >
                <div className="relative aspect-square overflow-hidden rounded-xl mb-3">
                  <Image src={b.images[0]} alt={b.name} fill className="object-cover" />
                </div>
                <p className="font-[var(--font-bodoni)] text-lg font-semibold text-[#123C32]">{b.name}</p>
                <p className="text-xs font-bold mt-1">{formatPrice(b.price)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Showroom Appointment Booking */}
      <section id="appointment" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 rounded-2xl border border-[#C5A46D]/40 bg-white p-8 sm:p-12 lg:grid-cols-2 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C5A46D] font-semibold">
              Private Salon Experience
            </p>
            <h2 className="mt-2 font-[var(--font-bodoni)] text-3xl sm:text-4xl font-semibold text-[#123C32]">
              Book a Showroom Appointment
            </h2>
            <p className="mt-3 text-sm text-[#242424]/75 leading-relaxed">
              Experience our bridal vaults in person or via private video consultation with a senior gemologist (demonstration booking).
            </p>
          </div>

          <div className="rounded-2xl bg-[#FAF7F0] p-6 border border-[#C5A46D]/30">
            {apptBooked ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#123C32] mb-3" />
                <p className="font-[var(--font-bodoni)] text-2xl font-semibold">
                  Appointment Reserved (Demo)
                </p>
                <p className="text-xs text-[#242424]/70 mt-1">
                  {apptName || "Guest"} • {apptDate} at {apptTime}
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setApptBooked(true);
                  pushToast({
                    storeId: "jewellery",
                    title: "Showroom visit booked (Demo)",
                    description: `${apptDate} at ${apptTime}`,
                  });
                }}
                className="space-y-3.5"
              >
                <input
                  required
                  type="text"
                  value={apptName}
                  onChange={(e) => setApptName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full rounded-xl border border-[#C5A46D]/40 bg-white px-4 py-2.5 text-sm outline-none"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    required
                    type="date"
                    value={apptDate}
                    onChange={(e) => setApptDate(e.target.value)}
                    className="rounded-xl border border-[#C5A46D]/40 bg-white px-3 py-2.5 text-sm outline-none"
                  />
                  <select
                    value={apptTime}
                    onChange={(e) => setApptTime(e.target.value)}
                    className="rounded-xl border border-[#C5A46D]/40 bg-white px-3 py-2.5 text-sm outline-none"
                  >
                    <option>11:30 AM</option>
                    <option>2:30 PM</option>
                    <option>5:00 PM</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#123C32] py-3 text-xs uppercase tracking-[0.16em] font-semibold text-[#FAF7F0] hover:bg-[#0D2B24]"
                >
                  Confirm Demo Appointment
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <RecentlyViewedSection
        storeId="jewellery"
        headingClass="font-[var(--font-bodoni)] text-3xl font-semibold text-[#123C32]"
        cardClass="rounded-2xl border border-[#C5A46D]/30 bg-white p-3"
      />
      <AlphaXFooter storeName="Aurelia Jewels" className="bg-[#123C32] text-[#FAF7F0]" />
    </div>
  );
}
