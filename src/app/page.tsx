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
  Mail,
  Monitor,
  Palette,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tablet,
  TrendingUp,
  Zap,
} from "lucide-react";
import { ALPHAX_CONTACT, ALL_BRANDS_LIST } from "@/config/brands";
import { useEcommerceStore } from "@/store/useEcommerceStore";

const WHY_ALPHAX = [
  {
    icon: Palette,
    title: "Zero Cookie-Cutter Templates",
    description:
      "Every retail vertical receives its own typography pairing, color system, and editorial pacing — never a re-skinned theme.",
  },
  {
    icon: Sparkles,
    title: "Bespoke Interactive Builders",
    description:
      "Custom cake configurators, hamper builders, 3-device comparison matrices, and live engraving previews built for conversion.",
  },
  {
    icon: Zap,
    title: "App-Like Next.js Speed",
    description:
      "Static-first App Router architecture with optimized imagery, reduced-motion support, and persistent LocalStorage carts.",
  },
  {
    icon: TrendingUp,
    title: "Conversion-Focused UX",
    description:
      "Store-isolated bags, sticky mobile actions, smart faceted filtering, and express demo checkouts.",
  },
];

const CAPABILITIES = [
  "7 Independent Retail Design Systems in One Codebase",
  "140+ Typed Mock Products with Variants & Specifications",
  "Multi-Step Custom Cake & Gift Hamper Configurators",
  "3-Product Side-by-Side Tech Comparison Matrix",
  "Faceted Filtering, Search, Sorting & Recently Viewed",
  "Store-Isolated Persistent Cart, Wishlist & Coupons",
  "Virtual Appointment & Custom Quotation Modals",
  "Mobile-First Responsive Layouts (360px to 1440px)",
];

const SERVICES = [
  {
    title: "Bespoke Brand Storefronts",
    desc: "Tailored UI/UX design systems for bakeries, fashion boutiques, jewellers, furniture studios, and D2C brands.",
  },
  {
    title: "Interactive Product Customizers",
    desc: "Live text/photo personalization, dynamic pricing calculators, and multi-step builders.",
  },
  {
    title: "Full-Stack E-commerce Engineering",
    desc: "Production Next.js storefronts ready to connect with Shopify, Medusa, Stripe, Razorpay, or custom APIs.",
  },
];

