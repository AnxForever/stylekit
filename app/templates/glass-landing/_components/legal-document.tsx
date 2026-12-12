import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { TemplateChrome } from "./template-chrome";
import { GLASS_SOFT, LEGAL_UPDATED, ROUTES, type LegalSection, type PageKey } from "../_data";
import { display, mono } from "../_fonts";

export function LegalDocument({
  active,
  eyebrow,
  heading,
  intro,
  sections,
}: {
  active: PageKey;
  eyebrow: string;
  heading: ReactNode;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <TemplateChrome active={active}>
      <section className="border-b border-white/[0.06]">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-14 md:px-8 md:pb-16 md:pt-20">
          <p className={`${mono.className} noc-rise mb-6 text-xs tracking-[0.22em] text-[#7DE3E0]`}>{eyebrow}</p>
          <h1
            className={`${display.className} noc-rise max-w-2xl text-[2.8rem] font-medium leading-[1] tracking-tight md:text-[3.8rem]`}
            style={{ animationDelay: "80ms" }}
          >
            {heading}
          </h1>
          <p
            className="noc-rise mt-6 max-w-xl text-sm leading-relaxed text-[#E7F2F0]/55 md:text-base"
            style={{ animationDelay: "160ms" }}
          >
            {intro}
          </p>
          <p className={`${mono.className} noc-rise mt-8 text-[11px] tracking-[0.16em] text-[#E7F2F0]/30`} style={{ animationDelay: "240ms" }}>
            {LEGAL_UPDATED.toUpperCase()}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
        <div className="space-y-4">
          {sections.map((section, index) => (
            <article key={section.title} className={`rounded-2xl ${GLASS_SOFT} p-6 md:p-7`}>
              <div className="mb-3 flex items-baseline gap-3">
                <span className={`${mono.className} text-[10px] tracking-[0.18em] text-[#7DE3E0]/70`}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="text-base font-semibold">{section.title}</h2>
              </div>
              <p className="pl-8 text-sm leading-relaxed text-[#E7F2F0]/55">{section.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-5">
          <p className="text-sm leading-relaxed text-[#E7F2F0]/50">
            A question this page does not answer belongs in the studio inbox.
          </p>
          <Link
            href={ROUTES.contact}
            className={`${mono.className} inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-[11px] tracking-[0.14em] text-[#E7F2F0] transition-colors hover:bg-white/10`}
          >
            WRITE TO US
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </TemplateChrome>
  );
}
