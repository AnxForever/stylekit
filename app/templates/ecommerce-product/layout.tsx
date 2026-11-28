import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Mono Goods — Ecommerce Product Page",
  description: "A full e-commerce product template with a filterable catalog, product galleries, finish pickers, and owner reviews.",
};

export default function EcommerceProductLayout({ children }: { children: ReactNode }) {
  return children;
}
