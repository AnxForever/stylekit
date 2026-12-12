// The visible FAQ and structured data use the same localized answers.

import type { DesignStyle } from "@/lib/styles/types";
import type { Locale } from "@/lib/i18n/translations";
import { localizedString, localizedList } from "@/lib/styles/locale-content";

export interface StyleFaqItem {
  question: string;
  answer: string;
}

const HEX_RE = /^#[0-9a-f]{3,8}$/i;

function paletteSummary(style: DesignStyle, locale: Locale): string | null {
  const { primary, secondary, accent } = style.colors;
  const accents = accent.filter((c) => HEX_RE.test(c)).slice(0, 4);
  if (!HEX_RE.test(primary) || !HEX_RE.test(secondary)) return null;
  return locale === "zh"
    ? `${style.name} 的主色是 ${primary}，辅色是 ${secondary}${accents.length > 0 ? `，强调色包括 ${accents.join("、")}` : ""}。每个色值都可以在本页色板中复制。`
    : `${style.nameEn} uses ${primary} as its primary color and ${secondary} as its secondary color${accents.length > 0 ? `, with accent colors ${accents.join(", ")}` : ""}. Every hex value can be copied from the palette on this page.`;
}

function firstSentence(text: string): string {
  const match = /^.*?(?:[。！？]|[.!?](?=\s|$)|\n)/.exec(text.trim());
  return match ? match[0].trim() : text.trim();
}

function listAnswer(items: string[], locale: Locale): string {
  const stop = locale === "zh" ? "。" : ".";
  return items.slice(0, 3).map((item) => item.replace(/[.;。；]\s*$/, "") + stop)
    .join(locale === "zh" ? "" : " ");
}

export function buildStyleFaq(style: DesignStyle, locale: Locale): StyleFaqItem[] {
  const name = locale === "zh" ? style.name : style.nameEn || style.name;
  const description = localizedString(locale, style.description, style.descriptionEn);
  const philosophy = localizedString(locale, style.philosophy, style.philosophyEn);
  const doList = localizedList(locale, style.doList, style.doListEn);
  const dontList = localizedList(locale, style.dontList, style.dontListEn);
  const keywords = localizedList(locale, style.keywords, style.keywordsEn);

  const faqs: StyleFaqItem[] = [];

  faqs.push({
    question: locale === "zh" ? `什么是${name}风格？` : `What is the ${name} design style?`,
    answer:
      locale === "zh"
        ? `${description}${philosophy ? ` 它的设计理念：${firstSentence(philosophy)}` : ""}`
        : `${description}${philosophy ? ` Its core principle: ${firstSentence(philosophy)}` : ""}`,
  });

  const isZh = locale === "zh";
  if (style.slug === "glassmorphism") {
    faqs.push({
      question: isZh ? "怎样用 CSS 做毛玻璃卡片，又不模糊文字？" : "How do I make a glassmorphism card in CSS without blurring the text?",
      answer: isZh
        ? "给卡片设置 background: rgb(255 255 255 / 8%) 和 backdrop-filter: blur(40px)。半透明底色让背景透出来，模糊只作用于卡片背后。不要用 filter: blur()，它会把文字也模糊掉。背景过亮时，先加深面板底色，再检查对比度。"
        : "Set background: rgb(255 255 255 / 8%) and backdrop-filter: blur(40px) on the card. The translucent fill lets the blurred scene show through. Avoid filter: blur() on the card itself: it also blurs the text. If a bright image washes out white labels, darken the panel and recheck contrast.",
    });
  } else if (style.slug === "swiss-style") {
    faqs.push({
      question: isZh ? "瑞士国际主义风格的网格怎么适配手机？" : "How does a Swiss grid layout adapt to a phone?",
      answer: isZh
        ? "以活动日程为例：桌面端用 12 列网格，日期占 3 列，演讲标题占 6 列，地点占 3 列。手机上改成单列，按日期、标题、地点排列。让所有条目共用一条左对齐线，用字号和间距保留层级。"
        : "For an event schedule, divide a 12-column grid into three columns for the date, six for the talk and three for the venue. On a phone, stack those fields in reading order. Keep a shared left edge and separate the title from the details with type size and spacing.",
    });
  }

  const palette = paletteSummary(style, locale);
  if (palette) {
    faqs.push({
      question:
        locale === "zh"
          ? `${name}风格常用什么配色？`
          : `What colors does ${name} use?`,
      answer: palette,
    });
  }

  if (doList.length > 0) {
    faqs.push({
      question:
        locale === "zh"
          ? `怎样把${name}风格做对？`
          : `How do I apply ${name} correctly?`,
      answer:
        (locale === "zh" ? "关键做法：" : "Key practices: ") +
        listAnswer(doList, locale),
    });
  }

  if (dontList.length > 0) {
    faqs.push({
      question:
        locale === "zh"
          ? `${name}风格最常见的错误是什么？`
          : `What are common mistakes with ${name}?`,
      answer:
        (locale === "zh" ? "应避免：" : "Avoid: ") +         listAnswer(dontList, locale),
    });
  }

  const example = style.slug === "glassmorphism"
    ? (isZh
        ? "把现有登录表单改成毛玻璃卡片。保留字段、标签和校验逻辑，仅对卡片背后的图片做模糊。为不支持背景模糊的浏览器提供不透明底色，并检查明暗两种背景上的焦点和错误提示。"
        : "Restyle my sign-in form as a glassmorphism card. Preserve its fields, labels and validation. Blur only the image behind the card. Provide an opaque fallback and test focus and error states over light and dark images.")
    : undefined;
  faqs.push({
    question: isZh ? `如何让 AI 生成${name}风格的界面？` : `How do I prompt AI to generate ${name} UI?`,
    answer: example ?? (isZh
      ? `复制本页提示词，写明页面任务、保留的功能和需要验证的状态。可选关键词：${keywords.slice(0, 4).join("、")}。`
      : `Copy the prompt on this page. Specify the task, the behavior to preserve and the states to test. Suggested keywords: ${keywords.slice(0, 4).join(", ")}.`),
  });

  return faqs;
}

export function generateFaqJsonLd(faqs: StyleFaqItem[], url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
