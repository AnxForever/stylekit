import { BrutalCard, BrutalSection, BrutalTag } from "@/components/ui/brutal";
import { BrutalLinkButton } from "../_components/brutal-link-button";
import { FaqAccordion } from "../_components/faq-accordion";
import { TemplateChrome } from "../_components/template-chrome";
import { FAQ_ITEMS, TEMPLATE_CONTACT, TEMPLATE_PRICING } from "../_data";

export default function BrutalFaqPage() {
  return (
    <TemplateChrome active="faq">
      <BrutalSection className="pt-32 pb-16 bg-[#ccff00]">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <BrutalTag className="mb-6">FAQ 常见问题</BrutalTag>
          <h1 className="text-5xl md:text-7xl font-black leading-[1.1] mb-6">
            你可能想
            <br />
            <span className="text-[#ff006e]">知道的</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            关于功能、计费和支持的答案都在这里。找不到想要的内容，直接给我们留言。
          </p>
        </div>
      </BrutalSection>

      <BrutalSection className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <FaqAccordion items={FAQ_ITEMS} />
        </div>
      </BrutalSection>

      <BrutalSection className="py-20 bg-[#f0f0f0]">
        <div className="max-w-4xl mx-auto px-4">
          <BrutalCard hoverColor="none" className="p-8 md:p-12 text-center bg-white">
            <h2 className="text-3xl md:text-4xl font-black mb-4">还是没有找到答案？</h2>
            <p className="text-base text-zinc-600 mb-8">
              把问题写给我们，工作日 24 小时内会收到回复。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <BrutalLinkButton href={TEMPLATE_CONTACT} variant="primary" size="lg">
                联系我们
              </BrutalLinkButton>
              <BrutalLinkButton href={TEMPLATE_PRICING} variant="secondary" size="lg">
                查看定价
              </BrutalLinkButton>
            </div>
          </BrutalCard>
        </div>
      </BrutalSection>
    </TemplateChrome>
  );
}
