"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Layers,
  Monitor,
  Palette,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tablet,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useEcommerceStore } from "@/store/useEcommerceStore";

const DEMO_STORES = [
  {
    id: "cakes",
    name: "The Velvet Oven",
    category: "Cake & Bakery",
    href: "/cakes",
    image: "/images/cakes/hero-cake.jpg",
    description:
      "A warm, sensory patisserie experience with an interactive 8-step Custom Cake Builder, flavour & weight selectors, and chilled delivery scheduling.",
    palette: ["#FFF8F0", "#482C24", "#D9A5A5"],
    accentBg: "bg-[#FFF8F0]",
    tagText: "Playfair Display • DM Sans",
  },
  {
    id: "silks",
    name: "Thanga Weaves",
    category: "Silk & Sarees",
    href: "/silks",
    image: "/images/silks/hero-saree.jpg",
    description:
      "An editorial Indian heritage flagship featuring multi-facet saree filters, zari craftsmanship stories, image zoom, and virtual draping appointments.",
    palette: ["#651C32", "#FAF6ED", "#B08D57"],
    accentBg: "bg-[#FAF6ED]",
    tagText: "Cormorant Garamond • Manrope",
  },
  {
    id: "gifts",
    name: "The Gift Story",
    category: "Personalized Gifts",
    href: "/gifts",
    image: "/images/gifts/hero-gifts.jpg",
    description:
      "An emotionally engaging gifting studio with live photo & text personalization previews and an interactive Build Your Own Gift Box hamper builder.",
    palette: ["#E9E2F5", "#FFFCF7", "#49354F"],
    accentBg: "bg-[#E9E2F5]/40",
    tagText: "Fraunces • Plus Jakarta Sans",
  },
];

const WHY_ALPHAX = [
  {
    icon: Palette,
    title: "Zero Cookie-Cutter Templates",
    description:
      "Every retail vertical deserves its own visual language, typography pairing, and emotional cadence — never a re-skinned generic theme.",
  },
  {
    icon: Sparkles,
    title: "Bespoke Interactive Builders",
    description:
      "From custom cake configurators to hamper builders and live engraving previews, we turn browsers into confident buyers.",
  },
  {
    icon: Zap,
    title: "Instant App-Like Performance",
    description:
      "Built on Next.js App Router with optimized imagery, fluid Framer Motion transitions, and persistent state that never loses a cart.",
  },
  {
    icon: TrendingUp,
    title: "Engineered for Higher AOV",
    description:
      "Thoughtful upsells, curated bundles, and frictionless drawer checkouts designed to lift average order value from day one.",
  },
];

const CAPABILITIES = [
  "Multi-step Custom Product Configurators",
  "Live Image Upload & Personalization Previews",
  "Faceted Catalog Filtering (Price, Color, Fabric, Occasion)",
  "Store-Isolated Persistent Cart & Wishlist (LocalStorage)",
  "Interactive Image Gallery & Hover Zoom",
  "Express Slide-Over Checkout Experience",
  "Virtual Appointment & Consultation Booking",
  "Mobile-First Responsive Architecture",
];

