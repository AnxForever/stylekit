"use client";

import Link from "next/link";
import { useState } from "react";
import { localizeHref } from "@/lib/i18n/routing";
import type { Locale } from "@/lib/i18n/translations";
import { StyleAdvisor } from "./style-advisor";

export function StyleAdvisorStandalone({ locale = "zh" }: { locale?: Locale }) {
  const zh = locale === "zh";
  const [appliedStyle, setAppliedStyle] = useState<string | null>(null);

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-5">
          <Link href={localizeHref("/", locale)} className="font-mono text-sm tracking-[0.16em] hover:opacity-70">STYLEKIT</Link>
          <div className="flex items-center gap-4 text-sm text-muted">
            <Link href="/workspace" className="hover:text-foreground">{zh ? "项目工作区" : "Workspace"}</Link>
            <span aria-hidden="true">/</span>
            <span>{zh ? "AI 风格顾问" : "AI Style Advisor"}</span>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-12 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-20 lg:py-20">
        <section className="flex flex-col justify-center" aria-labelledby="standalone-advisor-title">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-muted">{zh ? "视觉编译器" : "Visual compiler"} / 01</p>
          <h1 id="standalone-advisor-title" className="mt-5 max-w-3xl text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-7xl">
            {zh ? "先确定视觉语法，" : "Choose a visual style "}
            <span className="text-muted">{zh ? "再开始写代码。" : "before you start coding."}</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-muted">
            {zh
              ? "用自然语言描述你的产品，AI 会从 StyleKit 的已验证风格中做出选择，并解释为什么。最终代码仍由 StyleKit 的设计系统和生成器负责。"
              : "Describe your product in plain language. The advisor recommends a verified StyleKit style and explains why it fits. StyleKit’s generator uses the design system to produce the code."}
          </p>

          <div className="mt-12 grid max-w-xl gap-4 border-y border-border py-5 text-sm sm:grid-cols-3">
            <div><p className="font-mono text-xs text-muted">01</p><p className="mt-2">{zh ? "描述需求" : "Describe your project"}</p></div>
            <div><p className="font-mono text-xs text-muted">02</p><p className="mt-2">{zh ? "匹配风格" : "Find a match"}</p></div>
            <div><p className="font-mono text-xs text-muted">03</p><p className="mt-2">{zh ? "选定风格" : "Choose a style"}</p></div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2 text-xs text-muted">
            <span className="border border-border px-3 py-2">StyleIntent JSON</span>
            <span className="border border-border px-3 py-2">StylePack</span>
            <span className="border border-border px-3 py-2">{zh ? "确定性生成器" : "Deterministic Generator"}</span>
          </div>

          {appliedStyle ? (
            <div className="mt-10 max-w-xl border-l-2 border-foreground pl-4" role="status" aria-live="polite">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{zh ? "本页选择" : "Selected on this page"}</p>
              <p className="mt-2 text-sm">{zh
                ? <>已在本页选择 <strong>{appliedStyle}</strong>。这个选择不会修改项目。进入项目工作区后，请在项目设置中手动选择该风格。</>
                : <>You chose <strong>{appliedStyle}</strong> on this page. Your project is unchanged. To use this style, select it in your workspace project settings.</>}</p>
              <Link href="/workspace" className="mt-3 inline-block text-sm underline underline-offset-4">{zh ? "进入项目工作区" : "Open workspace"} →</Link>
            </div>
          ) : null}
        </section>

        <div className="lg:pt-8">
          <StyleAdvisor
            locale={locale}
            onApplyStyle={setAppliedStyle}
            applyLabel={zh ? "选择此风格" : "Choose this style"}
            applyHelpText={zh ? "这只会在当前页面记录选择，不会修改项目。" : "This selection only applies to this page. Your project stays unchanged."}
          />
        </div>
      </div>
    </main>
  );
}
