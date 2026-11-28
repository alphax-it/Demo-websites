import { notFound } from "next/navigation";
import { ELECTRONICS_PRODUCTS } from "@/data/electronics";
import { ElectronicsProductDetailClient } from "@/components/electronics/ElectronicsProductDetailClient";

export function generateStaticParams() {
  return ELECTRONICS_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function ElectronicsProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = ELECTRONICS_PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();
  return <ElectronicsProductDetailClient product={product} />;
}
