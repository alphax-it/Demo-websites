import { notFound } from "next/navigation";
import { GIFT_PRODUCTS } from "@/data/gifts";
import { GiftProductDetailClient } from "@/components/gifts/GiftProductDetailClient";

export function generateStaticParams() {
  return GIFT_PRODUCTS.map((g) => ({ slug: g.slug }));
}

export default async function GiftProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = GIFT_PRODUCTS.find((g) => g.slug === slug);

  if (!product) {
    notFound();
  }

  return <GiftProductDetailClient product={product} />;
}
