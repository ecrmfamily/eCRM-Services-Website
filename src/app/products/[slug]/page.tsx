import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ProductView } from "@/components/products/ProductView";
import { Container } from "@/components/ui/Container";
import { getProduct, products } from "@/data/products";
import { pageMetadata } from "@/lib/seo";

type ProductParams = { slug: string };

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<ProductParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product" };

  return pageMetadata({
    title: product.name,
    description: product.summary,
    path: `/products/${product.slug}`,
  });
}

function ProductFallback() {
  return (
    <Container className="py-20">
      <div className="h-8 w-48 animate-pulse rounded-lg bg-surface" />
      <div className="mt-4 h-4 w-full max-w-xl animate-pulse rounded bg-surface" />
    </Container>
  );
}

async function ProductRoute({ params }: { params: Promise<ProductParams> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  return <ProductView product={product} />;
}

export default function ProductPage({
  params,
}: {
  params: Promise<ProductParams>;
}) {
  return (
    <Suspense fallback={<ProductFallback />}>
      <ProductRoute params={params} />
    </Suspense>
  );
}
