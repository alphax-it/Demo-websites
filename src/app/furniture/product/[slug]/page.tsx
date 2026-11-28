import { notFound } from "next/navigation";
import { FURNITURE_PRODUCTS } from "@/data/furniture";
import { FurnitureProductDetailClient } from "@/components/furniture/FurnitureProductDetailClient";

export function generateStaticParams() {
  return FURNITURE_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function FurnitureProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = FURNITURE_PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();
  return <FurnitureProductDetailClient product={product} />;
}
