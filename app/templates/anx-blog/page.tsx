"use client";

export const dynamic = "force-static";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Loader2, Send, Sparkles, X } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import {
  BLOG_SITE,
  LAB_ITEMS,
  POST_ITEMS,
  SKILLS,
  type LabItem,
} from "./_data";

// ─── Types ───────────────────────────────────────────────────────────────────

type ContactForm = {
  name: string;
  email: string;
  message: string;
};

type ContactErrors = {
  name?: string;
  email?: string;
  message?: string;
};

type ContactState = "idle" | "loading" | "success" | "error";

// ─── TapeLine ────────────────────────────────────────────────────────────────

function TapeLine() {
  return (
    <div className="-rotate-2 border-y-4 border-black bg-[var(--accent-pink)] text-black">
      <div className="overflow-hidden py-4">
        <div className="flex min-w-[1400px] animate-[marquee_16s_linear_infinite] gap-8 px-4 font-black uppercase tracking-tight text-4xl">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="inline-flex items-center gap-6">
              <Sparkles className="h-10 w-10 shrink-0" aria-hidden="true" />
              <span className="text-transparent [-webkit-text-stroke:2px_#000]">
                Full Stack
              </span>
              <span>Creative Dev</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Lab Detail Modal ─────────────────────────────────────────────────────────

function LabModal({
  item,
  onClose,
}: {
  item: LabItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!item) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/75"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative z-10 w-full max-w-lg border-4 border-black bg-white shadow-[10px_10px_0_#000]">
        {/* Header */}
        <div className="flex items-start justify-between border-b-4 border-black bg-[var(--accent-violet)] px-5 py-4">
          <div>
            <p className="text-[10px] font-black tracking-[0.18em] text-white/70 uppercase">
              LAB PROJECT {item.index}
            </p>
            <h4 className="text-2xl font-black leading-tight tracking-[-0.03em] text-white">
              {item.title}
            </h4>
          </div>
          <button
            onClick={onClose}
            className="mt-0.5 border-2 border-white/40 bg-white/10 p-1.5 text-white hover:bg-white/20"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-5 px-5 py-6">
          <p className="text-sm leading-relaxed text-zinc-700">{item.description}</p>

          <div>
            <p className="mb-2 text-[10px] font-black tracking-[0.16em] text-zinc-400 uppercase">
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="border-2 border-black bg-[var(--accent-green)] px-3 py-1 text-[10px] font-black tracking-[0.14em]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 border-t-2 border-zinc-100 pt-4">
            <Link
              href={`/templates/anx-blog/lab/${item.slug}`}
              className="inline-flex items-center gap-2 border-4 border-black bg-black px-4 py-2.5 text-xs font-black tracking-[0.12em] text-white uppercase shadow-[4px_4px_0_#555] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
            >
              <span>View Project</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              onClick={onClose}
              className="border-2 border-black px-4 py-2.5 text-xs font-black tracking-[0.12em] uppercase hover:bg-zinc-100"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Contact Form ─────────────────────────────────────────────────────────────

function ContactForm() {
  const [form, setForm] = useState<ContactForm>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [contactState, setContactState] = useState<ContactState>("idle");

  function validate(): boolean {
    const next: ContactErrors = {};
    if (!form.name.trim()) next.name = "Name is required.";
    if (!form.email.trim() || !form.email.includes("@"))
      next.email = "Enter a valid email address.";
    if (form.message.trim().length < 10)
      next.message = "Message must be at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleChange(field: keyof ContactForm, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    setContactState("loading");
    setTimeout(() => {
      setContactState("success");
    }, 1500);
  }

  if (contactState === "success") {
    return (
      <div className="border-4 border-black bg-[var(--accent-green)] p-6 shadow-[6px_6px_0_#000]">
        <p className="text-xl font-black tracking-[-0.02em]">Message sent!</p>
        <p className="mt-1 text-sm font-bold leading-relaxed text-black/70">
          Thanks for reaching out. I&apos;ll get back to you soon.
        </p>
        <button
          onClick={() => {
            setForm({ name: "", email: "", message: "" });
            setErrors({});
            setContactState("idle");
          }}
          className="mt-4 border-2 border-black bg-black px-4 py-2 text-xs font-black tracking-[0.12em] text-[var(--accent-green)] uppercase hover:bg-zinc-800"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Name */}
      <div>
        <label className="mb-1.5 block text-[10px] font-black tracking-[0.16em] uppercase">
          Name
        </label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => handleChange("name", e.target.value)}
          placeholder="Your name"
          className={`w-full border-2 border-black bg-white px-3 py-2.5 text-sm font-bold outline-none placeholder:text-zinc-400 focus:border-[var(--accent-pink)] ${errors.name ? "border-red-500" : ""}`}
        />
        {errors.name && (
          <p className="mt-1 text-[10px] font-black tracking-wide text-red-600">{errors.name}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label className="mb-1.5 block text-[10px] font-black tracking-[0.16em] uppercase">
          Email
        </label>
        <input
          type="email"
          value={form.email}
          onChange={(e) => handleChange("email", e.target.value)}
          placeholder="you@example.com"
          className={`w-full border-2 border-black bg-white px-3 py-2.5 text-sm font-bold outline-none placeholder:text-zinc-400 focus:border-[var(--accent-pink)] ${errors.email ? "border-red-500" : ""}`}
        />
        {errors.email && (
          <p className="mt-1 text-[10px] font-black tracking-wide text-red-600">{errors.email}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label className="mb-1.5 block text-[10px] font-black tracking-[0.16em] uppercase">
          Message
        </label>
        <textarea
          value={form.message}
          onChange={(e) => handleChange("message", e.target.value)}
          placeholder="What's on your mind?"
          rows={4}
          className={`w-full resize-none border-2 border-black bg-white px-3 py-2.5 text-sm font-bold outline-none placeholder:text-zinc-400 focus:border-[var(--accent-pink)] ${errors.message ? "border-red-500" : ""}`}
        />
        {errors.message && (
          <p className="mt-1 text-[10px] font-black tracking-wide text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={contactState === "loading"}
        className="inline-flex items-center gap-2 border-4 border-black bg-black px-6 py-3 text-xs font-black tracking-[0.14em] text-white uppercase shadow-[4px_4px_0_#555] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none disabled:cursor-not-allowed disabled:opacity-60"
      >
        {contactState === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Send Message</span>
          </>
        )}
      </button>
    </form>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AnxBlogTemplate() {
  const [selectedLab, setSelectedLab] = useState<LabItem | null>(null);
  const gridCells = useMemo(() => Array.from({ length: 380 }), []);

  return (
    <TemplateChrome active="home">
      <LabModal item={selectedLab} onClose={() => setSelectedLab(null)} />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative flex min-h-[78vh] items-center justify-center overflow-hidden px-4 pb-24 pt-36 md:min-h-screen md:pt-28">
        <div className="pointer-events-none absolute inset-0 grid grid-cols-[repeat(20,minmax(0,1fr))] grid-rows-[repeat(19,minmax(0,1fr))] opacity-10">
          {gridCells.map((_, i) => (
            <div key={i} className="border border-black" />
          ))}
        </div>

        <div className="pointer-events-none absolute left-[8%] top-[22%] h-64 w-64 bg-[var(--accent-blue)]/30 blur-3xl" />
        <div className="pointer-events-none absolute right-[8%] top-[16%] h-72 w-72 bg-[var(--accent-green)]/45 blur-3xl" />
        <div className="pointer-events-none absolute left-[16%] top-[42%] h-80 w-80 bg-[var(--accent-pink)]/40 blur-3xl" />

        <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-[1fr_340px] md:items-end">
          <div className="space-y-4">
            <span className="inline-block -rotate-2 border-2 border-black bg-[var(--accent-pink)] px-3 py-1 text-[11px] font-black tracking-[0.15em]">
              HELLO WORLD
            </span>

            <h1 className="text-[60px] font-black uppercase leading-[0.9] tracking-[-0.06em] md:text-[138px]">
              <span className="block">
                DIG<span className="text-zinc-400">IT</span>AL
              </span>
            </h1>

            <h2 className="flex flex-wrap items-center gap-x-2 text-[52px] font-black uppercase leading-[0.85] tracking-[-0.06em] md:text-[128px]">
              <span className="bg-[var(--accent-pink)] px-2">AL</span>
              <span className="bg-[var(--accent-orange)] px-2 text-white">CH</span>
              <span className="bg-[var(--accent-blue)] px-2 text-white">E</span>
              <span className="text-transparent [-webkit-text-stroke:2px_#000]">MIST</span>
            </h2>

            <div className="h-2 w-full max-w-lg border-2 border-black bg-[var(--accent-green)]" />
          </div>

          <div className="-rotate-3 border-4 border-black bg-black p-5 font-mono text-sm text-[var(--accent-green)] shadow-[8px_8px_0_#7aff00]">
            {BLOG_SITE.status.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>

        <Link
          href="/templates/anx-blog#lab"
          className="absolute bottom-6 left-4 inline-flex items-center gap-2 border-2 border-black bg-[var(--accent-yellow)] px-4 py-2 text-[11px] font-black tracking-[0.16em] shadow-[3px_3px_0_#000] md:left-10"
        >
          <span>SCROLL</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </section>

      <TapeLine />

      {/* ── Lab ──────────────────────────────────────────────────────────── */}
      <section id="lab" className="relative overflow-hidden border-y-2 border-zinc-100 px-4 py-24 md:py-28">
        <div className="pointer-events-none absolute -left-14 top-24 h-72 w-72 rounded-full bg-[var(--accent-blue)]/14 blur-3xl" />

        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex items-end justify-between">
            <h3 className="text-5xl font-black uppercase tracking-[-0.05em] md:text-7xl">
              THE <span className="text-[var(--accent-violet)]">LAB</span>
            </h3>
            <span className="text-lg font-black tracking-[0.18em] text-zinc-300">001-004</span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {LAB_ITEMS.map((item, idx) => (
              <button
                id={idx === 0 ? "work" : undefined}
                key={item.index}
                onClick={() => setSelectedLab(item)}
                className="group w-full border-4 border-black bg-white p-6 text-left shadow-[6px_6px_0_#000] transition-all hover:-translate-y-1 hover:translate-x-1 hover:shadow-[10px_10px_0_#000]"
              >
                <div className="mb-4 flex items-start justify-between">
                  <span className="text-4xl font-black tracking-[-0.06em] text-zinc-300">
                    {item.index}
                  </span>
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </div>
                <h4 className="mb-2 text-2xl font-black leading-tight tracking-[-0.03em]">
                  {item.title}
                </h4>
                <p className="mb-5 text-sm leading-relaxed text-zinc-600">{item.description}</p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border-2 border-black bg-zinc-100 px-2 py-1 text-[10px] font-black tracking-[0.14em]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Blog Logs ────────────────────────────────────────────────────── */}
      <section id="logs" className="relative overflow-hidden px-4 py-24 md:py-28">
        <div className="pointer-events-none absolute bottom-10 left-0 h-72 w-72 bg-[var(--accent-green)]/18 blur-3xl" />
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <h3 className="text-5xl font-black uppercase leading-[0.84] tracking-[-0.05em] md:text-7xl">
                LATEST
                <br />
                <span className="bg-gradient-to-r from-[var(--accent-green)] to-[var(--accent-blue)] bg-clip-text text-transparent">
                  LOGS
                </span>
              </h3>
              <p className="mt-3 font-mono text-sm text-zinc-600">{"// technical notes + process"}</p>
            </div>
            <span className="text-3xl font-black tracking-[0.08em] text-zinc-200">001-004</span>
          </div>

          <div className="space-y-4">
            {POST_ITEMS.map((post) => (
              <Link
                key={post.index}
                href={`/templates/anx-blog/blog/${post.slug}`}
                className="group block border-4 border-black bg-white px-5 py-4 shadow-[5px_5px_0_#000] transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="min-w-10 text-2xl font-black text-zinc-300">{post.index}</span>
                    <div>
                      <p className="mb-1 text-[11px] font-black uppercase tracking-[0.14em] text-zinc-500">
                        {post.category}
                      </p>
                      <p className="text-xl font-black tracking-[-0.03em] md:text-2xl">{post.title}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-black tracking-[0.14em] text-zinc-600">
                    <span>{post.date}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── About / Toolkit ──────────────────────────────────────────────── */}
      <section id="about" className="border-y-4 border-black bg-[var(--accent-orange)] px-4 py-24 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 inline-block border-4 border-black bg-white px-4 py-3 shadow-[6px_6px_0_#000]">
            <h3 className="text-5xl font-black uppercase leading-[0.82] tracking-[-0.04em] md:text-7xl">
              THE
              <br />
              <span className="text-transparent [-webkit-text-stroke:2px_#000]">TOOLKIT</span>
            </h3>
            <p className="mt-2 border-t-2 border-black pt-2 text-[10px] font-black tracking-[0.15em]">
              {"// WEAPONS OF CHOICE"}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {SKILLS.map((skill) => (
              <div key={skill.label} className="border-2 border-black bg-white p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-black uppercase tracking-[0.12em]">
                    {skill.label}
                  </span>
                  <span className="text-sm font-black">{skill.value}%</span>
                </div>
                <div className="h-3 border-2 border-black bg-zinc-100">
                  <div
                    className="h-full bg-black transition-all duration-700"
                    style={{ width: `${skill.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ──────────────────────────────────────────────────────── */}
      <section id="contact" className="relative overflow-hidden px-4 py-24 md:py-28">
        <div className="absolute right-14 top-10 h-56 w-56 rotate-12 bg-[var(--accent-pink)]/14" />
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <span className="-rotate-2 inline-block border-2 border-black bg-black px-3 py-1 text-[10px] font-black tracking-[0.14em] text-white">
                READY TO START?
              </span>
              <h3 className="mt-4 text-6xl font-black uppercase leading-[0.82] tracking-[-0.06em] md:text-8xl">
                LET&apos;S
                <br />
                <span className="text-transparent [-webkit-text-stroke:2px_#000]">TALK</span>
              </h3>
            </div>

            <div className="space-y-3">
              <a
                href={`mailto:${BLOG_SITE.email}`}
                className="inline-flex border-4 border-black bg-[var(--accent-yellow)] px-4 py-3 text-2xl font-black tracking-[-0.02em] shadow-[6px_6px_0_#000]"
              >
                {BLOG_SITE.email}
              </a>
              <div className="flex flex-wrap gap-2 text-[10px] font-black tracking-[0.15em]">
                <a
                  href={BLOG_SITE.github}
                  className="border-2 border-black bg-white px-3 py-1.5"
                >
                  GITHUB
                </a>
                <a
                  href={`mailto:${BLOG_SITE.email}`}
                  className="border-2 border-black bg-white px-3 py-1.5"
                >
                  EMAIL
                </a>
              </div>
              <p className="text-[10px] font-black tracking-[0.16em] text-zinc-500">
                DESIGNED + BUILT BY ANX
              </p>
            </div>
          </div>

          {/* Contact form */}
          <div className="border-4 border-black bg-white p-6 shadow-[6px_6px_0_#000] md:max-w-xl">
            <p className="mb-5 text-[10px] font-black tracking-[0.18em] text-zinc-500 uppercase">
              Or send a message directly
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
