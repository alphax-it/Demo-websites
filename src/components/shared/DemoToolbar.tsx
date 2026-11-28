"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronDown, ExternalLink, MessageSquarePlus } from "lucide-react";
import { ALL_BRANDS_LIST } from "@/config/brands";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import type { StoreId } from "@/types/store";

export function DemoToolbar({ currentStore }: { currentStore: StoreId }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { openEnquiryModal } = useEcommerceStore();
  const activeBrand = ALL_BRANDS_LIST.find((b) => b.id === currentStore);

  return (
    <>
      <div className="bg-neutral-950 text-neutral-100 border-b border-white/10 text-xs font-[var(--font-inter)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 py-2">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-semibold tracking-tight text-white hover:text-neutral-300 shrink-0"
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-white text-neutral-950 text-[10px] font-bold">
                AX
              </span>
              <span className="hidden sm:inline">AlphaX Showcase</span>
            </Link>

            <span className="text-neutral-600 hidden sm:inline">|</span>

            <div className="relative">
              <button
                onClick={() => setMenuOpen((o) => !o)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-neutral-200 hover:bg-white/10 transition-colors"
              >
                <span className="truncate max-w-[130px] sm:max-w-none">
                  Switch Store: {activeBrand?.name}
                </span>
                <ChevronDown className="h-3 w-3 shrink-0" />
              </button>

              {menuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setMenuOpen(false)}
                  />
                  <div className="absolute left-0 top-full mt-2 z-50 w-64 rounded-xl border border-neutral-800 bg-neutral-950 p-1.5 shadow-2xl">
                    {ALL_BRANDS_LIST.map((b) => (
                      <Link
                        key={b.id}
                        href={b.href}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs transition-colors ${
                          b.id === currentStore
                            ? "bg-white text-neutral-950 font-semibold"
                            : "text-neutral-300 hover:bg-white/10"
                        }`}
                      >
                        <span>{b.name}</span>
                        <span className="text-[10px] opacity-65">{b.category}</span>
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              href="/"
              className="hidden md:inline-flex items-center gap-1 text-[11px] text-neutral-300 hover:text-white"
            >
              <ArrowLeft className="h-3 w-3" />
              <span>Back to Showcase</span>
            </Link>
            <button
              onClick={() => openEnquiryModal(currentStore)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-[11px] font-semibold text-neutral-950 hover:bg-neutral-200 transition-colors"
            >
              <span>Get Your Website</span>
              <ExternalLink className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Discreet Floating Client Conversion CTA */}
      <button
        onClick={() => openEnquiryModal(currentStore)}
        className="fixed bottom-4 left-4 z-40 hidden sm:inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-950/95 px-4 py-2.5 text-xs font-medium text-white shadow-xl backdrop-blur-sm transition-transform hover:scale-[1.02]"
      >
        <MessageSquarePlus className="h-3.5 w-3.5" />
        <span>Want a Website Like This?</span>
      </button>
    </>
  );
}
