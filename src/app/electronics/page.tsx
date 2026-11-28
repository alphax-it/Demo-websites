"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  GitCompare,
  Heart,
  Search,
  ShoppingBag,
  Star,
  X,
} from "lucide-react";
import { ElectronicsNavbar } from "@/components/electronics/ElectronicsNavbar";
import { AlphaXFooter } from "@/components/shared/AlphaXFooter";
import { RecentlyViewedSection } from "@/components/shared/RecentlyViewedSection";
import {
  ELECTRONICS_CATEGORIES,
  ELECTRONICS_PRODUCTS,
} from "@/data/electronics";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { formatPrice } from "@/lib/format";

export default function ElectronicsStorePage() {
  const { addToCart, toggleWishlist, isWishlisted, pushToast } = useEcommerceStore();

  const [category, setCategory] = useState<string>("All");
  const [brand, setBrand] = useState<string>("All");
  const [ramFilter, setRamFilter] = useState<string>("All");
  const [availability, setAvailability] = useState<"All" | "InStock">("All");
  const [maxPrice, setMaxPrice] = useState<number>(200000);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const [compareIds, setCompareIds] = useState<string[]>(["elec-1", "elec-2"]);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) {
        pushToast({
          storeId: "electronics",
          title: "Compare limit: 3 devices",
          description: "Remove one device before adding another.",
        });
        return prev;
      }
      return [...prev, id];
    });
  };

  const compareItems = ELECTRONICS_PRODUCTS.filter((p) => compareIds.includes(p.id));

  const filtered = useMemo(() => {
    const list = ELECTRONICS_PRODUCTS.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (brand !== "All" && p.brand !== brand) return false;
      if (ramFilter !== "All" && !p.ram.includes(ramFilter)) return false;
      if (availability === "InStock" && !p.inStock) return false;
      if (p.price > maxPrice) return false;
      if (
        search &&
        !`${p.name} ${p.brand} ${p.specs.processor} ${p.features.join(" ")}`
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
  }, [category, brand, ramFilter, availability, maxPrice, search, sortBy]);

  return (
    <div className="min-h-screen bg-white text-[#181818] font-[var(--font-inter)]">
      <ElectronicsNavbar />

      {/* Precision Tech Hero */}
      <section className="bg-[#181818] text-white">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-12 items-center gap-10 px-6 py-16 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <span className="inline-block rounded-full bg-[#3158D4]/25 border border-[#3158D4]/60 px-3.5 py-1 text-xs font-semibold text-[#93B4FF]">
              V4 Silicon Series • 2026 Lineup
            </span>
            <h1 className="mt-5 font-[var(--font-space)] text-5xl sm:text-6xl font-bold tracking-tight leading-[1.04]">
              Engineered Without Compromise.
            </h1>
            <p className="mt-5 text-sm sm:text-base text-neutral-300 leading-relaxed">
              Precision-milled laptops, titanium smartphones, and studio-grade acoustic hardware. Compare up to three devices side-by-side.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 rounded-full bg-[#3158D4] px-7 py-3.5 text-xs uppercase tracking-wider font-semibold text-white hover:bg-[#2546B0]"
              >
                <span>Shop Hardware</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#compare"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-xs uppercase tracking-wider font-semibold hover:border-white"
              >
                <GitCompare className="h-4 w-4" />
                <span>Compare ({compareItems.length}/3)</span>
              </a>
            </div>
          </motion.div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/15">
              <Image
                src="/images/electronics/hero-electronics.jpg"
                alt="Volt Studio flagship hardware"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Strip */}
      <section className="border-b border-[#181818]/10 bg-[#E9EBEF]/45">
        <div className="mx-auto max-w-7xl px-6 py-5 flex flex-wrap gap-2">
          {ELECTRONICS_CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                category === c
                  ? "bg-[#181818] text-white"
                  : "bg-white border border-[#181818]/10 hover:border-[#3158D4]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* Filters & Catalog */}
      <section id="catalog" className="mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-2xl border border-[#181818]/10 bg-[#E9EBEF]/40 p-5 mb-8">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 items-center">
            <div className="relative">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-neutral-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search OLED, 5G, ANC..."
                className="w-full rounded-xl border border-[#181818]/15 bg-white pl-10 pr-3 py-2.5 text-xs outline-none"
              />
            </div>
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="rounded-xl border border-[#181818]/15 bg-white px-3 py-2.5 text-xs font-medium outline-none"
            >
              <option value="All">All Brands</option>
              <option value="Volt">Volt</option>
              <option value="Aether">Aether</option>
              <option value="Kinetix">Kinetix</option>
              <option value="Nova">Nova</option>
              <option value="Pulse">Pulse</option>
            </select>
            <select
              value={ramFilter}
              onChange={(e) => setRamFilter(e.target.value)}
              className="rounded-xl border border-[#181818]/15 bg-white px-3 py-2.5 text-xs font-medium outline-none"
            >
              <option value="All">Any Memory / Core</option>
              <option value="32GB">32GB RAM</option>
              <option value="16GB">16GB RAM</option>
              <option value="12GB">12GB RAM</option>
              <option value="8GB">8GB RAM</option>
            </select>
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value as "All" | "InStock")}
              className="rounded-xl border border-[#181818]/15 bg-white px-3 py-2.5 text-xs font-medium outline-none"
            >
              <option value="All">All Stock</option>
              <option value="InStock">In Stock Only</option>
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="rounded-xl border border-[#181818]/15 bg-white px-3 py-2.5 text-xs font-medium outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
          <div className="mt-3 flex items-center justify-end gap-3 text-xs">
            <span>Max Price: {formatPrice(maxPrice)}</span>
            <input
              type="range"
              min={5000}
              max={200000}
              step={5000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="accent-[#3158D4]"
            />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item) => {
            const wishlisted = isWishlisted("electronics", item.id);
            const compared = compareIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#181818]/12 bg-white transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#E9EBEF]/50">
                  <Link href={`/electronics/product/${item.slug}`}>
                    <Image
                      src={item.images[0]}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  {item.badge && (
                    <span className="absolute top-3 left-3 rounded-md bg-[#181818] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                      {item.badge}
                    </span>
                  )}
                  <button
                    onClick={() =>
                      toggleWishlist({
                        storeId: "electronics",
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
                    <Heart className={`h-4 w-4 ${wishlisted ? "fill-[#3158D4] text-[#3158D4]" : ""}`} />
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#3158D4]">
                    <span>{item.brand}</span>
                    <span className="inline-flex items-center gap-1 text-[#181818]">
                      <Star className="h-3 w-3 fill-[#3158D4] text-[#3158D4]" />
                      {item.rating}
                    </span>
                  </div>
                  <Link
                    href={`/electronics/product/${item.slug}`}
                    className="mt-1 font-[var(--font-space)] text-lg font-bold hover:text-[#3158D4]"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1.5 flex-1 text-xs text-neutral-600 line-clamp-2">
                    {item.shortDescription}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1">
                    {item.features.slice(0, 2).map((f) => (
                      <span key={f} className="rounded bg-[#E9EBEF] px-2 py-0.5 text-[10px] font-medium">
                        {f}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#181818]/10 pt-3.5">
                    <span className="text-base font-bold">{formatPrice(item.price)}</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => toggleCompare(item.id)}
                        className={`rounded-full border px-2.5 py-1.5 text-[11px] font-semibold ${
                          compared
                            ? "border-[#3158D4] bg-[#3158D4]/10 text-[#3158D4]"
                            : "border-neutral-200 text-neutral-600"
                        }`}
                        title="Compare specifications"
                      >
                        {compared ? "Comparing" : "Compare"}
                      </button>
                      <button
                        onClick={() =>
                          addToCart({
                            storeId: "electronics",
                            productId: item.id,
                            slug: item.slug,
                            name: item.name,
                            image: item.images[0],
                            unitPrice: item.price,
                            quantity: 1,
                            options: {
                              Storage: item.storageOptions[0].label,
                              Color: item.colorVariants[0].name,
                            },
                          })
                        }
                        className="rounded-full bg-[#181818] p-2 text-white hover:bg-[#3158D4]"
                        aria-label="Add to bag"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Side-by-Side 3-Device Comparison Matrix */}
      <section id="compare" className="border-t border-[#181818]/10 bg-[#E9EBEF]/55 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3158D4]">
                Technical Matrix
              </p>
              <h2 className="mt-2 font-[var(--font-space)] text-3xl font-bold">
                Side-by-Side Device Comparison ({compareItems.length}/3)
              </h2>
            </div>
            <p className="text-xs text-neutral-600">
              Click &ldquo;Compare&rdquo; on any product card above to swap devices.
            </p>
          </div>

          {compareItems.length === 0 ? (
            <div className="rounded-2xl border border-[#181818]/10 bg-white p-10 text-center text-sm text-neutral-500">
              Select up to 3 devices from the catalog above to compare specifications.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-[#181818]/12 bg-white">
              <table className="w-full min-w-[640px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[#181818]/10">
                    <th className="p-4 font-semibold text-neutral-500 w-40">Specification</th>
                    {compareItems.map((dev) => (
                      <th key={dev.id} className="p-4 align-top">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/electronics/product/${dev.slug}`}
                            className="font-[var(--font-space)] text-base font-bold text-[#181818] hover:text-[#3158D4]"
                          >
                            {dev.name}
                          </Link>
                          <button
                            onClick={() => toggleCompare(dev.id)}
                            className="text-neutral-400 hover:text-neutral-900"
                            aria-label="Remove from comparison"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-sm font-bold text-[#3158D4] mt-1">
                          {formatPrice(dev.price)}
                        </p>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#181818]/10">
                  {[
                    { label: "Processor", get: (d: typeof compareItems[0]) => d.specs.processor },
                    { label: "Display", get: (d: typeof compareItems[0]) => d.specs.display },
                    { label: "Memory / RAM", get: (d: typeof compareItems[0]) => d.ram },
                    { label: "Battery", get: (d: typeof compareItems[0]) => d.specs.battery },
                    { label: "Connectivity", get: (d: typeof compareItems[0]) => d.specs.connectivity },
                    { label: "Weight", get: (d: typeof compareItems[0]) => d.specs.weight },
                    { label: "Warranty", get: (d: typeof compareItems[0]) => d.warranty },
                  ].map((row) => (
                    <tr key={row.label} className="hover:bg-[#E9EBEF]/30">
                      <td className="p-4 font-semibold text-neutral-600">{row.label}</td>
                      {compareItems.map((dev) => (
                        <td key={dev.id} className="p-4 text-neutral-900">
                          {row.get(dev)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      <RecentlyViewedSection
        storeId="electronics"
        headingClass="font-[var(--font-space)] text-2xl font-bold"
        cardClass="rounded-2xl border border-[#181818]/12 bg-white p-3"
      />
      <AlphaXFooter storeName="Volt Studio" className="bg-[#181818] text-white" />
    </div>
  );
}
