import { notFound } from "next/navigation";
import { SPORTS_PRODUCTS } from "@/data/sports";
import { SportsProductDetailClient } from "@/components/sports/SportsProductDetailClient";

export function generateStaticParams() {
  return SPORTS_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function SportsProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = SPORTS_PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();
  return <SportsProductDetailClient product={product} />;
}
