import { notFound } from "next/navigation";
import { JEWELLERY_PRODUCTS } from "@/data/jewellery";
import { JewelleryProductDetailClient } from "@/components/jewellery/JewelleryProductDetailClient";

export function generateStaticParams() {
  return JEWELLERY_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function JewelleryProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = JEWELLERY_PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();
  return <JewelleryProductDetailClient product={product} />;
}
