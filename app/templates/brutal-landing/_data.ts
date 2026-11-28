export const TEMPLATE_HOME = "/templates/brutal-landing";
export const TEMPLATE_PRICING = `${TEMPLATE_HOME}/pricing`;
export const TEMPLATE_FAQ = `${TEMPLATE_HOME}/faq`;
export const TEMPLATE_CONTACT = `${TEMPLATE_HOME}/contact`;

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const SITE = {
  name: "BRUTAL",
  tagline: "让设计不再无聊",
  copyright: "Copyright 2025 BRUTAL. All rights reserved.",
} as const;

export type NavKey = "home" | "pricing" | "about";

export interface NavItem {
  key: NavKey;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { key: "home", label: "功能", href: `${TEMPLATE_HOME}#features` },
  { key: "pricing", label: "定价", href: TEMPLATE_PRICING },
  { key: "about", label: "关于", href: `${TEMPLATE_HOME}#about` },
];

export interface Stat {
  value: string;
  label: string;
}

export const STATS: Stat[] = [
  { value: "10K+", label: "活跃用户" },
  { value: "99.9%", label: "可用性" },
  { value: "50+", label: "组件" },
  { value: "24/7", label: "支持" },
];

export type FeatureIcon = "zap" | "palette" | "shield";

export interface Feature {
  icon: FeatureIcon;
  title: string;
  desc: string;
  color: string;
  textColor: string;
}

export const FEATURES: Feature[] = [
  {
    icon: "zap",
    title: "超级快速",
    desc: "毫秒级响应，让用户体验流畅无比。经过优化的底层引擎确保每一次交互都如丝般顺滑。",
    color: "bg-[#ff006e]",
    textColor: "text-white",
  },
  {
    icon: "palette",
    title: "高度可定制",
    desc: "完全自定义的设计系统，满足各种需求。从颜色到字体，每一个细节都可以精确控制。",
    color: "bg-[#ccff00]",
    textColor: "text-black",
  },
  {
    icon: "shield",
    title: "安全可靠",
    desc: "企业级安全标准，数据加密存储。通过 ISO 27001 认证，让你的数据始终安全。",
    color: "bg-[#00d9ff]",
    textColor: "text-black",
  },
];

export interface PricingPlan {
  name: string;
  price: string;
  summary: string;
  features: string[];
  popular: boolean;
  ctaLabel: string;
  ctaHref: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "免费版",
    price: "¥0",
    summary: "适合个人体验核心组件与基础功能。",
    features: ["基础功能", "社区支持", "1 个项目"],
    popular: false,
    ctaLabel: "选择方案",
    ctaHref: `${TEMPLATE_HOME}#signup`,
  },
  {
    name: "专业版",
    price: "¥99",
    summary: "适合独立开发者与小团队快速上线产品。",
    features: ["全部功能", "优先支持", "无限项目", "API 访问"],
    popular: true,
    ctaLabel: "选择方案",
    ctaHref: TEMPLATE_CONTACT,
  },
  {
    name: "企业版",
    price: "定制",
    summary: "适合需要专属支持与合规保障的组织。",
    features: ["全部功能", "专属支持", "自定义部署", "SLA 保障"],
    popular: false,
    ctaLabel: "选择方案",
    ctaHref: TEMPLATE_CONTACT,
  },
];

export const PLAN_INCLUDES = [
  "无限带宽与静态资源托管",
  "自动签发的 SSL 证书",
  "全部 Neo-Brutalist 组件",
  "持续的版本更新",
  "响应式与无障碍适配",
  "随时导出项目源码",
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "免费版有哪些功能限制？",
    answer:
      "免费版包含基础功能、社区支持以及 1 个项目额度。你可以体验核心的 Neo-Brutalist 组件库，但无法访问高级主题和 API。升级到专业版即可解锁全部功能。",
  },
  {
    question: "可以随时取消订阅吗？",
    answer:
      "当然可以。我们不锁定任何合同。你可以在账户设置中随时取消，取消后当前计费周期结束前仍可正常使用所有功能，不会立即失效。",
  },
  {
    question: "是否支持团队协作？",
    answer:
      "专业版支持最多 5 名团队成员共享访问权限。企业版则提供无限成员席位、角色权限管理以及团队专属仪表盘，非常适合大型组织使用。",
  },
  {
    question: "技术支持响应时间是多少？",
    answer:
      "免费版用户可通过社区论坛获取支持，响应时间视社区活跃度而定。专业版用户享有优先邮件支持，我们承诺在 24 小时内响应。企业版用户则拥有专属客户经理和 4 小时 SLA 保障。",
  },
  {
    question: "支持哪些付款方式？",
    answer:
      "我们支持微信支付、支付宝以及企业对公转账。按年付费可享受两个月免费，所有发票都可以在账户设置中自助下载。",
  },
  {
    question: "可以升级或降级方案吗？",
    answer:
      "可以。方案变更即时生效，升级时我们会按剩余天数折算差价，降级则在当前计费周期结束后生效，期间你仍然保有所购买方案的权益。",
  },
  {
    question: "我的项目数据存储在哪里？",
    answer:
      "项目文件与配置存储在加密的对象存储中，默认区域为香港，并每日自动备份。企业版可以选择独立数据库与指定区域部署，满足数据合规要求。",
  },
];

export const HOME_FAQ_COUNT = 4;

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "产品",
    links: [
      { label: "功能", href: `${TEMPLATE_HOME}#features` },
      { label: "定价", href: TEMPLATE_PRICING },
      { label: "更新日志", href: TEMPLATE_FAQ },
    ],
  },
  {
    title: "资源",
    links: [
      { label: "文档", href: TEMPLATE_FAQ },
      { label: "教程", href: TEMPLATE_FAQ },
      { label: "API", href: TEMPLATE_PRICING },
    ],
  },
  {
    title: "公司",
    links: [
      { label: "关于", href: `${TEMPLATE_HOME}#about` },
      { label: "博客", href: TEMPLATE_FAQ },
      { label: "联系我们", href: TEMPLATE_CONTACT },
    ],
  },
];

export const FOOTER_UTILITY_LINKS: FooterLink[] = [
  { label: "Twitter", href: TEMPLATE_CONTACT },
  { label: "GitHub", href: TEMPLATE_CONTACT },
  { label: "Discord", href: TEMPLATE_CONTACT },
];

export const CONTACT_TOPICS = ["产品咨询", "技术支持", "商务合作", "其他"] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export const CONTACT_DETAILS = [
  { label: "邮箱", value: "hello@brutal.design" },
  { label: "响应时间", value: "24 小时内回复" },
  { label: "办公时间", value: "周一至周五 9:00 - 18:00" },
] as const;
