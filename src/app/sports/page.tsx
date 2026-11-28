"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Heart,
  Ruler,
  Search,
  ShoppingBag,
  Trophy,
} from "lucide-react";
import { SportsNavbar } from "@/components/sports/SportsNavbar";
import { AlphaXFooter } from "@/components/shared/AlphaXFooter";
import { RecentlyViewedSection } from "@/components/shared/RecentlyViewedSection";
import { SPORTS_CATEGORIES, SPORTS_PRODUCTS } from "@/data/sports";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { formatPrice } from "@/lib/format";

export default function SportsStorePage() {
  const { addToCart, toggleWishlist, isWishlisted } = useEcommerceStore();

  const [category, setCategory] = useState<string>("All");
  const [brand, setBrand] = useState<string>("All");
  const [gender, setGender] = useState<string>("All");
  const [skillLevel, setSkillLevel] = useState<string>("All");
  const [availability, setAvailability] = useState<"All" | "InStock">("All");
  const [maxPrice, setMaxPrice] = useState<number>(25000);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const [advisorSport, setAdvisorSport] = useState<"Cricket" | "Running Shoes" | "Gym Equipment" | "Badminton">("Running Shoes");
  const [sizeTab, setSizeTab] = useState<"footwear" | "apparel">("footwear");

  const filtered = useMemo(() => {
    const list = SPORTS_PRODUCTS.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (brand !== "All" && p.brand !== brand) return false;
      if (gender !== "All" && p.gender !== gender) return false;
      if (skillLevel !== "All" && p.skillLevel !== skillLevel) return false;
      if (availability === "InStock" && !p.inStock) return false;
      if (p.price > maxPrice) return false;
      if (
        search &&
        !`${p.name} ${p.category} ${p.brand} ${p.materialSpec}`
          .toLowerCase()
          .includes(search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
    if (sortBy === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [category, brand, gender, skillLevel, availability, maxPrice, search, sortBy]);

  const advisorItems = SPORTS_PRODUCTS.filter((p) => p.category === advisorSport).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F5F4EF] text-[#171717] font-[var(--font-inter)]">
      <SportsNavbar />

      {/* Energetic Athletic Hero */}
      <section className="bg-[#171717] text-[#F5F4EF]">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-12 items-center gap-10 px-6 py-16 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <span className="inline-block bg-[#C95C28] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-white">
              Pro Performance Series
            </span>
            <h1 className="mt-5 font-[var(--font-barlow)] text-6xl sm:text-7xl font-bold uppercase tracking-tight leading-[0.95]">
              Built for Matchday Speed.
            </h1>
            <p className="mt-5 max-w-lg text-sm sm:text-base text-neutral-300 leading-relaxed">
              Carbon-plated race footwear, Grade-1 English willow cricket gear, and commercial-grade strength equipment tested for peak output.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 rounded-full bg-[#C95C28] px-7 py-3.5 text-xs uppercase tracking-wider font-bold text-white hover:bg-[#B04D1F]"
              >
                <span>Shop All Gear</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#advisor"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-xs uppercase tracking-wider font-bold hover:border-white"
              >
                <Trophy className="h-4 w-4" />
                <span>Gear Advisor</span>
              </a>
            </div>
          </motion.div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
              <Image
                src="/images/sports/hero-sports.jpg"
                alt="Apex Athletics carbon running shoes"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Sport Strip */}
      <section className="border-b border-[#171717]/10 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-5 flex flex-wrap gap-2">
          {SPORTS_CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                category === c
                  ? "bg-[#171717] text-white"
                  : "bg-[#F5F4EF] text-[#171717] hover:bg-[#C95C28]/15"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* Filters & Catalog */}
      <section id="catalog" className="mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-2xl border border-[#171717]/12 bg-white p-5 mb-8 space-y-3">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6 items-center">
            <div className="relative lg:col-span-2">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-[#777777]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search carbon shoes, willow bat, kettlebell..."
                className="w-full rounded-xl border border-[#171717]/15 bg-[#F5F4EF] pl-10 pr-3 py-2.5 text-xs outline-none"
              />
            </div>
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="rounded-xl border border-[#171717]/15 bg-[#F5F4EF] px-3 py-2.5 text-xs font-semibold outline-none"
            >
              <option value="All">All Brands</option>
              <option value="Apex Pro">Apex Pro</option>
              <option value="Strider">Strider</option>
              <option value="Vanguard">Vanguard</option>
              <option value="AeroCore">AeroCore</option>
            </select>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="rounded-xl border border-[#171717]/15 bg-[#F5F4EF] px-3 py-2.5 text-xs font-semibold outline-none"
            >
              <option value="All">All Genders</option>
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Unisex">Unisex</option>
            </select>
            <select
              value={skillLevel}
              onChange={(e) => setSkillLevel(e.target.value)}
              className="rounded-xl border border-[#171717]/15 bg-[#F5F4EF] px-3 py-2.5 text-xs font-semibold outline-none"
            >
              <option value="All">All Skill Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Pro">Pro</option>
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="rounded-xl border border-[#171717]/15 bg-[#F5F4EF] px-3 py-2.5 text-xs font-semibold outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
            <label className="inline-flex items-center gap-2 font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={availability === "InStock"}
                onChange={(e) => setAvailability(e.target.checked ? "InStock" : "All")}
                className="accent-[#C95C28]"
              />
              <span>In-Stock Gear Only</span>
            </label>
            <div className="flex items-center gap-3">
              <span>Max Price: {formatPrice(maxPrice)}</span>
              <input
                type="range"
                min={1000}
                max={25000}
                step={500}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="accent-[#C95C28]"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item) => {
            const wishlisted = isWishlisted("sports", item.id);
            return (
              <div
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#171717]/12 bg-white transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#171717]/5">
                  <Link href={`/sports/product/${item.slug}`}>
                    <Image
                      src={item.images[0]}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <span className="absolute top-3 left-3 rounded bg-[#171717] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    {item.skillLevel}
                  </span>
                  <button
                    onClick={() =>
                      toggleWishlist({
                        storeId: "sports",
                        productId: item.id,
                        slug: item.slug,
                        name: item.name,
                        image: item.images[0],
                        price: item.price,
                        category: item.category,
                      })
                    }
                    className="absolute top-3 right-3 rounded-full bg-white/90 p-2"
                    aria-label="Wishlist"
                  >
                    <Heart className={`h-4 w-4 ${wishlisted ? "fill-[#C95C28] text-[#C95C28]" : ""}`} />
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider text-[#C95C28]">
                    <span>{item.brand}</span>
                    <span className="text-[#777777]">{item.equipmentWeight}</span>
                  </div>
                  <Link
                    href={`/sports/product/${item.slug}`}
                    className="mt-1 font-[var(--font-barlow)] text-2xl font-bold uppercase tracking-tight hover:text-[#C95C28]"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1.5 flex-1 text-xs text-[#777777] line-clamp-2">
                    {item.shortDescription}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-[#171717]/10 pt-3.5">
                    <span className="text-base font-bold">{formatPrice(item.price)}</span>
                    <button
                      onClick={() =>
                        addToCart({
                          storeId: "sports",
                          productId: item.id,
                          slug: item.slug,
                          name: item.name,
                          image: item.images[0],
                          unitPrice: item.price,
                          quantity: 1,
                          options: {
                            Size: item.sizes[0],
                            Level: item.skillLevel,
                          },
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#171717] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#C95C28]"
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

      {/* Sport-Specific Gear Advisor + Interactive Size Guide */}
      <section id="advisor" className="border-t border-[#171717]/12 bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C95C28]">
              Equipment Recommendations
            </p>
            <h2 className="mt-2 font-[var(--font-barlow)] text-4xl font-bold uppercase">
              Sport-Specific Kit Builder
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {(["Running Shoes", "Cricket", "Gym Equipment", "Badminton"] as const).map((sp) => (
                <button
                  key={sp}
                  onClick={() => setAdvisorSport(sp)}
                  className={`rounded-full px-4 py-2 text-xs font-bold uppercase ${
                    advisorSport === sp ? "bg-[#C95C28] text-white" : "bg-[#F5F4EF]"
                  }`}
                >
                  {sp}
                </button>
              ))}
            </div>
            <div className="mt-6 grid sm:grid-cols-3 gap-4">
              {advisorItems.map((it) => (
                <Link
                  key={it.id}
                  href={`/sports/product/${it.slug}`}
                  className="rounded-2xl border border-[#171717]/12 bg-[#F5F4EF] p-3.5 hover:border-[#C95C28]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl mb-2.5">
                    <Image src={it.images[0]} alt={it.name} fill className="object-cover" />
                  </div>
                  <p className="font-[var(--font-barlow)] text-lg font-bold uppercase leading-tight">
                    {it.name}
                  </p>
                  <p className="text-xs font-bold text-[#C95C28] mt-1">{formatPrice(it.price)}</p>
                </Link>
              ))}
            </div>
          </div>

          <div id="size-guide" className="lg:col-span-5 rounded-2xl border border-[#171717]/15 bg-[#F5F4EF] p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center gap-2 font-[var(--font-barlow)] text-2xl font-bold uppercase">
                <Ruler className="h-5 w-5 text-[#C95C28]" />
                Interactive Size Guide
              </span>
              <div className="inline-flex rounded-full bg-white p-1 text-xs font-bold">
                <button
                  onClick={() => setSizeTab("footwear")}
                  className={`rounded-full px-3 py-1 ${sizeTab === "footwear" ? "bg-[#171717] text-white" : ""}`}
                >
                  Footwear
                </button>
                <button
                  onClick={() => setSizeTab("apparel")}
                  className={`rounded-full px-3 py-1 ${sizeTab === "apparel" ? "bg-[#171717] text-white" : ""}`}
                >
                  Apparel
                </button>
              </div>
            </div>

            {sizeTab === "footwear" ? (
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-black/10 text-[#777777]">
                    <th className="py-2">UK</th>
                    <th className="py-2">EU</th>
                    <th className="py-2">Foot Length (cm)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10 font-medium">
                  <tr><td className="py-2">UK 7</td><td>41</td><td>25.5 cm</td></tr>
                  <tr><td className="py-2">UK 8</td><td>42</td><td>26.3 cm</td></tr>
                  <tr><td className="py-2">UK 9</td><td>43.5</td><td>27.2 cm</td></tr>
                  <tr><td className="py-2">UK 10</td><td>45</td><td>28.0 cm</td></tr>
                </tbody>
              </table>
            ) : (
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-black/10 text-[#777777]">
                    <th className="py-2">Size</th>
                    <th className="py-2">Chest (in)</th>
                    <th className="py-2">Waist (in)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10 font-medium">
                  <tr><td className="py-2">S</td><td>36–38&quot;</td><td>29–31&quot;</td></tr>
                  <tr><td className="py-2">M</td><td>38–40&quot;</td><td>31–33&quot;</td></tr>
                  <tr><td className="py-2">L</td><td>40–42&quot;</td><td>33–35&quot;</td></tr>
                  <tr><td className="py-2">XL</td><td>42–44&quot;</td><td>35–38&quot;</td></tr>
                </tbody>
              </table>
            )}
          </div>
        </div>
      </section>

      <RecentlyViewedSection
        storeId="sports"
        headingClass="font-[var(--font-barlow)] text-3xl font-bold uppercase"
        cardClass="rounded-2xl border border-[#171717]/12 bg-white p-3"
      />
      <AlphaXFooter storeName="Apex Athletics" className="bg-[#171717] text-[#F5F4EF]" />
    </div>
  );
}
