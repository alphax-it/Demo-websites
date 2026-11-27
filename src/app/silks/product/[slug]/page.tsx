import { notFound } from "next/navigation";
import { SILK_PRODUCTS } from "@/data/silks";
import { SilkProductDetailClient } from "@/components/silks/SilkProductDetailClient";

export function generateStaticParams() {
  return SILK_PRODUCTS.map((s) => ({ slug: s.slug }));
}

export default async function SilkProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = SILK_PRODUCTS.find((s) => s.slug === slug);

  if (!product) {
    notFound();
  }

  return <SilkProductDetailClient product={product} />;
}
