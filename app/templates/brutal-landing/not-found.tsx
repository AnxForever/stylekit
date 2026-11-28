import Link from "next/link";

import { BrutalSection, BrutalTag } from "@/components/ui/brutal";
import { BrutalLinkButton } from "./_components/brutal-link-button";
import { TemplateChrome } from "./_components/template-chrome";
import { TEMPLATE_CONTACT, TEMPLATE_FAQ, TEMPLATE_HOME, TEMPLATE_PRICING } from "./_data";

export default function BrutalNotFound() {
  return (
    <TemplateChrome active="not-found">
      <BrutalSection className="pt-32 pb-24 bg-[#ccff00]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <BrutalTag className="mb-6">404 / PAGE NOT FOUND</BrutalTag>
          <div className="text-7xl md:text-9xl font-black leading-none mb-6">
            404<span className="text-[#ff006e]">.</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-6">这个页面被撕掉了</h1>
          <p className="text-lg mb-10">
            你访问的地址不存在，或者已经被移动到别处。回到首页重新开始吧。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BrutalLinkButton href={TEMPLATE_HOME} variant="primary" size="lg">
              回到首页
            </BrutalLinkButton>
            <BrutalLinkButton href={TEMPLATE_CONTACT} variant="secondary" size="lg">
              联系我们
            </BrutalLinkButton>
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-bold">
            <Link href={TEMPLATE_PRICING} className="underline decoration-4 underline-offset-4">
              定价
            </Link>
            <Link href={TEMPLATE_FAQ} className="underline decoration-4 underline-offset-4">
              常见问题
            </Link>
            <Link
              href={`${TEMPLATE_HOME}#features`}
              className="underline decoration-4 underline-offset-4"
            >
              功能
            </Link>
          </div>
        </div>
      </BrutalSection>
    </TemplateChrome>
  );
}
