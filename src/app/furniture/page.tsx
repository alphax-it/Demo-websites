"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  Ruler,
  Search,
  ShoppingBag,
  Upload,
  X,
} from "lucide-react";
import { FurnitureNavbar } from "@/components/furniture/FurnitureNavbar";
import { AlphaXFooter } from "@/components/shared/AlphaXFooter";
import { RecentlyViewedSection } from "@/components/shared/RecentlyViewedSection";
import {
  FURNITURE_CATEGORIES,
  FURNITURE_PRODUCTS,
} from "@/data/furniture";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { formatPrice } from "@/lib/format";

export default function FurnitureStorePage() {
  const { addToCart, toggleWishlist, isWishlisted, pushToast } = useEcommerceStore();

  const [category, setCategory] = useState<string>("All");
  const [room, setRoom] = useState<string>("All");
  const [material, setMaterial] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [quoteType, setQuoteType] = useState("Dining Table");
  const [quoteDims, setQuoteDims] = useState("200 x 100 x 76 cm");
  const [quoteMaterial, setQuoteMaterial] = useState("American Walnut");
  const [quoteBudget, setQuoteBudget] = useState("₹60,000 – ₹1,20,000");
  const [quotePreview, setQuotePreview] = useState<string | null>(null);

  const rooms = ["All", "Living Room", "Bedroom", "Dining", "Workspace", "Entryway"];
  const materials = [
    "All",
    "American Walnut",
    "White Oak",
    "Bouclé & Timber",
    "Travertine & Brass",
    "Linen & Teak",
  ];

  const filtered = useMemo(() => {
    const list = FURNITURE_PRODUCTS.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (room !== "All" && p.room !== room) return false;
      if (material !== "All" && p.material !== material) return false;
      if (
        search &&
        !`${p.name} ${p.category} ${p.material}`.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
    if (sortBy === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [category, room, material, search, sortBy]);

  const designerItems = FURNITURE_PRODUCTS.filter((p) => p.isDesigner);

  const handleQuoteUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setQuotePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#3A2B23] font-[var(--font-inter)]">
      <FurnitureNavbar />

      {/* Architectural Hero */}
      <section className="border-b border-[#604638]/15 bg-[#E8DFD1]/45">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-12 items-center gap-10 px-6 py-16 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <p className="text-xs uppercase tracking-[0.22em] text-[#747C59] font-semibold">
              Timber • Stone • Linen
            </p>
            <h1 className="mt-4 font-[var(--font-cormorant)] text-5xl sm:text-6xl font-semibold leading-[1.04] text-[#604638]">
              Quiet Luxury for Considered Spaces.
            </h1>
            <p className="mt-5 text-sm sm:text-base text-[#604638]/80 leading-relaxed">
              Solid American walnut, kiln-dried white oak, and Roman travertine pieces crafted for calm contemporary living.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 rounded-full bg-[#604638] px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#FAF8F4] hover:bg-[#4A362B]"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                onClick={() => {
                  setQuoteSubmitted(false);
                  setQuoteModalOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#604638]/30 bg-white/80 px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#604638] hover:border-[#604638]"
              >
                <Ruler className="h-4 w-4" />
                <span>Custom Furniture Quote</span>
              </button>
            </div>
          </motion.div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#604638]/15 shadow-xl">
              <Image
                src="/images/furniture/hero-furniture.jpg"
                alt="Oak & Origin minimalist living room"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Room */}
      <section id="rooms" className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-[#747C59] font-semibold">
          Curated Interiors
        </p>
        <h2 className="mt-2 font-[var(--font-cormorant)] text-3xl sm:text-4xl font-semibold text-[#604638] mb-8">
          Shop by Room
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {rooms.map((r) => (
            <button
              key={r}
              onClick={() => setRoom(r)}
              className={`rounded-full px-5 py-2.5 text-xs font-medium transition-all ${
                room === r
                  ? "bg-[#604638] text-[#FAF8F4]"
                  : "border border-[#604638]/20 bg-[#E8DFD1]/50 text-[#604638] hover:bg-[#E8DFD1]"
              }`}
            >
              {r === "All" ? "All Rooms" : r}
            </button>
          ))}
        </div>
      </section>

      {/* Search, Material Filter, Category & Catalog */}
      <section id="catalog" className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-2xl border border-[#604638]/15 bg-white p-5 mb-8 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-[#604638]/50" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search sofas, walnut, travertine..."
                className="w-full rounded-xl border border-[#604638]/20 bg-[#FAF8F4] pl-10 pr-3 py-2.5 text-xs outline-none focus:border-[#604638]"
              />
            </div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-[#604638]/20 bg-[#FAF8F4] px-3 py-2.5 text-xs font-medium outline-none"
            >
              {FURNITURE_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
              className="rounded-xl border border-[#604638]/20 bg-[#FAF8F4] px-3 py-2.5 text-xs font-medium outline-none"
            >
              {materials.map((m) => (
                <option key={m} value={m}>
                  {m === "All" ? "All Materials" : m}
                </option>
              ))}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="rounded-xl border border-[#604638]/20 bg-[#FAF8F4] px-3 py-2.5 text-xs font-medium outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const wishlisted = isWishlisted("furniture", item.id);
            return (
              <div
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#604638]/15 bg-white transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#E8DFD1]/40">
                  <Link href={`/furniture/product/${item.slug}`}>
                    <Image
                      src={item.images[0]}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </Link>
                  {item.badge && (
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-[#FAF8F4]/95 px-3 py-1 text-[11px] font-semibold text-[#604638]">
                      {item.badge}
                    </span>
                  )}
                  <button
                    onClick={() =>
                      toggleWishlist({
                        storeId: "furniture",
                        productId: item.id,
                        slug: item.slug,
                        name: item.name,
                        image: item.images[0],
                        price: item.price,
                        category: item.category,
                      })
                    }
                    className="absolute top-3.5 right-3.5 rounded-full bg-[#FAF8F4]/90 p-2 text-[#604638]"
                    aria-label="Wishlist furniture"
                  >
                    <Heart className={`h-4 w-4 ${wishlisted ? "fill-[#747C59] text-[#747C59]" : ""}`} />
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#747C59] font-semibold">
                    <span>{item.room}</span>
                    <span>{item.material}</span>
                  </div>
                  <Link
                    href={`/furniture/product/${item.slug}`}
                    className="mt-1.5 font-[var(--font-cormorant)] text-2xl font-semibold text-[#604638] hover:underline"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-2 flex-1 text-xs text-[#604638]/75 line-clamp-2">
                    {item.shortDescription}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-[#604638]/10 pt-3.5">
                    <span className="text-base font-bold text-[#604638]">
                      {formatPrice(item.price)}
                    </span>
                    <button
                      onClick={() =>
                        addToCart({
                          storeId: "furniture",
                          productId: item.id,
                          slug: item.slug,
                          name: item.name,
                          image: item.images[0],
                          unitPrice: item.price,
                          quantity: 1,
                          options: {
                            Finish: item.finishes[0],
                            Dimensions: `${item.dimensions.widthCm}×${item.dimensions.depthCm}×${item.dimensions.heightCm} cm`,
                          },
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#604638] px-4 py-2 text-xs font-medium text-[#FAF8F4] hover:bg-[#4A362B]"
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

      {/* Designer Collections */}
      <section id="designer" className="border-y border-[#604638]/15 bg-[#E8DFD1]/50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-[var(--font-cormorant)] text-3xl sm:text-4xl font-semibold text-[#604638] mb-8">
            Designer Architectural Edit
          </h2>
          <div className="grid gap-6 md:grid-cols-4">
            {designerItems.map((d) => (
              <Link
                key={d.id}
                href={`/furniture/product/${d.slug}`}
                className="rounded-2xl bg-[#FAF8F4] p-4 border border-[#604638]/15 hover:shadow-md transition-all"
              >
                <div className="relative aspect-square overflow-hidden rounded-xl mb-3">
                  <Image src={d.images[0]} alt={d.name} fill className="object-cover" />
                </div>
                <p className="font-[var(--font-cormorant)] text-lg font-semibold">{d.name}</p>
                <p className="text-xs font-bold text-[#747C59] mt-1">{formatPrice(d.price)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Furniture Services CTA */}
      <section id="custom-studio" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 rounded-2xl bg-[#604638] p-8 sm:p-12 text-[#FAF8F4] lg:grid-cols-12 items-center">
          <div className="lg:col-span-8">
            <p className="text-xs uppercase tracking-[0.2em] text-[#E8DFD1]">
              Made to Measure Studio
            </p>
            <h2 className="mt-2 font-[var(--font-cormorant)] text-3xl sm:text-4xl font-semibold">
              Bespoke Dimensions &amp; Custom Timber Finishes
            </h2>
            <p className="mt-3 text-sm text-[#FAF8F4]/80 max-w-2xl">
              Share your room dimensions, preferred walnut or oak finish, and an inspiration photo to receive a custom studio quotation.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <button
              onClick={() => {
                setQuoteSubmitted(false);
                setQuoteModalOpen(true);
              }}
              className="rounded-full bg-[#E8DFD1] px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#604638] hover:bg-white"
            >
              Request Custom Quote
            </button>
          </div>
        </div>
      </section>

      <RecentlyViewedSection
        storeId="furniture"
        headingClass="font-[var(--font-cormorant)] text-3xl font-semibold text-[#604638]"
        cardClass="rounded-2xl border border-[#604638]/15 bg-white p-3"
      />

      <AlphaXFooter storeName="Oak & Origin" className="bg-[#604638] text-[#FAF8F4]" />

      {/* Custom Furniture Enquiry Modal */}
      {quoteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl bg-[#FAF8F4] p-6 sm:p-8 text-[#3A2B23] shadow-2xl border border-[#604638]/20">
            <div className="flex items-center justify-between border-b border-[#604638]/15 pb-4 mb-5">
              <h3 className="font-[var(--font-cormorant)] text-2xl font-semibold text-[#604638]">
                Custom Furniture Quotation (Demo)
              </h3>
              <button onClick={() => setQuoteModalOpen(false)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>

            {quoteSubmitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#747C59] mb-3" />
                <p className="font-[var(--font-cormorant)] text-2xl font-semibold">
                  Quotation Request Logged (Demo)
                </p>
                <p className="mt-2 text-xs text-[#604638]/75">
                  {quoteType} • {quoteDims} • {quoteMaterial}
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setQuoteSubmitted(true);
                  pushToast({
                    storeId: "furniture",
                    title: "Custom quotation submitted",
                    description: `${quoteType} (${quoteMaterial}) demo request.`,
                  });
                }}
                className="space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium mb-1">Furniture Type</label>
                    <select
                      value={quoteType}
                      onChange={(e) => setQuoteType(e.target.value)}
                      className="w-full rounded-xl border border-[#604638]/20 bg-white px-3 py-2 text-sm"
                    >
                      <option>Sofa</option>
                      <option>Dining Table</option>
                      <option>Platform Bed</option>
                      <option>Wardrobe</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Material</label>
                    <select
                      value={quoteMaterial}
                      onChange={(e) => setQuoteMaterial(e.target.value)}
                      className="w-full rounded-xl border border-[#604638]/20 bg-white px-3 py-2 text-sm"
                    >
                      <option>American Walnut</option>
                      <option>White Oak</option>
                      <option>Travertine &amp; Brass</option>
                      <option>Belgian Bouclé</option>
                    </select>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium mb-1">Dimensions (W×D×H)</label>
                    <input
                      type="text"
                      value={quoteDims}
                      onChange={(e) => setQuoteDims(e.target.value)}
                      className="w-full rounded-xl border border-[#604638]/20 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Estimated Budget</label>
                    <select
                      value={quoteBudget}
                      onChange={(e) => setQuoteBudget(e.target.value)}
                      className="w-full rounded-xl border border-[#604638]/20 bg-white px-3 py-2 text-sm"
                    >
                      <option>₹40,000 – ₹60,000</option>
                      <option>₹60,000 – ₹1,20,000</option>
                      <option>₹1,20,000+</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#604638]/35 bg-[#E8DFD1]/35 px-4 py-3 text-xs">
                    <Upload className="h-4 w-4" />
                    <span>{quotePreview ? "Reference image attached" : "Upload reference image (local preview)"}</span>
                    <input type="file" accept="image/*" onChange={handleQuoteUpload} className="hidden" />
                  </label>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#604638] py-3 text-xs uppercase tracking-widest font-semibold text-[#FAF8F4]"
                >
                  Submit Demo Quotation
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