export default function AlphaXShowcasePage() {
  const { pushToast } = useEcommerceStore();
  const [deviceView, setDeviceView] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [activePreviewStore, setActivePreviewStore] = useState(0);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("Boutique / Fashion");

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
    pushToast({
      storeId: "alphax",
      title: "Project inquiry received",
      description: "AlphaX IT Solutions will reach out with a tailored demo plan.",
    });
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-neutral-950 selection:bg-neutral-900 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-950 text-white font-semibold tracking-tight text-sm">
              AX
            </div>
            <div>
              <span className="block text-sm font-semibold tracking-tight leading-none">
                AlphaX Showcase
              </span>
              <span className="block text-[11px] text-neutral-500 mt-0.5">
                by AlphaX IT Solutions
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600">
            <a href="#demos" className="hover:text-neutral-950 transition-colors">
              Explore Demos
            </a>
            <a href="#services" className="hover:text-neutral-950 transition-colors">
              Our Services
            </a>
            <a href="#contact" className="hover:text-neutral-950 transition-colors">
              Contact Us
            </a>
          </nav>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-xs sm:text-sm font-medium text-white transition-all hover:bg-neutral-800"
          >
            <span>Get Your Website</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-neutral-200/70 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 text-xs font-medium text-neutral-600 mb-8">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>3 Live Interactive Storefronts • Frontend E-commerce Demo</span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-neutral-950 leading-[1.04]">
              Your Business.
              <br />
              <span className="text-neutral-400">Your Digital Store.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg sm:text-xl text-neutral-600 leading-relaxed">
              Experience beautifully crafted e-commerce websites designed to transform local businesses into exceptional digital brands.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#demos"
                className="inline-flex items-center gap-2.5 rounded-full bg-neutral-950 px-7 py-3.5 text-sm font-medium text-white transition-all hover:bg-neutral-800"
              >
                <span>Explore Live Demos</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-7 py-3.5 text-sm font-medium text-neutral-900 transition-all hover:border-neutral-950"
              >
                <span>Build My Website</span>
              </a>
            </div>
          </motion.div>

          {/* Subtle metrics strip */}
          <div className="mt-20 grid grid-cols-2 gap-8 border-t border-neutral-200 pt-10 md:grid-cols-4">
            {[
              { label: "Unique Store Identities", value: "3 Live" },
              { label: "Custom Configurators", value: "Cake & Gift Box" },
              { label: "Design Architecture", value: "100% Bespoke" },
              { label: "Deployment Ready", value: "Next.js + Vercel" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-950">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-neutral-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Showcase */}
      <section id="demos" className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Live Storefront Portfolio
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">
              Three Retail Worlds. Zero Shared Templates.
            </h2>
          </div>
          <p className="max-w-md text-sm text-neutral-600 leading-relaxed">
            Click any storefront below to enter a full interactive demo with its own typography, color system, product catalog, cart, wishlist, and checkout.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {DEMO_STORES.map((store, idx) => (
            <motion.div
              key={store.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-neutral-900/5"
            >
              <Link href={store.href} className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                <Image
                  src={store.image}
                  alt={store.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-medium text-neutral-900">
                    {store.category}
                  </span>
                  <div className="flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-sm px-2.5 py-1">
                    {store.palette.map((hex) => (
                      <span
                        key={hex}
                        className="h-3 w-3 rounded-full border border-black/10"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>
              </Link>

              <div className="flex flex-1 flex-col p-7">
                <p className="text-[11px] font-medium uppercase tracking-wider text-neutral-400">
                  {store.tagText}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-950">
                  {store.name}
                </h3>
                <p className="mt-3 flex-1 text-sm text-neutral-600 leading-relaxed">
                  {store.description}
                </p>

                <Link
                  href={store.href}
                  className="mt-7 inline-flex items-center justify-between rounded-full border border-neutral-200 bg-neutral-50 px-5 py-3 text-sm font-medium text-neutral-950 transition-all group-hover:border-neutral-950 group-hover:bg-neutral-950 group-hover:text-white"
                >
                  <span>Explore Live Demo</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose AlphaX */}
      <section id="services" className="border-y border-neutral-200 bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Why Choose AlphaX
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">
              Designed Like a Flagship, Built for Conversion.
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_ALPHAX.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-neutral-200/80 bg-[#FAFAFA] p-6"
                >
                  <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-950 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-2.5 text-sm text-neutral-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* E-commerce Capabilities + Responsive Design Showcase */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-14 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              E-commerce Capabilities
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">
              Every Feature Modern Retail Demands.
            </h2>
            <p className="mt-4 text-sm text-neutral-600 leading-relaxed">
              Test every capability live inside our three demo stores — from multi-step cake customization to silk zari zoom and live gift engraving previews.
            </p>

            <ul className="mt-8 space-y-3">
              {CAPABILITIES.map((cap) => (
                <li key={cap} className="flex items-start gap-3 text-sm text-neutral-800">
                  <CheckCircle2 className="h-4 w-4 text-neutral-950 shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Responsive Showcase */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-100 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  {DEMO_STORES.map((s, idx) => (
                    <button
                      key={s.id}
                      onClick={() => setActivePreviewStore(idx)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        activePreviewStore === idx
                          ? "bg-neutral-950 text-white"
                          : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                      }`}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1 rounded-full bg-neutral-100 p-1">
                  {[
                    { id: "desktop" as const, icon: Monitor, label: "Desktop" },
                    { id: "tablet" as const, icon: Tablet, label: "Tablet" },
                    { id: "mobile" as const, icon: Smartphone, label: "Mobile" },
                  ].map((d) => {
                    const DIcon = d.icon;
                    return (
                      <button
                        key={d.id}
                        onClick={() => setDeviceView(d.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all ${
                          deviceView === d.id
                            ? "bg-white text-neutral-950 shadow-xs"
                            : "text-neutral-500 hover:text-neutral-900"
                        }`}
                      >
                        <DIcon className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">{d.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-center bg-neutral-100/80 rounded-2xl p-6 min-h-[340px] items-center">
                <motion.div
                  layout
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  className={`overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-lg ${
                    deviceView === "desktop"
                      ? "w-full"
                      : deviceView === "tablet"
                      ? "w-4/5 max-w-md"
                      : "w-64"
                  }`}
                >
                  <div className="flex items-center gap-1.5 border-b border-neutral-100 bg-neutral-50 px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-neutral-300" />
                    <span className="h-2 w-2 rounded-full bg-neutral-300" />
                    <span className="h-2 w-2 rounded-full bg-neutral-300" />
                    <span className="ml-2 text-[10px] text-neutral-400 truncate">
                      showcase.alphax.in{DEMO_STORES[activePreviewStore].href}
                    </span>
                  </div>
                  <div className="relative h-56 w-full">
                    <Image
                      src={DEMO_STORES[activePreviewStore].image}
                      alt={DEMO_STORES[activePreviewStore].name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-5 text-white">
                      <p className="text-[11px] uppercase tracking-widest opacity-80">
                        {DEMO_STORES[activePreviewStore].category}
                      </p>
                      <p className="text-xl font-semibold">
                        {DEMO_STORES[activePreviewStore].name}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4">
                    <span className="text-xs text-neutral-500">
                      Responsive {deviceView} layout
                    </span>
                    <Link
                      href={DEMO_STORES[activePreviewStore].href}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-950 hover:underline"
                    >
                      Open Store <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Transformation Benefits */}
      <section className="border-t border-neutral-200 bg-neutral-950 py-24 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
              Business Transformation
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">
              From Local Shopfront to 24/7 Digital Flagship.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Globe,
                metric: "24/7",
                title: "Always-Open Storefront",
                text: "Accept custom cake orders, saree inquiries, and gift hamper bookings even while your physical store is closed.",
              },
              {
                icon: Layers,
                metric: "3x",
                title: "Elevated Brand Perception",
                text: "Editorial photography, cohesive typography, and smooth interactions justify premium pricing and build instant trust.",
              },
              {
                icon: ShieldCheck,
                metric: "0%",
                title: "Marketplace Commission",
                text: "Own your customer relationships, storytelling, and margins directly instead of blending into generic aggregators.",
              },
            ].map((b) => {
              const BIcon = b.icon;
              return (
                <div
                  key={b.title}
                  className="rounded-3xl border border-white/10 bg-white/5 p-8"
                >
                  <div className="flex items-center justify-between mb-6">
                    <BIcon className="h-6 w-6 text-neutral-300" />
                    <span className="text-3xl font-semibold tracking-tight text-white">
                      {b.metric}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold">{b.title}</h3>
                  <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
                    {b.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-12 rounded-3xl border border-neutral-200 bg-white p-8 sm:p-12 lg:grid-cols-2 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Start Your Project
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">
              Ready to Launch Your Digital Flagship?
            </h2>
            <p className="mt-4 text-sm sm:text-base text-neutral-600 leading-relaxed">
              Partner with AlphaX IT Solutions to craft a bespoke e-commerce storefront tailored to your brand, products, and customers.
            </p>
            <div className="mt-8 space-y-2 text-sm text-neutral-600">
              <p>
                <span className="font-semibold text-neutral-950">Email:</span>{" "}
                hello@alphaxitsolutions.com
              </p>
              <p>
                <span className="font-semibold text-neutral-950">Studio:</span>{" "}
                Bengaluru • Chennai • Remote Worldwide
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-6 sm:p-8">
            {contactSubmitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600 mb-3" />
                <h3 className="text-xl font-semibold">Thank you, {businessName || "Partner"}!</h3>
                <p className="mt-2 text-sm text-neutral-600">
                  Our team at AlphaX IT Solutions has received your demo request.
                </p>
                <button
                  onClick={() => setContactSubmitted(false)}
                  className="mt-6 rounded-full border border-neutral-300 px-5 py-2 text-xs font-medium hover:border-neutral-950"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                    Business / Brand Name
                  </label>
                  <input
                    required
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Heritage Looms Boutique"
                    className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-neutral-950"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                    Work Email
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="founder@yourbrand.com"
                    className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-neutral-950"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                    Retail Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-neutral-950"
                  >
                    <option>Bakery & Patisserie</option>
                    <option>Silk Sarees & Ethnic Fashion</option>
                    <option>Personalized Gifting & Hampers</option>
                    <option>Boutique / Fashion</option>
                    <option>Other Retail Brand</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-neutral-950 py-3.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
                >
                  Request Custom Storefront Demo
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-6 py-8 text-xs text-neutral-500">
          <p>
            © 2026 AlphaX IT Solutions. AlphaX Showcase is a frontend-only e-commerce demonstration platform.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/cakes" className="hover:text-neutral-950">
              The Velvet Oven
            </Link>
            <Link href="/silks" className="hover:text-neutral-950">
              Thanga Weaves
            </Link>
            <Link href="/gifts" className="hover:text-neutral-950">
              The Gift Story
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
