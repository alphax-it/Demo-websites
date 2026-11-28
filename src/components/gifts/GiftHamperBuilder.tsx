"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Gift, Package, Sparkles } from "lucide-react";
import {
  HAMPER_ADDON_ITEMS,
  HAMPER_BOX_SIZES,
  WRAPPING_STYLES,
} from "@/data/gifts";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { formatPrice } from "@/lib/format";

export function GiftHamperBuilder() {
  const { addToCart, openDrawer } = useEcommerceStore();

  const [boxId, setBoxId] = useState<string>(HAMPER_BOX_SIZES[1].id);
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([
    "h-mug",
    "h-candle",
  ]);
  const [wrapId, setWrapId] = useState<string>(WRAPPING_STYLES[0].id);
  const [cardMessage, setCardMessage] = useState("");

  const selectedBox =
    HAMPER_BOX_SIZES.find((b) => b.id === boxId) ?? HAMPER_BOX_SIZES[1];
  const selectedWrap =
    WRAPPING_STYLES.find((w) => w.id === wrapId) ?? WRAPPING_STYLES[0];
  const selectedItems = HAMPER_ADDON_ITEMS.filter((item) =>
    selectedItemIds.includes(item.id)
  );

  const toggleItem = (id: string) => {
    setSelectedItemIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= selectedBox.capacity) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const itemsTotal = selectedItems.reduce((sum, i) => sum + i.price, 0);
  const totalPrice = selectedBox.basePrice + itemsTotal + selectedWrap.price;

  const handleAddHamper = () => {
    addToCart({
      storeId: "gifts",
      productId: `custom-hamper-${boxId}-${wrapId}`,
      slug: "lavender-keepsake-luxe-hamper",
      name: `Custom ${selectedBox.name}`,
      image: "/images/gifts/gift-hamper.jpg",
      unitPrice: totalPrice,
      quantity: 1,
      options: {
        Items:
          selectedItems.map((i) => i.name).join(", ") || "Empty Keepsake Box",
        Wrapping: selectedWrap.name,
        "Card Note": cardMessage || "Blank wax-sealed card",
      },
    });
    openDrawer("gifts", "cart");
  };

  return (
    <section id="hamper-builder" className="mx-auto max-w-7xl px-6 py-24">
      <div className="rounded-[2.25rem] border border-[#EBC5B5]/60 bg-[#E9E2F5]/50 p-6 sm:p-10 lg:p-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFCF7] px-3.5 py-1 text-xs font-semibold text-[#49354F]">
              <Gift className="h-3.5 w-3.5" />
              Curate Your Own Unboxing
            </span>
            <h2 className="mt-3 font-[var(--font-fraunces)] text-3xl sm:text-4xl font-semibold text-[#49354F]">
              Build Your Own Gift Box
            </h2>
          </div>
          <div className="rounded-2xl bg-[#FFFCF7] px-5 py-3 border border-[#EBC5B5]/60">
            <p className="text-[11px] uppercase tracking-wider text-[#49354F]/60">
              Dynamic Hamper Total
            </p>
            <p className="text-2xl font-bold text-[#49354F]">
              {formatPrice(totalPrice)}
            </p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Builder Controls */}
          <div className="lg:col-span-8 space-y-8">
            {/* Step 1: Box Size */}
            <div className="rounded-3xl bg-[#FFFCF7] p-6 border border-[#EBC5B5]/50">
              <h3 className="font-[var(--font-fraunces)] text-xl font-semibold mb-4">
                1. Choose Keepsake Box Size
              </h3>
              <div className="grid sm:grid-cols-3 gap-3">
                {HAMPER_BOX_SIZES.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => {
                      setBoxId(b.id);
                      setSelectedItemIds((prev) => prev.slice(0, b.capacity));
                    }}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      boxId === b.id
                        ? "border-[#49354F] bg-[#E9E2F5]/60"
                        : "border-[#EBC5B5]/50 hover:border-[#49354F]/40"
                    }`}
                  >
                    <p className="font-semibold text-sm">{b.name}</p>
                    <p className="text-xs text-[#49354F]/70 mt-1">{b.note}</p>
                    <p className="text-xs font-bold mt-2">{formatPrice(b.basePrice)}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Select Products */}
            <div className="rounded-3xl bg-[#FFFCF7] p-6 border border-[#EBC5B5]/50">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-[var(--font-fraunces)] text-xl font-semibold">
                  2. Select Curated Items ({selectedItemIds.length}/{selectedBox.capacity})
                </h3>
                <span className="text-xs text-[#49354F]/65">
                  Tap to add or swap
                </span>
              </div>
              <div className="grid sm:grid-cols-3 gap-3.5">
                {HAMPER_ADDON_ITEMS.map((item) => {
                  const chosen = selectedItemIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggleItem(item.id)}
                      className={`group relative rounded-2xl border p-3 text-left transition-all ${
                        chosen
                          ? "border-[#49354F] bg-[#E9E2F5]/55"
                          : "border-[#EBC5B5]/50 hover:border-[#49354F]/40"
                      }`}
                    >
                      <div className="relative aspect-[4/3] overflow-hidden rounded-xl mb-2.5">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                        {chosen && (
                          <span className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#49354F] text-white">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-semibold leading-snug">{item.name}</p>
                      <p className="text-xs text-[#49354F]/75 mt-1">
                        +{formatPrice(item.price)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3 & 4: Wrapping & Greeting Card */}
            <div className="rounded-3xl bg-[#FFFCF7] p-6 border border-[#EBC5B5]/50 grid sm:grid-cols-2 gap-6">
              <div>
                <h3 className="font-[var(--font-fraunces)] text-lg font-semibold mb-3">
                  3. Wrapping Style
                </h3>
                <div className="space-y-2.5">
                  {WRAPPING_STYLES.map((w) => (
                    <button
                      key={w.id}
                      onClick={() => setWrapId(w.id)}
                      className={`w-full flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-all ${
                        wrapId === w.id
                          ? "border-[#49354F] bg-[#E9E2F5]/60"
                          : "border-[#EBC5B5]/50"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/15"
                          style={{ backgroundColor: w.color }}
                        />
                        {w.name}
                      </span>
                      <span>+{formatPrice(w.price)}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-[var(--font-fraunces)] text-lg font-semibold mb-3">
                  4. Wax-Sealed Greeting Card
                </h3>
                <textarea
                  rows={4}
                  maxLength={120}
                  value={cardMessage}
                  onChange={(e) => setCardMessage(e.target.value)}
                  placeholder="Write a heartfelt note to be calligraphed on cotton cardstock..."
                  className="w-full rounded-xl border border-[#EBC5B5]/70 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#49354F]"
                />
              </div>
            </div>
          </div>

          {/* Live Hamper Preview */}
          <div className="lg:col-span-4 rounded-3xl bg-[#49354F] p-7 text-[#FFFCF7] sticky top-28">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#EBC5B5]">
              <Package className="h-4 w-4" />
              <span>Your Custom Hamper</span>
            </div>
            <h4 className="mt-2 font-[var(--font-fraunces)] text-2xl font-semibold">
              {selectedBox.name}
            </h4>

            <div className="mt-5 space-y-2.5 border-t border-white/15 pt-4 text-xs">
              <div className="flex justify-between">
                <span className="opacity-75">Keepsake Box</span>
                <span>{formatPrice(selectedBox.basePrice)}</span>
              </div>
              {selectedItems.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <span className="opacity-90 truncate pr-2">{item.name}</span>
                  <span>{formatPrice(item.price)}</span>
                </div>
              ))}
              <div className="flex justify-between">
                <span className="opacity-75 truncate pr-2">{selectedWrap.name}</span>
                <span>{formatPrice(selectedWrap.price)}</span>
              </div>
            </div>

            {cardMessage && (
              <div className="mt-4 rounded-xl bg-white/10 p-3 text-[11px] italic text-[#E9E2F5]">
                &ldquo;{cardMessage}&rdquo;
              </div>
            )}

            <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4">
              <span className="text-xs text-[#EBC5B5]">Total</span>
              <span className="text-2xl font-bold">{formatPrice(totalPrice)}</span>
            </div>

            <button
              onClick={handleAddHamper}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#EBC5B5] py-3.5 text-xs font-semibold text-[#49354F] hover:bg-[#f2d3c6] transition-colors"
            >
              <Sparkles className="h-4 w-4" />
              <span>Add Custom Hamper to Bag</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