export default function AlphaXShowcasePage() {
  const { openEnquiryModal, pushToast } = useEcommerceStore();
  const [deviceView, setDeviceView] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [activePreviewIdx, setActivePreviewIdx] = useState(0);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("Cake & Bakery");

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
    pushToast({
      storeId: "alphax",
      title: "Enquiry received (Demo)",
      description: `Reach us at ${ALPHAX_CONTACT.email} for your custom build.`,
    });
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-neutral-950 font-[var(--font-inter)] selection:bg-neutral-900 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-950 text-white font-semibold tracking-tight text-sm">
              AX
            </div>
            <div>
              <span className="block text-sm font-semibold tracking-tight leading-none">
                AlphaX Showcase
              </span>
              <span className="block text-[11px] text-neutral-500 mt-0.5">
                by {ALPHAX_CONTACT.company}
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600">
            <a href="#demos" className="hover:text-neutral-950 transition-colors">
              Explore Demos
            </a>
            <a href="#capabilities" className="hover:text-neutral-950 transition-colors">
              Capabilities
            </a>
            <a href="#about" className="hover:text-neutral-950 transition-colors">
              About AlphaX
            </a>
            <a href="#contact" className="hover:text-neutral-950 transition-colors">
              Contact
            </a>
          </nav>

          <button
            onClick={() => openEnquiryModal(null)}
            className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-xs sm:text-sm font-medium text-white transition-all hover:bg-neutral-800"
          >
            <span>Get Your Website</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-neutral-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-[#F9F8F6] px-3.5 py-1.5 text-xs font-medium text-neutral-700 mb-7">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              <span>7 Independent Storefronts • 140 Sample Products • Frontend Demo</span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-neutral-950 leading-[1.04]">
              Your Business.
              <br />
              <span className="text-neutral-400">Your Digital Store.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base sm:text-xl text-neutral-600 leading-relaxed">
              Discover beautifully crafted digital storefronts designed to transform traditional businesses into exceptional online brands.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#demos"
                className="inline-flex items-center gap-2.5 rounded-full bg-neutral-950 px-7 py-3.5 text-sm font-medium text-white transition-all hover:bg-neutral-800"
              >
                <span>Explore Live Demos</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                onClick={() => openEnquiryModal(null)}
                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-7 py-3.5 text-sm font-medium text-neutral-900 transition-all hover:border-neutral-950"
              >
                <span>Build My Website</span>
              </button>
            </div>
          </motion.div>

          <div className="mt-16 grid grid-cols-2 gap-8 border-t border-neutral-200 pt-9 md:grid-cols-4">
            {[
              { label: "Live Brand Storefronts", value: "7 Stores" },
              { label: "Curated Mock Catalog", value: "140+ Items" },
              { label: "Design Architecture", value: "100% Bespoke" },
              { label: "Interactive Tools", value: "Builders & Compare" },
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

      {/* Seven Storefront Editorial Grid */}
      <section id="demos" className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Live Storefront Portfolio
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">
              Seven Retail Worlds. Zero Shared Templates.
            </h2>
          </div>
          <p className="max-w-md text-sm text-neutral-600 leading-relaxed">
            Each storefront features its own typography, color palette, navigation, product catalog, and interactive shopping tools.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-6">
          {ALL_BRANDS_LIST.map((store, idx) => {
            // Varied editorial sizing: first 2 cards span 3 cols each (50/50), next 3 span 2 cols each (33/33/33), last 2 span 3 cols each (50/50)
            const colSpan =
              idx < 2 || idx >= 5 ? "md:col-span-3" : "md:col-span-2";
            const aspectClass =
              idx < 2 || idx >= 5 ? "aspect-[16/10]" : "aspect-[4/3]";

            return (
              <motion.div
                key={store.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`${colSpan} group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-neutral-900/5`}
              >
                <Link
                  href={store.href}
                  className={`relative ${aspectClass} overflow-hidden bg-neutral-100`}
                >
                  <Image
                    src={store.heroImage}
                    alt={store.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium text-neutral-900">
                      {store.category}
                    </span>
                    <div className="flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1">
                      {store.palette.slice(0, 3).map((hex) => (
                        <span
                          key={hex}
                          className="h-2.5 w-2.5 rounded-full border border-black/15"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-neutral-400">
                    {store.typography}
                  </p>
                  <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-neutral-950">
                    {store.name}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm text-neutral-600 leading-relaxed">
                    {store.description}
                  </p>

                  <Link
                    href={store.href}
                    className="mt-6 inline-flex items-center justify-between rounded-full border border-neutral-200 bg-[#F9F8F6] px-5 py-2.5 text-sm font-medium text-neutral-950 transition-all group-hover:border-neutral-950 group-hover:bg-neutral-950 group-hover:text-white"
                  >
                    <span>Explore Live Demo</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* About AlphaX & Why Choose Us */}
      <section id="about" className="border-y border-neutral-200 bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              About AlphaX IT Solutions
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">
              Crafted Like a Flagship. Engineered for Retail Growth.
            </h2>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_ALPHAX.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-neutral-200/80 bg-[#F9F8F6] p-6"
                >
                  <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-950 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Development Services */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {SERVICES.map((srv) => (
              <div
                key={srv.title}
                className="rounded-2xl border border-neutral-200 p-6 bg-white"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Development Service
                </p>
                <h3 className="mt-2 text-lg font-semibold">{srv.title}</h3>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed">{srv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities + Responsive Showcase */}
      <section id="capabilities" className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Platform Capabilities
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">
              Every Feature Modern Retail Demands.
            </h2>
            <p className="mt-4 text-sm text-neutral-600 leading-relaxed">
              Test every interaction live inside our seven stores — from custom cake & hamper builders to jewellery rate breakdowns and 3-device tech comparisons.
            </p>

            <ul className="mt-7 space-y-3">
              {CAPABILITIES.map((cap) => (
                <li key={cap} className="flex items-start gap-3 text-sm text-neutral-800">
                  <CheckCircle2 className="h-4 w-4 text-neutral-950 shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 pb-4 mb-5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {ALL_BRANDS_LIST.map((s, idx) => (
                    <button
                      key={s.id}
                      onClick={() => setActivePreviewIdx(idx)}
                      className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                        activePreviewIdx === idx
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
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-all ${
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

              <div className="flex justify-center bg-[#F9F8F6] rounded-xl p-6 min-h-[320px] items-center">
                <motion.div
                  layout
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  className={`overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-lg ${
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
                      alphax-showcase{ALL_BRANDS_LIST[activePreviewIdx].href}
                    </span>
                  </div>
                  <div className="relative h-52 w-full">
                    <Image
                      src={ALL_BRANDS_LIST[activePreviewIdx].heroImage}
                      alt={ALL_BRANDS_LIST[activePreviewIdx].name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex flex-col justify-end p-5 text-white">
                      <p className="text-[11px] uppercase tracking-widest opacity-80">
                        {ALL_BRANDS_LIST[activePreviewIdx].category}
                      </p>
                      <p className="text-xl font-semibold">
                        {ALL_BRANDS_LIST[activePreviewIdx].name}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4">
                    <span className="text-xs text-neutral-500">
                      Responsive {deviceView} viewport
                    </span>
                    <Link
                      href={ALL_BRANDS_LIST[activePreviewIdx].href}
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

      {/* Business Benefits */}
      <section className="border-t border-neutral-200 bg-neutral-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Globe,
              metric: "24/7",
              title: "Always-Open Storefront",
              text: "Accept custom orders, appointments, and quotations around the clock.",
            },
            {
              icon: Layers,
              metric: "100%",
              title: "Brand Ownership",
              text: "Standalone domain, bespoke identity, and direct customer relationships.",
            },
            {
              icon: ShieldCheck,
              metric: "0%",
              title: "Aggregator Fees",
              text: "Keep your margins instead of paying third-party marketplace commissions.",
            },
          ].map((b) => {
            const BIcon = b.icon;
            return (
              <div
                key={b.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-7"
              >
                <div className="flex items-center justify-between mb-5">
                  <BIcon className="h-5 w-5 text-neutral-300" />
                  <span className="text-2xl font-semibold">{b.metric}</span>
                </div>
                <h3 className="text-lg font-semibold">{b.title}</h3>
                <p className="mt-2 text-sm text-neutral-400 leading-relaxed">{b.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Client Enquiry Section */}
      <section id="contact" className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-12 rounded-2xl border border-neutral-200 bg-white p-8 sm:p-12 lg:grid-cols-2 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Start Your Project
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">
              Ready to Launch Your Digital Store?
            </h2>
            <p className="mt-4 text-sm sm:text-base text-neutral-600 leading-relaxed">
              Partner with {ALPHAX_CONTACT.company} to build a bespoke e-commerce storefront tailored to your products and customers.
            </p>
            <div className="mt-7 space-y-2 text-sm text-neutral-700">
              <p>
                <span className="font-semibold">Website:</span>{" "}
                <a
                  href={ALPHAX_CONTACT.website}
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  {ALPHAX_CONTACT.website}
                </a>
              </p>
              <p>
                <span className="font-semibold">Email:</span>{" "}
                <a href={`mailto:${ALPHAX_CONTACT.email}`} className="underline">
                  {ALPHAX_CONTACT.email}
                </a>
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-[#F9F8F6] p-6 sm:p-8">
            {contactSubmitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600 mb-3" />
                <h3 className="text-xl font-semibold">Enquiry Prepared!</h3>
                <p className="mt-2 text-sm text-neutral-600">
                  Send your brief directly via email to {ALPHAX_CONTACT.email}.
                </p>
                <div className="mt-5 flex justify-center gap-3">
                  <a
                    href={`mailto:${ALPHAX_CONTACT.email}?subject=${encodeURIComponent(
                      `Storefront Enquiry: ${businessName || category}`
                    )}`}
                    className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-xs font-medium text-white"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Open Email</span>
                  </a>
                  <button
                    onClick={() => setContactSubmitted(false)}
                    className="rounded-full border border-neutral-300 px-5 py-2.5 text-xs font-medium"
                  >
                    Reset
                  </button>
                </div>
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
                    {ALL_BRANDS_LIST.map((b) => (
                      <option key={b.id} value={b.category}>
                        {b.category}
                      </option>
                    ))}
                    <option>Other Retail Brand</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-neutral-950 py-3.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
                >
                  Request Custom Storefront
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
            Designed &amp; Developed by {ALPHAX_CONTACT.company} • Frontend Demonstration Platform
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {ALL_BRANDS_LIST.map((b) => (
              <Link key={b.id} href={b.href} className="hover:text-neutral-950">
                {b.name}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
