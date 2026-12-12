"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Heart, Minus, Plus, ShoppingBag } from "lucide-react";

import { PURCHASE_NOTES, ROUTES, TESTIMONIALS, money, mono, type Product } from "../_data";
import { useCart } from "./cart";
import { ProductCard } from "./product-card";
import { ProductStage, Stars } from "./product-visual";

export function ProductDetail({ product, related }: { product: Product; related: Product[] }) {
  const { addedId, addToCart } = useCart();
  const [sizeIndex, setSizeIndex] = useState(0);
  const [finishIndex, setFinishIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [liked, setLiked] = useState(false);

  const size = product.sizes[sizeIndex];
  const finish = product.finishes[finishIndex];
  const artColor = finish.swatch;
  const specs = [
    { label: "SKU", value: product.sku },
    { label: "Category", value: product.category },
    { label: "Material", value: product.material },
    { label: "Warranty", value: "10 years" },
    { label: "Shipping", value: "3–4 weeks" },
    { label: "Returns", value: "60 days" },
  ];

  return (
    <main>
      <section className="border-b border-[#E6DFCE]">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-12 md:px-8 md:pb-24 md:pt-16">
          <Link
            href={ROUTES.shop}
            className={`${mono.className} inline-flex items-center gap-2 text-[11px] tracking-[0.16em] text-[#98907E] transition-colors hover:text-[#1B1712]`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            BACK TO CATALOG
          </Link>

          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
            {/* Gallery */}
            <div className="grid grid-cols-2 gap-3">
              <div className="relative col-span-2 aspect-square overflow-hidden rounded-[28px] border border-[#E6DFCE] bg-[#FBF8F0] shadow-[0_40px_80px_-48px_rgba(27,23,18,0.5)]">
                <ProductStage kind={product.kind} color={artColor} className="h-full w-full" artClassName="w-[68%] max-w-[320px]" />
                {product.badge && (
                  <span className={`${mono.className} absolute right-5 top-6 rounded-full bg-[#1B1712] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-[#F5F1E6]`}>
                    {product.badge}
                  </span>
                )}
                <div className="absolute left-6 top-6">
                  <p className={`${mono.className} text-[10px] tracking-[0.18em] text-[#98907E]`}>{product.sku}</p>
                  <p className={`${mono.className} text-[11px] tracking-[0.12em] text-[#5A5346]`}>MADE TO ORDER</p>
                </div>
              </div>
              <div aria-hidden className="aspect-square overflow-hidden rounded-2xl border border-[#E6DFCE] bg-[#F5F1E6]">
                <ProductStage kind={product.kind} color={artColor} className="h-full w-full" artClassName="w-[88%] max-w-[210px]" />
              </div>
              <div aria-hidden className="aspect-square overflow-hidden rounded-2xl border border-[#E6DFCE] bg-[#F5F1E6]">
                <ProductStage kind={product.kind} color={artColor} className="h-full w-full" artClassName="w-[56%] max-w-[140px]" />
              </div>
            </div>

            {/* Detail */}
            <div>
              <p className={`${mono.className} text-[11px] tracking-[0.22em] text-[#E8A317]`}>
                {product.category.toUpperCase()} · {product.sku}
              </p>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.02] tracking-[-0.02em] md:text-[3.2rem]">{product.name}</h1>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Stars rating={product.rating} />
                <span className={`${mono.className} text-[11px] text-[#98907E]`}>
                  {product.rating} · {product.reviews} reviews
                </span>
              </div>

              <p className={`${mono.className} mt-6 text-2xl font-bold text-[#1B1712]`}>{money(product.price)}</p>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#5A5346]">{product.description}</p>

              {/* Size */}
              <div className="mt-8 border-t border-[#EAE3D2] pt-6">
                <div className="mb-3 flex items-baseline justify-between gap-4">
                  <p className={`${mono.className} text-[10px] uppercase tracking-[0.16em] text-[#98907E]`}>Size</p>
                  <span className="text-xs text-[#7A7266]">{size}</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {product.sizes.map((option, index) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSizeIndex(index)}
                      aria-pressed={index === sizeIndex}
                      className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                        index === sizeIndex
                          ? "border-[#1B1712] bg-[#1B1712] text-[#F5F1E6]"
                          : "border-[#E0D9C6] bg-transparent text-[#5A5346] hover:border-[#1B1712]"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Finish */}
              <div className="mt-7">
                <div className="mb-3 flex items-baseline justify-between gap-4">
                  <p className={`${mono.className} text-[10px] uppercase tracking-[0.16em] text-[#98907E]`}>Finish</p>
                  <span className="text-xs text-[#7A7266]">{finish.name}</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {product.finishes.map((option, index) => (
                    <button
                      key={option.name}
                      type="button"
                      onClick={() => setFinishIndex(index)}
                      aria-pressed={index === finishIndex}
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                        index === finishIndex
                          ? "border-[#1B1712] text-[#1B1712]"
                          : "border-[#E0D9C6] text-[#5A5346] hover:border-[#1B1712]"
                      }`}
                    >
                      <span
                        aria-hidden
                        className="h-4 w-4 rounded-full border border-black/10"
                        style={{ backgroundColor: option.swatch }}
                      />
                      {option.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Buy row */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-full border border-[#E0D9C6] bg-[#F5F1E6]">
                  <button
                    type="button"
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="grid h-11 w-11 place-items-center rounded-full text-[#5A5346] transition-colors hover:text-[#1B1712]"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className={`${mono.className} w-8 text-center text-sm font-bold`}>{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty(qty + 1)}
                    className="grid h-11 w-11 place-items-center rounded-full text-[#5A5346] transition-colors hover:text-[#1B1712]"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(product.id, qty)}
                  className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors sm:flex-none ${
                    addedId === product.id
                      ? "bg-[#3F6B3A] text-white"
                      : "bg-[#1B1712] text-[#F5F1E6] hover:bg-[#E8A317] hover:text-[#1B1712]"
                  }`}
                >
                  {addedId === product.id ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
                  {addedId === product.id ? "Added to bag" : `Add to bag — ${money(product.price * qty)}`}
                </button>

                <button
                  type="button"
                  onClick={() => setLiked(!liked)}
                  aria-pressed={liked}
                  aria-label="Save to wishlist"
                  className={`grid h-12 w-12 place-items-center rounded-full border transition-colors ${
                    liked ? "border-[#E8A317] bg-[#FBEFCF] text-[#C98C10]" : "border-[#E0D9C6] text-[#5A5346] hover:border-[#1B1712]"
                  }`}
                >
                  <Heart className="h-5 w-5" style={{ fill: liked ? "#E8A317" : "transparent" }} />
                </button>
              </div>

              <div className="mt-6 space-y-1.5">
                {PURCHASE_NOTES.map((note) => (
                  <p key={note} className={`${mono.className} text-[11px] tracking-[0.1em] text-[#98907E]`}>
                    {note}
                  </p>
                ))}
              </div>

              {/* Specs */}
              <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#EAE3D2] pt-6 sm:grid-cols-3">
                {specs.map((spec) => (
                  <div key={spec.label}>
                    <p className={`${mono.className} text-[10px] uppercase tracking-[0.14em] text-[#98907E]`}>{spec.label}</p>
                    <p className="mt-1 text-sm font-medium text-[#1B1712]">{spec.value}</p>
                  </div>
                ))}
              </div>

              <Link
                href={ROUTES.about}
                className="mt-6 inline-flex items-center gap-1.5 border-b border-[#C9C0AC] pb-1 text-sm text-[#5A5346] transition-colors hover:border-[#E8A317] hover:text-[#1B1712]"
              >
                Shipping and returns
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Reviews ─────────────────────────────────────────────── */}
      <section className="border-b border-[#E6DFCE] bg-[#FBF8F0]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className={`${mono.className} mb-4 text-[11px] tracking-[0.22em] text-[#E8A317]`}>FROM THE OWNERS</p>
              <h2 className="max-w-lg text-4xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-5xl">
                Notes from people who live with it.
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <Stars rating={product.rating} />
              <span className={`${mono.className} text-[11px] text-[#7A7266]`}>
                {product.rating} · {product.reviews} REVIEWS
              </span>
            </div>
          </div>

          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            {TESTIMONIALS.map((testimonial) => (
              <figure key={testimonial.name} className="flex flex-col justify-between border-t border-[#E6DFCE] pt-5">
                <div>
                  <Stars rating={5} className="mb-5" />
                  <blockquote className="text-lg leading-[1.4] text-[#2E2A22]">&ldquo;{testimonial.quote}&rdquo;</blockquote>
                </div>
                <figcaption className="mt-7 border-t border-[#E6DFCE] pt-4">
                  <p className="text-sm font-semibold">{testimonial.name}</p>
                  <p className={`${mono.className} mt-1 text-[11px] tracking-wide text-[#98907E]`}>{testimonial.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── Related ─────────────────────────────────────────────── */}
      <section className="border-b border-[#E6DFCE]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className={`${mono.className} mb-4 text-[11px] tracking-[0.22em] text-[#E8A317]`}>KEEP LOOKING</p>
              <h2 className="max-w-lg text-4xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-5xl">
                More from the collection.
              </h2>
            </div>
            <Link
              href={ROUTES.shop}
              className="group inline-flex items-center gap-2 text-sm text-[#5A5346] transition-colors hover:text-[#1B1712]"
            >
              See the whole catalog
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
