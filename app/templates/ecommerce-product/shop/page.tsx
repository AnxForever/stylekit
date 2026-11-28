"use client";

export const dynamic = "force-static";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ProductCard } from "../_components/product-card";
import { TemplateChrome } from "../_components/template-chrome";
import { FILTERS, PRODUCTS, ROUTES, mono, type Category } from "../_data";

export default function ShopPage() {
  return (
    <TemplateChrome active="shop">
      <ShopCatalog />
    </TemplateChrome>
  );
}

function ShopCatalog() {
  const [category, setCategory] = useState<"All" | Category>("All");
  const visible = category === "All" ? PRODUCTS : PRODUCTS.filter((product) => product.category === category);

  return (
    <main className="border-b border-[#E6DFCE]">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 md:px-8 md:pb-24 md:pt-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className={`${mono.className} mb-4 text-[11px] tracking-[0.22em] text-[#E8A317]`}>THE CATALOG</p>
            <h1 className="max-w-xl text-4xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-5xl">
              Eight objects, chosen slowly.
            </h1>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#6E6656]">
            We add a piece only when it earns its place. Filter by room, or take the whole
            collection — everything is designed to sit together.
          </p>
        </div>

        {/* Filter chips */}
        <div className="mb-6 flex flex-wrap gap-2.5">
          {FILTERS.map((filter) => {
            const active = category === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setCategory(filter)}
                aria-pressed={active}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "border-[#1B1712] bg-[#1B1712] text-[#F5F1E6]"
                    : "border-[#E0D9C6] bg-transparent text-[#5A5346] hover:border-[#1B1712]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <p className={`${mono.className} mb-8 text-[11px] tracking-[0.14em] text-[#98907E]`}>
          SHOWING {visible.length} OF {PRODUCTS.length} OBJECTS
        </p>

        {/* Product grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6DFCE] pt-6">
          <p className={`${mono.className} text-[11px] tracking-[0.12em] text-[#98907E]`}>
            FREE SHIPPING OVER $150 · 60-DAY RETURNS · 10-YEAR WARRANTY
          </p>
          <Link
            href={ROUTES.about}
            className="group inline-flex items-center gap-2 text-sm text-[#5A5346] transition-colors hover:text-[#1B1712]"
          >
            Read shipping and returns
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </main>
  );
}
