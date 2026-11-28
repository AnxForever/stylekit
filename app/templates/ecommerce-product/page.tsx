"use client";

export const dynamic = "force-static";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Heart, Mail, Minus, Plus, ShoppingBag } from "lucide-react";

import { ProductCard } from "./_components/product-card";
import { ProductStage, Stars } from "./_components/product-visual";
import { TemplateChrome } from "./_components/template-chrome";
import { useCart } from "./_components/cart";
import {
  FEATURED,
  FEATURED_MATERIALS,
  FEATURED_SPECS,
  FILTERS,
  HERO,
  MATERIALS_MARQUEE,
  PRODUCTS,
  ROUTES,
  STANDARDS,
  TESTIMONIALS,
  money,
  mono,
  productHref,
  type Category,
} from "./_data";

export default function EcommerceProductTemplate() {
  return (
    <TemplateChrome active="home">
      <HomeContent />
    </TemplateChrome>
  );
}

function HomeContent() {
  const { addedId, addToCart } = useCart();
  const [category, setCategory] = useState<"All" | Category>("All");
  const [qty, setQty] = useState(1);
  const [liked, setLiked] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const visible = category === "All" ? PRODUCTS : PRODUCTS.filter((product) => product.category === category);

  const subscribe = (event: FormEvent) => {
    event.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <>
      {/* ── Hero ────────────────────────────────────────────────── */}
      <section className="relative border-b border-[#E6DFCE]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-14 md:grid-cols-[1.05fr_0.95fr] md:gap-8 md:px-8 md:pb-24 md:pt-20">
          <div>
            <p className={`${mono.className} mg-rise mb-6 flex items-center gap-2.5 text-[11px] tracking-[0.22em] text-[#6E6656]`}>
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#E8A317]" />
              MONO GOODS — DESIGN OBJECTS SINCE 2016
            </p>
            <h1 className="mg-rise text-[2.7rem] font-semibold leading-[1.02] tracking-[-0.02em] md:text-[4.1rem]" style={{ animationDelay: "80ms" }}>
              A short catalog of
              <br />
              things <span className="text-[#E8A317]">worth keeping</span>.
            </h1>
            <p className="mg-rise mt-6 max-w-md text-base leading-relaxed text-[#5A5346] md:text-lg" style={{ animationDelay: "160ms" }}>
              Lighting, seating, and tabletop pieces made from honest materials and built to be
              repaired, not replaced. Photographed plainly, priced fairly, shipped anywhere.
            </p>
            <div className="mg-rise mt-8 flex flex-wrap items-center gap-4" style={{ animationDelay: "240ms" }}>
              <Link
                href={ROUTES.shop}
                className="group inline-flex items-center gap-2 rounded-full bg-[#1B1712] px-6 py-3.5 text-sm font-semibold text-[#F5F1E6] transition-transform hover:-translate-y-0.5"
              >
                Browse the catalog
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={ROUTES.about}
                className="inline-flex items-center gap-1.5 border-b border-[#C9C0AC] pb-1 text-sm text-[#5A5346] transition-colors hover:border-[#E8A317] hover:text-[#1B1712]"
              >
                Read our standards
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <p className={`${mono.className} mg-rise mt-8 text-[11px] tracking-[0.14em] text-[#98907E]`} style={{ animationDelay: "320ms" }}>
              FREE SHIPPING OVER $150 · 10-YEAR WARRANTY · 60-DAY RETURNS
            </p>
          </div>

          {/* Hero product staged large */}
          <div className="mg-rise relative" style={{ animationDelay: "180ms" }}>
            <div className="relative mx-auto aspect-square w-full max-w-md rounded-[28px] border border-[#E6DFCE] bg-[#FBF8F0] shadow-[0_40px_80px_-48px_rgba(27,23,18,0.5)]">
              <div className="mg-float h-full w-full">
                <ProductStage kind={HERO.kind} color={HERO.color} className="h-full w-full" artClassName="w-[68%] max-w-[300px]" />
              </div>

              {/* Price tag */}
              <div className="absolute right-5 top-6 rotate-3">
                <div className="rounded-lg border border-[#E6DFCE] bg-[#F5F1E6] px-3.5 py-2 shadow-sm">
                  <p className={`${mono.className} text-[10px] tracking-[0.14em] text-[#98907E]`}>{HERO.sku}</p>
                  <p className={`${mono.className} text-lg font-bold text-[#1B1712]`}>{money(HERO.price)}</p>
                </div>
              </div>

              {/* Spec pill */}
              <div className={`${mono.className} absolute bottom-6 left-6 rounded-full border border-[#E6DFCE] bg-[#F5F1E6]/90 px-3 py-1.5 text-[10px] tracking-[0.12em] text-[#5A5346] backdrop-blur-sm`}>
                DIMMABLE · 3000K · E27
              </div>
            </div>

            {/* Hero add action */}
            <div className="mt-5 flex items-center justify-between gap-4 rounded-2xl border border-[#E6DFCE] bg-[#FBF8F0] px-5 py-4">
              <div>
                <Link href={productHref(HERO.id)} className="text-sm font-semibold">
                  {HERO.name}
                </Link>
                <p className="text-xs text-[#7A7266]">{HERO.material}</p>
              </div>
              <button
                type="button"
                onClick={() => addToCart(HERO.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                  addedId === HERO.id ? "bg-[#3F6B3A] text-white" : "bg-[#E8A317] text-[#1B1712] hover:bg-[#d0910f]"
                }`}
              >
                {addedId === HERO.id ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                {addedId === HERO.id ? "Added" : "Add to bag"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Materials marquee ───────────────────────────────────── */}
      <section className="overflow-hidden border-b border-[#E6DFCE] bg-[#EFE9DA] py-4">
        <div className="mg-marquee flex w-max items-center gap-10 pr-10">
          {[...MATERIALS_MARQUEE, ...MATERIALS_MARQUEE].map((material, i) => (
            <span key={i} className={`${mono.className} flex items-center gap-10 whitespace-nowrap text-xs tracking-[0.18em] text-[#8A8270]`}>
              {material.toUpperCase()}
              <span className="h-1 w-1 rounded-full bg-[#E8A317]" />
            </span>
          ))}
        </div>
      </section>

      {/* ── Catalog: filters + grid ─────────────────────────────── */}
      <section id="catalog" className="border-b border-[#E6DFCE]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className={`${mono.className} mb-4 text-[11px] tracking-[0.22em] text-[#E8A317]`}>THE CATALOG</p>
              <h2 className="max-w-xl text-4xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-5xl">
                Eight objects, chosen slowly.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#6E6656]">
              We add a piece only when it earns its place. Filter by room, or take the whole
              collection — everything is designed to sit together.
            </p>
          </div>

          {/* Filter chips */}
          <div className="mb-10 flex flex-wrap gap-2.5">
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

          {/* Product grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured deep-dive ──────────────────────────────────── */}
      <section id="featured" className="border-b border-[#E6DFCE] bg-[#FBF8F0]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:gap-16 md:px-8 md:py-24">
          {/* Staged product */}
          <Link href={productHref(FEATURED.id)} className="relative order-1 block aspect-square w-full rounded-[28px] border border-[#E6DFCE] bg-[#F5F1E6]">
            <ProductStage kind={FEATURED.kind} color={FEATURED.color} className="h-full w-full" artClassName="w-[80%] max-w-[380px]" />
            <div className="absolute left-6 top-6">
              <p className={`${mono.className} text-[10px] tracking-[0.18em] text-[#98907E]`}>{FEATURED.sku}</p>
              <p className={`${mono.className} text-[11px] tracking-[0.12em] text-[#5A5346]`}>MADE TO ORDER</p>
            </div>
          </Link>

          {/* Detail */}
          <div className="order-2">
            <p className={`${mono.className} mb-4 text-[11px] tracking-[0.22em] text-[#E8A317]`}>FEATURED · SEATING</p>
            <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-[3.2rem]">
              <Link href={productHref(FEATURED.id)}>{FEATURED.name}</Link>
            </h2>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <span className={`${mono.className} text-2xl font-bold text-[#1B1712]`}>{money(FEATURED.price)}</span>
              <span className="text-sm text-[#7A7266]">or $75/mo for 12 months</span>
              <span className="flex items-center gap-2">
                <Stars rating={FEATURED.rating} />
                <span className={`${mono.className} text-[11px] text-[#98907E]`}>{FEATURED.reviews} reviews</span>
              </span>
            </div>

            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-[#5A5346]">
              {FEATURED.description}
            </p>

            {/* Specs */}
            <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#EAE3D2] pt-6 sm:grid-cols-3">
              {FEATURED_SPECS.map((spec) => (
                <div key={spec.label}>
                  <p className={`${mono.className} text-[10px] uppercase tracking-[0.14em] text-[#98907E]`}>{spec.label}</p>
                  <p className="mt-1 text-sm font-medium text-[#1B1712]">{spec.value}</p>
                </div>
              ))}
            </div>

            {/* Materials */}
            <div className="mt-7">
              <p className={`${mono.className} mb-3 text-[10px] uppercase tracking-[0.16em] text-[#98907E]`}>Materials</p>
              <div className="flex flex-wrap gap-2">
                {FEATURED_MATERIALS.map((material) => (
                  <span key={material} className="rounded-full border border-[#E0D9C6] px-3 py-1.5 text-xs text-[#5A5346]">
                    {material}
                  </span>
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
                onClick={() => addToCart(FEATURED.id, qty)}
                className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors sm:flex-none ${
                  addedId === FEATURED.id ? "bg-[#3F6B3A] text-white" : "bg-[#1B1712] text-[#F5F1E6] hover:bg-[#E8A317] hover:text-[#1B1712]"
                }`}
              >
                {addedId === FEATURED.id ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
                {addedId === FEATURED.id ? "Added to bag" : `Add to bag — ${money(FEATURED.price * qty)}`}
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

            <p className={`${mono.className} mt-5 text-[11px] tracking-[0.1em] text-[#98907E]`}>
              MADE TO ORDER · SHIPS IN 3–4 WEEKS · FREE WHITE-GLOVE DELIVERY
            </p>
          </div>
        </div>
      </section>

      {/* ── Our standards ───────────────────────────────────────── */}
      <section id="standards" className="bg-[#1B1712] text-[#F5F1E6]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-lg text-4xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-5xl">
              The standards behind every object.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#B8B0A0]">
              We would rather make fewer things properly. These three promises apply to every piece
              in the catalog, from the $68 carafe to the $890 chair.
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-2xl bg-[#3A342A] sm:grid-cols-3">
            {STANDARDS.map((standard) => (
              <div key={standard.title} className="bg-[#1B1712] p-8">
                <span className="mb-6 inline-grid h-11 w-11 place-items-center rounded-full bg-[#E8A317]">
                  <standard.icon className="h-5 w-5 text-[#1B1712]" strokeWidth={2} />
                </span>
                <h3 className="mb-2.5 text-xl font-semibold">{standard.title}</h3>
                <p className="text-sm leading-relaxed text-[#B8B0A0]">{standard.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ────────────────────────────────────────── */}
      <section className="border-b border-[#E6DFCE]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <p className={`${mono.className} mb-12 text-[11px] tracking-[0.22em] text-[#E8A317]`}>FROM THE OWNERS</p>
          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            {TESTIMONIALS.map((testimonial) => (
              <figure key={testimonial.name} className="flex flex-col justify-between">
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

      {/* ── Newsletter ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-[#E6DFCE] bg-[#FBF8F0]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 55% 70% at 50% 120%, rgba(232,163,23,0.16), transparent 62%)" }}
        />
        <div className="relative mx-auto max-w-2xl px-5 py-20 text-center md:px-8 md:py-28">
          <p className={`${mono.className} mb-5 text-[11px] tracking-[0.22em] text-[#E8A317]`}>THE STUDIO LIST</p>
          <h2 className="mx-auto max-w-xl text-4xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-5xl">
            First look at new objects.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-[#5A5346]">
            Restocks, workshop notes, and the occasional half-finished idea. Join and take ten
            percent off your first order — no daily emails, we promise.
          </p>

          {subscribed ? (
            <div className="mx-auto mt-9 flex max-w-md items-center justify-center gap-3 rounded-full border border-[#CDE0C7] bg-[#EBF3E7] px-6 py-4 text-sm font-medium text-[#3F6B3A]">
              <Check className="h-4 w-4" />
              You&apos;re on the list — check your inbox for the code.
            </div>
          ) : (
            <form onSubmit={subscribe} className="mx-auto mt-9 flex max-w-md flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98907E]" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@studio.com"
                  aria-label="Email address"
                  className="w-full rounded-full border border-[#E0D9C6] bg-[#F5F1E6] py-3.5 pl-11 pr-4 text-sm text-[#1B1712] outline-none transition-colors placeholder:text-[#A79E89] focus:border-[#E8A317]"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1B1712] px-6 py-3.5 text-sm font-semibold text-[#F5F1E6] transition-colors hover:bg-[#E8A317] hover:text-[#1B1712]"
              >
                Subscribe
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
          <p className={`${mono.className} mt-5 text-[10px] tracking-[0.12em] text-[#A79E89]`}>NO SPAM · UNSUBSCRIBE ANYTIME</p>
        </div>
      </section>
    </>
  );
}
