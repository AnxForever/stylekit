import { Tag } from "lucide-react";

import { BrutalCard, BrutalSection, BrutalTag } from "@/components/ui/brutal";
import { BrutalLinkButton } from "./_components/brutal-link-button";
import { FaqAccordion } from "./_components/faq-accordion";
import { FeatureTabs } from "./_components/feature-tabs";
import { SignupForm } from "./_components/signup-form";
import { TemplateChrome } from "./_components/template-chrome";
import {
  FAQ_ITEMS,
  HOME_FAQ_COUNT,
  PRICING_PLANS,
  STATS,
  TEMPLATE_HOME,
  TEMPLATE_PRICING,
} from "./_data";

export const dynamic = "force-static";

export default function BrutalLandingTemplate() {
  return (
    <TemplateChrome active="home">
      {/* Hero Section */}
      <BrutalSection className="pt-32 pb-20 bg-[#ccff00]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <BrutalTag className="mb-6">NEW 新产品发布</BrutalTag>
              <h1 className="text-5xl md:text-7xl font-black leading-[1.1] mb-6">
                让你的
                <br />
                想法
                <br />
                <span className="text-[#ff006e]">炸裂</span>出来
              </h1>
              <p className="text-lg md:text-xl mb-8 max-w-md">
                不再拘泥于无聊的设计。用 Neo-Brutalist 风格让你的产品脱颖而出。
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <BrutalLinkButton href={TEMPLATE_PRICING} variant="primary" size="lg">
                  免费试用 →
                </BrutalLinkButton>
                <BrutalLinkButton
                  href={`${TEMPLATE_HOME}#features`}
                  variant="secondary"
                  size="lg"
                >
                  查看演示
                </BrutalLinkButton>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-white border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] p-8 rotate-3">
                <div className="w-full h-full bg-[#ff006e] border-4 border-black flex items-center justify-center">
                  <span className="text-white text-8xl font-black">?!</span>
                </div>
              </div>
              <div className="absolute -bottom-8 -left-8 bg-[#00d9ff] border-4 border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] -rotate-6">
                <span className="font-black text-xl">BOLD DESIGN</span>
              </div>
            </div>
          </div>
        </div>
      </BrutalSection>

      {/* Stats Section */}
      <BrutalSection id="about" className="py-12 bg-black text-white border-y-4 border-black">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl md:text-5xl font-black text-[#ccff00]">
                  {stat.value}
                </div>
                <div className="text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </BrutalSection>

      <FeatureTabs />

      {/* Pricing Section */}
      <BrutalSection id="pricing" className="py-20 bg-[#f0f0f0]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <BrutalTag className="mb-4">
              <Tag className="w-4 h-4 inline mr-1" /> 透明定价
            </BrutalTag>
            <h2 className="text-4xl md:text-5xl font-black">简单明了的价格</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {PRICING_PLANS.map((plan) => (
              <BrutalCard
                key={plan.name}
                className={`p-8 ${
                  plan.popular ? "bg-[#ff006e] text-white -translate-y-4" : "bg-white"
                }`}
              >
                {plan.popular && (
                  <div className="bg-black text-white text-xs font-black px-3 py-1 inline-block mb-4">
                    最受欢迎
                  </div>
                )}
                <h3 className="text-xl font-black mb-2">{plan.name}</h3>
                <div className="text-4xl font-black mb-6">
                  {plan.price}
                  {plan.price !== "定制" && <span className="text-lg">/月</span>}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <span>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <BrutalLinkButton
                  href={TEMPLATE_PRICING}
                  variant={plan.popular ? "secondary" : "primary"}
                  className="w-full"
                >
                  {plan.ctaLabel}
                </BrutalLinkButton>
              </BrutalCard>
            ))}
          </div>
        </div>
      </BrutalSection>

      <SignupForm />

      {/* FAQ Section */}
      <BrutalSection className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-16">
            <BrutalTag className="mb-4">FAQ 常见问题</BrutalTag>
            <h2 className="text-4xl md:text-5xl font-black">你可能想知道的</h2>
          </div>

          <FaqAccordion items={FAQ_ITEMS.slice(0, HOME_FAQ_COUNT)} />
        </div>
      </BrutalSection>
    </TemplateChrome>
  );
}
