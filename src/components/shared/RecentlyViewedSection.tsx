"use client";

import Image from "next/image";
import Link from "next/link";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { formatPrice } from "@/lib/format";
import type { StoreId } from "@/types/store";

export function RecentlyViewedSection({
  storeId,
  excludeProductId,
  headingClass = "text-2xl font-semibold",
  cardClass = "rounded-2xl border border-black/10 bg-white p-3",
}: {
  storeId: StoreId;
  excludeProductId?: string;
  headingClass?: string;
  cardClass?: string;
}) {
  const { recentlyViewed } = useEcommerceStore();
  const items = (recentlyViewed[storeId] || [])
    .filter((i) => i.productId !== excludeProductId)
    .slice(0, 4);

  if (items.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-12 border-t border-black/10">
      <h2 className={`mb-6 ${headingClass}`}>Recently Viewed</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {items.map((item) => (
          <Link
            key={item.productId}
            href={`/${storeId}/product/${item.slug}`}
            className={`group block transition-all hover:shadow-md ${cardClass}`}
          >
            <div className="relative aspect-square overflow-hidden rounded-xl mb-3 bg-black/5">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <p className="text-xs opacity-65 truncate">{item.category}</p>
            <p className="text-sm font-semibold truncate mt-0.5">{item.name}</p>
            <p className="text-xs font-bold mt-1">{formatPrice(item.price)}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
