import { Tag } from "lucide-react";

import { BrutalCard, BrutalSection, BrutalTag } from "@/components/ui/brutal";
import { BrutalLinkButton } from "../_components/brutal-link-button";
import { TemplateChrome } from "../_components/template-chrome";
import {
  PLAN_INCLUDES,
  PRICING_PLANS,
  TEMPLATE_CONTACT,
  TEMPLATE_FAQ,
} from "../_data";

export default function BrutalPricingPage() {
  return (
    <TemplateChrome active="pricing">
      <BrutalSection className="pt-32 pb-16 bg-[#ccff00]">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <BrutalTag className="mb-6">
            <Tag className="w-4 h-4 inline mr-1" /> 透明定价
          </BrutalTag>
          <h1 className="text-5xl md:text-7xl font-black leading-[1.1] mb-6">
            简单明了的
            <br />
            <span className="text-[#ff006e]">价格</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            没有隐藏费用，也没有锁定合同。选一个适合现在的方案，随时升级或取消。
          </p>
        </div>
      </BrutalSection>

      <BrutalSection className="py-20 bg-[#f0f0f0]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {PRICING_PLANS.map((plan) => (
              <BrutalCard
                key={plan.name}
                className={`p-8 flex flex-col ${
                  plan.popular ? "bg-[#ff006e] text-white -translate-y-4" : "bg-white"
                }`}
              >
                {plan.popular && (
                  <div className="bg-black text-white text-xs font-black px-3 py-1 inline-block mb-4 self-start">
                    最受欢迎
                  </div>
                )}
                <h2 className="text-xl font-black mb-2">{plan.name}</h2>
                <div className="text-4xl font-black mb-3">
                  {plan.price}
                  {plan.price !== "定制" && <span className="text-lg">/月</span>}
                </div>
                <p className="text-sm leading-relaxed mb-6">{plan.summary}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <span>✓</span> {feature}
                    </li>
                  ))}
                </ul>
                <BrutalLinkButton
                  href={plan.ctaHref}
                  variant={plan.popular ? "secondary" : "primary"}
                  className="w-full mt-auto"
                >
                  {plan.ctaLabel}
                </BrutalLinkButton>
              </BrutalCard>
            ))}
          </div>
        </div>
      </BrutalSection>

      <BrutalSection className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-start">
          <div>
            <BrutalTag className="mb-4">INCLUDED 全部包含</BrutalTag>
            <h2 className="text-4xl md:text-5xl font-black mb-8">每个方案都有</h2>
            <ul className="grid sm:grid-cols-2 gap-4">
              {PLAN_INCLUDES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-4 border-black bg-white p-4 text-sm font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                >
                  <span className="text-[#ff006e] font-black">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <BrutalCard hoverColor="none" className="p-8 bg-[#00d9ff]">
            <h2 className="text-2xl font-black mb-3">需要定制方案？</h2>
            <p className="text-sm leading-relaxed mb-6">
              企业版支持自定义部署、专属客户经理和 4 小时 SLA。告诉我们你的规模与合规要求，我们会在 24 小时内回复。
            </p>
            <BrutalLinkButton href={TEMPLATE_CONTACT} variant="primary" className="w-full">
              联系我们
            </BrutalLinkButton>
            <BrutalLinkButton
              href={TEMPLATE_FAQ}
              variant="secondary"
              className="w-full mt-4"
            >
              查看常见问题
            </BrutalLinkButton>
          </BrutalCard>
        </div>
      </BrutalSection>

      <BrutalSection className="py-16 bg-black text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-4">还没有决定？</h2>
          <p className="text-base mb-8 text-zinc-300">
            先用免费版体验全部核心组件，准备好之后再升级，已有的项目会完整保留。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BrutalLinkButton href={TEMPLATE_CONTACT} variant="secondary" size="lg">
              联系销售
            </BrutalLinkButton>
            <BrutalLinkButton href={TEMPLATE_FAQ} variant="primary" size="lg">
              阅读常见问题
            </BrutalLinkButton>
          </div>
        </div>
      </BrutalSection>
    </TemplateChrome>
  );
}
