import { BrutalCard, BrutalSection, BrutalTag } from "@/components/ui/brutal";
import { BrutalLinkButton } from "../_components/brutal-link-button";
import { ContactForm } from "../_components/contact-form";
import { TemplateChrome } from "../_components/template-chrome";
import {
  CONTACT_DETAILS,
  TEMPLATE_FAQ,
  TEMPLATE_PRICING,
} from "../_data";

export default function BrutalContactPage() {
  return (
    <TemplateChrome active="contact">
      <BrutalSection className="pt-32 pb-16 bg-[#ccff00]">
        <div className="max-w-6xl mx-auto px-4">
          <BrutalTag className="mb-6">CONTACT 联系我们</BrutalTag>
          <h1 className="text-5xl md:text-7xl font-black leading-[1.1] mb-6">
            说点什么
            <br />
            <span className="text-[#ff006e]">吧</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl">
            产品问题、技术支持或者合作想法，都可以写在这里。我们会认真读完每一条留言。
          </p>
        </div>
      </BrutalSection>

      <BrutalSection className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-start">
          <div>
            <BrutalTag className="mb-6">MESSAGE 留言板</BrutalTag>
            <h2 className="text-3xl md:text-4xl font-black mb-8">填写下面的表单</h2>
            <ContactForm />
          </div>

          <aside className="flex flex-col gap-6">
            <BrutalCard hoverColor="none" className="p-6 bg-[#f0f0f0]">
              <h2 className="text-2xl font-black mb-4">直接联系</h2>
              <ul className="space-y-4">
                {CONTACT_DETAILS.map((detail) => (
                  <li key={detail.label}>
                    <div className="text-xs font-black tracking-wider text-zinc-500">
                      {detail.label}
                    </div>
                    <div className="font-black text-lg break-all">{detail.value}</div>
                  </li>
                ))}
              </ul>
            </BrutalCard>

            <BrutalCard hoverColor="none" className="p-6 bg-[#ccff00]">
              <h2 className="text-2xl font-black mb-2">想先看看价格？</h2>
              <p className="text-sm leading-relaxed mb-5">
                三个方案覆盖个人到企业，所有方案都可以随时升级或取消。
              </p>
              <BrutalLinkButton href={TEMPLATE_PRICING} variant="primary" className="w-full">
                查看定价
              </BrutalLinkButton>
            </BrutalCard>

            <BrutalCard hoverColor="none" className="p-6 bg-[#00d9ff]">
              <h2 className="text-2xl font-black mb-2">先看常见问题</h2>
              <p className="text-sm leading-relaxed mb-5">
                关于计费、协作和支持的答案，大部分都能在这里找到。
              </p>
              <BrutalLinkButton href={TEMPLATE_FAQ} variant="secondary" className="w-full">
                阅读 FAQ
              </BrutalLinkButton>
            </BrutalCard>
          </aside>
        </div>
      </BrutalSection>
    </TemplateChrome>
  );
}
