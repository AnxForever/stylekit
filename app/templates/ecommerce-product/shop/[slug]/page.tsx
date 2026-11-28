import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductDetail } from "../../_components/product-detail";
import { TemplateChrome } from "../../_components/template-chrome";
import { PRODUCTS, getProduct } from "../../_data";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  return product
    ? { title: `${product.name} — Mono Goods`, description: product.description }
    : { title: "Object not found — Mono Goods" };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const sameCategory = PRODUCTS.filter((item) => item.category === product.category && item.id !== product.id);
  const rest = PRODUCTS.filter((item) => item.category !== product.category);
  const related = [...sameCategory, ...rest].slice(0, 3);

  return (
    <TemplateChrome active="product">
      <ProductDetail product={product} related={related} />
    </TemplateChrome>
  );
}
