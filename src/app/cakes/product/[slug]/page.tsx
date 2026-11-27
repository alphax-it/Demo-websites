import { notFound } from "next/navigation";
import { CAKE_PRODUCTS } from "@/data/cakes";
import { CakeProductDetailClient } from "@/components/cakes/CakeProductDetailClient";

export function generateStaticParams() {
  return CAKE_PRODUCTS.map((c) => ({ slug: c.slug }));
}

export default async function CakeProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = CAKE_PRODUCTS.find((c) => c.slug === slug);

  if (!product) {
    notFound();
  }

  return <CakeProductDetailClient product={product} />;
}
