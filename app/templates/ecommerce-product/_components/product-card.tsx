"use client";

import Link from "next/link";
import { Check, Plus } from "lucide-react";

import { money, mono, productHref, type Product } from "../_data";
import { useCart } from "./cart";
import { ProductStage, Stars } from "./product-visual";

export function ProductCard({ product }: { product: Product }) {
  const { addedId, addToCart } = useCart();
  const href = productHref(product.id);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E6DFCE] bg-[#FBF8F0] transition-shadow hover:shadow-[0_28px_50px_-32px_rgba(27,23,18,0.45)]">
      <Link href={href} aria-label={`View ${product.name}`} className="relative block">
        <ProductStage
          kind={product.kind}
          color={product.color}
          className="aspect-square w-full transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {product.badge && (
          <span className={`${mono.className} absolute left-4 top-4 rounded-full bg-[#1B1712] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-[#F5F1E6]`}>
            {product.badge}
          </span>
        )}
        <span className={`${mono.className} absolute right-4 top-4 text-[10px] tracking-[0.14em] text-[#A79E89]`}>
          {product.sku}
        </span>
      </Link>

      <div className="flex flex-1 flex-col border-t border-[#EEE7D6] p-5">
        <div className="mb-1 flex items-center justify-between gap-2">
          <h3 className="text-[15px] font-semibold leading-tight">
            <Link href={href}>{product.name}</Link>
          </h3>
        </div>
        <p className="mb-3 text-xs leading-relaxed text-[#7A7266]">{product.material}</p>
        <div className="mb-4 flex items-center gap-2">
          <Stars rating={product.rating} />
          <span className={`${mono.className} text-[11px] text-[#98907E]`}>
            {product.rating} · {product.reviews}
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3">
          <span className={`${mono.className} text-lg font-bold text-[#1B1712]`}>{money(product.price)}</span>
          <button
            type="button"
            onClick={() => addToCart(product.id)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
              addedId === product.id
                ? "bg-[#3F6B3A] text-white"
                : "bg-[#1B1712] text-[#F5F1E6] hover:bg-[#E8A317] hover:text-[#1B1712]"
            }`}
            aria-label={`Add ${product.name} to bag`}
          >
            {addedId === product.id ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
            {addedId === product.id ? "Added" : "Add"}
          </button>
        </div>
      </div>
    </article>
  );
}
