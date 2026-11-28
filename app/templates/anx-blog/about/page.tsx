import Link from "next/link";
import { ArrowRight, Github, Mail, Send } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import { BLOG_SITE, SKILLS } from "../_data";

export const dynamic = "force-static";

export default function AnxAboutPage() {
  return (
    <TemplateChrome active="about">
      <section className="relative overflow-hidden px-4 pb-20 pt-32 md:pt-40">
        <div className="pointer-events-none absolute -left-10 top-32 h-72 w-72 bg-[var(--accent-green)]/30 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-16 h-64 w-64 bg-[var(--accent-pink)]/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl gap-10 md:grid-cols-[1fr_340px] md:items-end">
          <div>
            <span className="inline-block -rotate-2 border-2 border-black bg-[var(--accent-green)] px-3 py-1 text-[10px] font-black tracking-[0.15em]">
              ABOUT / THE MAKER
            </span>
            <h1 className="mt-4 text-[56px] font-black uppercase leading-[0.84] tracking-[-0.06em] md:text-[118px]">
              THE
              <br />
              <span className="text-transparent [-webkit-text-stroke:2px_#000]">MAKER</span>
            </h1>
            <p className="mt-4 font-mono text-sm text-zinc-600">
              {"// bio, stack, and a way to reach me"}
            </p>
          </div>

          <div className="-rotate-3 border-4 border-black bg-black p-5 font-mono text-sm text-[var(--accent-green)] shadow-[8px_8px_0_#7aff00]">
            <p className="text-white/40">{"// profile"}</p>
            <p className="mt-2 text-2xl font-black tracking-tight text-white">
              {BLOG_SITE.name}
            </p>
            <p>{BLOG_SITE.role}</p>
            <p className="mt-2">
              <a href={`mailto:${BLOG_SITE.email}`} className="underline">
                {BLOG_SITE.email}
              </a>
            </p>
            <p className="text-white/40">{"/* based in the browser */"}</p>
          </div>
        </div>
      </section>

      <section className="border-y-4 border-black bg-white px-4 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[240px_minmax(0,1fr)]">
          <div>
            <h2 className="text-3xl font-black uppercase tracking-[-0.03em]">BIO</h2>
            <p className="mt-2 border-t-2 border-black pt-2 text-[10px] font-black tracking-[0.15em]">
              {"// SHORT VERSION"}
            </p>
          </div>

          <div>
            <div className="space-y-4 text-base leading-8 text-zinc-700">
              {BLOG_SITE.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-8 space-y-3">
              {BLOG_SITE.focus.map((item, index) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-2 border-black bg-zinc-50 px-4 py-3"
                >
                  <span className="mt-0.5 border-2 border-black bg-[var(--accent-yellow)] px-1.5 text-[10px] font-black">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-black tracking-[-0.01em]">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/templates/anx-blog/blog"
                className="inline-flex items-center gap-2 border-4 border-black bg-black px-4 py-2.5 text-xs font-black tracking-[0.12em] text-white uppercase shadow-[4px_4px_0_#555] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
              >
                Read the logs
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/templates/anx-blog#work"
                className="inline-flex items-center gap-2 border-4 border-black bg-white px-4 py-2.5 text-xs font-black tracking-[0.12em] uppercase shadow-[4px_4px_0_#000] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
              >
                See the lab
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b-4 border-black bg-[var(--accent-orange)] px-4 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 inline-block border-4 border-black bg-white px-4 py-3 shadow-[6px_6px_0_#000]">
            <h2 className="text-4xl font-black uppercase leading-[0.82] tracking-[-0.04em] md:text-6xl">
              THE
              <br />
              <span className="text-transparent [-webkit-text-stroke:2px_#000]">TOOLKIT</span>
            </h2>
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

      <section className="relative overflow-hidden px-4 py-20 md:py-24">
        <div className="absolute right-10 top-8 h-48 w-48 rotate-12 bg-[var(--accent-pink)]/14" />
        <div className="relative mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <span className="-rotate-2 inline-block border-2 border-black bg-black px-3 py-1 text-[10px] font-black tracking-[0.14em] text-white">
                OPEN CHANNEL
              </span>
              <h2 className="mt-4 text-5xl font-black uppercase leading-[0.82] tracking-[-0.06em] md:text-7xl">
                LET&apos;S
                <br />
                <span className="text-transparent [-webkit-text-stroke:2px_#000]">TALK</span>
              </h2>
            </div>

            <div className="space-y-3">
              <a
                href={`mailto:${BLOG_SITE.email}`}
                className="inline-flex items-center gap-3 border-4 border-black bg-[var(--accent-yellow)] px-4 py-3 text-xl font-black tracking-[-0.02em] shadow-[6px_6px_0_#000] md:text-2xl"
              >
                <Mail className="h-5 w-5" />
                {BLOG_SITE.email}
              </a>
              <div className="flex flex-wrap gap-2 text-[10px] font-black tracking-[0.15em]">
                <a
                  href={BLOG_SITE.github}
                  className="inline-flex items-center gap-2 border-2 border-black bg-white px-3 py-1.5"
                >
                  <Github className="h-3.5 w-3.5" />
                  GITHUB
                </a>
                <Link
                  href="/templates/anx-blog#contact"
                  className="inline-flex items-center gap-2 border-2 border-black bg-white px-3 py-1.5"
                >
                  <Send className="h-3.5 w-3.5" />
                  CONTACT FORM
                </Link>
              </div>
              <p className="text-[10px] font-black tracking-[0.16em] text-zinc-500">
                DESIGNED + BUILT BY ANX
              </p>
            </div>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
