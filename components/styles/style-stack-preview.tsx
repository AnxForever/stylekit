"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { StackPreviewTokens } from "@/lib/styles/stack-preview";
import { getLayoutStructure, type LayoutStructure } from "@/lib/styles/layout-preview";
import type { MotionPackId } from "@/lib/animations/packs";

interface StyleStackPreviewProps {
  styleName: string;
  styleNameEn: string;
  cover: string;
  tokens: StackPreviewTokens;
  layoutSlug: string;
  packId: MotionPackId;
  locale: "zh" | "en";
}

type Copy = {
  brand: string;
  nav: string[];
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  secondary: string;
  cards: { title: string; body: string }[];
  stats: string[];
};

function getCopy(locale: "zh" | "en"): Copy {
  return locale === "zh"
    ? {
        brand: "NORTHSTAR",
        nav: ["产品", "案例", "关于"],
        eyebrow: "产品设计系统",
        title: "让每一页，从结构开始。",
        body: "先决定内容如何组织，再让风格和动效接管感受。",
        cta: "开始搭建",
        secondary: "查看结构",
        cards: [
          { title: "清晰的信息层级", body: "先让用户知道看什么，再决定它长什么样。" },
          { title: "可复用的页面节奏", body: "同一套结构，可以承载不同的品牌语言。" },
          { title: "与动效一致的反馈", body: "动效只强化选择，不替用户做决定。" },
        ],
        stats: ["12.4k", "98%", "4.9"],
      }
    : {
        brand: "NORTHSTAR",
        nav: ["Product", "Work", "About"],
        eyebrow: "Product design system",
        title: "Every page starts with structure.",
        body: "Choose how content is organized first; let style and motion shape the feel.",
        cta: "Start building",
        secondary: "View structure",
        cards: [
          { title: "Clear information order", body: "Help people see what matters before styling it." },
          { title: "Reusable page rhythm", body: "One structure can carry a different brand language." },
          { title: "Motion with a reason", body: "Motion reinforces a choice; it never makes it for the user." },
        ],
        stats: ["12.4k", "98%", "4.9"],
      };
}

function Line({
  width,
  height = 6,
  opacity = 0.14,
  className,
}: {
  width: number | string;
  height?: number;
  opacity?: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn("block bg-current", className)}
      style={{ width, height, opacity }}
    />
  );
}

function Surface({
  tokens,
  children,
  className,
  style,
  raised = false,
}: {
  tokens: StackPreviewTokens;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  raised?: boolean;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden border-solid",
        tokens.border,
        tokens.radius,
        tokens.surfaceAlt,
        tokens.surfaceInk,
        raised && tokens.shadow,
        className,
      )}
      style={style}
    >
      {children}
    </div>
  );
}

function Media({
  cover,
  tokens,
  className,
  children,
  flush = false,
}: {
  cover: string;
  tokens: StackPreviewTokens;
  className?: string;
  children?: ReactNode;
  flush?: boolean;
}) {
  return (
    <div
      className={cn("relative overflow-hidden bg-cover bg-center", flush ? "rounded-none" : tokens.radius, className)}
      style={{ backgroundImage: `url("${cover}")`, borderRadius: flush ? 0 : undefined }}
    >
      <span aria-hidden="true" className="absolute inset-0 bg-black/10" />
      {children}
    </div>
  );
}

function Button({
  tokens,
  label,
  secondary = false,
  className,
}: {
  tokens: StackPreviewTokens;
  label: string;
  secondary?: boolean;
  className?: string;
}) {
  if (secondary) {
    return (
      <span
        className={cn(
          "inline-flex items-center border-solid px-2.5 py-1 text-[8px] font-medium @min-[26rem]:text-[10px]",
          tokens.border,
          tokens.radius,
          className,
        )}
      >
        {label}
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center border-solid px-2.5 py-1 text-[8px] font-medium @min-[26rem]:text-[10px]",
        tokens.border,
        tokens.button,
        tokens.radius,
        className,
      )}
      style={{ backgroundColor: tokens.primaryHex, color: tokens.secondaryHex }}
    >
      {label}
    </span>
  );
}

function PreviewHeader({
  copy,
  tokens,
}: {
  copy: Copy;
  tokens: StackPreviewTokens;
}) {
  return (
    <header
      className={cn(
        "flex shrink-0 items-center justify-between gap-3 border-b border-solid px-3 py-2.5 @min-[28rem]:px-4",
        tokens.borderColor,
      )}
    >
      <div className="flex min-w-0 items-center gap-2">
        <span
          className={cn("h-4 w-4 shrink-0", tokens.radius)}
          style={{ backgroundColor: tokens.accentHex }}
        />
        <span className={cn("truncate text-[9px] tracking-[0.18em]", tokens.heading)}>{copy.brand}</span>
      </div>
      <nav className="hidden items-center gap-3 text-[9px] opacity-70 @min-[24rem]:flex">
        {copy.nav.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </nav>
      <span
        className={cn(
          "hidden shrink-0 border-solid px-2 py-1 text-[8px] @min-[24rem]:inline-flex",
          tokens.border,
          tokens.radius,
        )}
      >
        {copy.cta}
      </span>
    </header>
  );
}

function PreviewFooter({ copy, tokens }: { copy: Copy; tokens: StackPreviewTokens }) {
  return (
    <div className={cn("flex shrink-0 items-center justify-between border-t border-solid px-3 py-2", tokens.borderColor)}>
      <span className="text-[8px] opacity-55">{copy.brand}</span>
      <div className="flex gap-1.5">
        {[0, 1, 2].map((index) => (
          <span
            key={index}
            className="h-1 w-4"
            style={{ backgroundColor: index === 0 ? tokens.accentHex : "currentColor", opacity: index === 0 ? 1 : 0.18 }}
          />
        ))}
      </div>
    </div>
  );
}

function HeroCopy({
  copy,
  tokens,
  align = "left",
}: {
  copy: Copy;
  tokens: StackPreviewTokens;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("flex flex-col gap-2", align === "center" && "items-center text-center")}>
      <span className="text-[8px] uppercase tracking-[0.2em] opacity-55">{copy.eyebrow}</span>
      <h3
        className={cn(
          "max-w-[22rem] text-[18px] leading-[1.02] @min-[28rem]:text-[25px]",
          tokens.heading,
        )}
      >
        {copy.title}
      </h3>
      <p className={cn("max-w-[24rem] text-[9px] leading-relaxed @min-[28rem]:text-[11px]", tokens.body, tokens.inkMuted)}>
        {copy.body}
      </p>
      <div className="mt-1 flex items-center gap-2">
        <Button tokens={tokens} label={copy.cta} />
        <Button tokens={tokens} label={copy.secondary} secondary />
      </div>
    </div>
  );
}

function StructurePreview({
  structure,
  cover,
  tokens,
  copy,
}: {
  structure: LayoutStructure;
  cover: string;
  tokens: StackPreviewTokens;
  copy: Copy;
}) {
  switch (structure) {
    case "split":
      return (
        <div className="grid h-full gap-3 @min-[26rem]:grid-cols-[1.05fr_0.95fr]">
          <div className="flex min-w-0 flex-col justify-center p-1 @min-[26rem]:p-2" data-reveal>
            <HeroCopy copy={copy} tokens={tokens} />
          </div>
          <Media cover={cover} tokens={tokens} className="min-h-[120px]" />
        </div>
      );

    case "bento":
      return (
        <div className="grid h-full grid-cols-2 grid-rows-3 gap-2">
          <Media cover={cover} tokens={tokens} className="col-span-2 row-span-2" />
          <Surface tokens={tokens} className="p-2.5" style={{ boxShadow: "none" }}>
            <p className={cn("text-[10px]", tokens.heading)}>{copy.cards[0].title}</p>
            <Line width="74%" height={4} opacity={0.22} className="mt-2" />
            <Line width="52%" height={4} opacity={0.12} className="mt-1" />
          </Surface>
          <div
            className={cn("flex flex-col justify-between p-2.5", tokens.radius)}
            style={{ backgroundColor: tokens.accentHex, color: tokens.accentInk }}
          >
            <div className="flex items-baseline gap-1">
              <span className={cn("text-[17px]", tokens.heading)}>{copy.stats[0]}</span>
              <span className="text-[7px] opacity-70">/ mo</span>
            </div>
            <Line width="70%" height={4} opacity={0.35} className="mt-2" />
          </div>
        </div>
      );

    case "masonry":
      return (
        <div className="grid h-full grid-cols-2 gap-2 @min-[26rem]:grid-cols-3">
          <div className="flex min-h-0 flex-col gap-2">
            <Media cover={cover} tokens={tokens} className="min-h-[88px] flex-1" />
            <Surface tokens={tokens} className="h-[34%] p-2">
              <Line width="72%" height={4} opacity={0.22} />
              <Line width="52%" height={4} opacity={0.12} className="mt-1.5" />
            </Surface>
          </div>
          <div className="flex min-h-0 flex-col gap-2">
            <Surface tokens={tokens} className="h-[42%] p-2">
              <span className={cn("text-[11px]", tokens.heading)}>{copy.cards[1].title}</span>
              <Line width="80%" height={4} opacity={0.14} className="mt-2" />
            </Surface>
            <Media cover={cover} tokens={tokens} className="min-h-[72px] flex-1" />
          </div>
          <div className="hidden min-h-0 flex-col gap-2 @min-[26rem]:flex">
            <Surface tokens={tokens} className="flex-1 p-2">
              <Line width="48%" height={4} opacity={0.2} />
              <Line width="78%" height={4} opacity={0.12} className="mt-2" />
              <Line width="66%" height={4} opacity={0.12} className="mt-1.5" />
            </Surface>
            <Surface tokens={tokens} className="h-[38%] p-2">
              <div className="flex items-baseline gap-1">
                <span className={cn("text-[15px]", tokens.heading)}>{copy.stats[1]}</span>
                <span className="text-[7px] opacity-50">fit</span>
              </div>
            </Surface>
          </div>
        </div>
      );

    case "full-page":
      return (
        <div className="relative h-full overflow-hidden">
          <Media cover={cover} tokens={tokens} className="absolute inset-0" flush />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="relative flex h-full flex-col justify-between p-3 @min-[28rem]:p-4">
            <div className="flex items-center justify-between text-[8px] uppercase tracking-[0.2em] text-white opacity-75">
              <span>{copy.eyebrow}</span>
              <span>01 / 04</span>
            </div>
            <div className={cn("max-w-[24rem] border-solid p-3", tokens.border, tokens.radius, tokens.surface, tokens.ink, tokens.shadow)}>
              <h3 className={cn("max-w-[24rem] text-[21px] leading-[1.02] @min-[28rem]:text-[30px]", tokens.heading)}>
                {copy.title}
              </h3>
              <p className="mt-2 max-w-[20rem] text-[9px] leading-relaxed opacity-65 @min-[28rem]:text-[11px]">
                {copy.body}
              </p>
              <div className="mt-3 flex items-center gap-2">
                <Button tokens={tokens} label={copy.cta} />
                <span className="text-[8px] opacity-60">{copy.secondary} →</span>
              </div>
            </div>
          </div>
        </div>
      );

    case "timeline":
      return (
        <div className="relative flex h-full flex-col justify-center gap-2.5 pl-4">
          <span className="absolute bottom-2 left-[5px] top-2 w-px bg-current opacity-20" />
          {copy.cards.map((card, index) => (
            <div key={card.title} className="relative flex gap-3" data-reveal>
              <span
                className="absolute -left-4 top-1 h-2 w-2 rounded-full border-2 border-current"
                style={{ backgroundColor: index === 1 ? tokens.accentHex : tokens.secondaryHex }}
              />
              <Surface tokens={tokens} className={cn("p-2.5", index === 1 ? "flex-1" : "w-[78%]")}>
                <div className="flex items-baseline justify-between gap-2">
                  <span className={cn("text-[10px]", tokens.heading)}>{card.title}</span>
                  <span className="text-[7px] opacity-45">0{index + 1}</span>
                </div>
                <Line width="76%" height={4} opacity={0.14} className="mt-1.5" />
              </Surface>
            </div>
          ))}
        </div>
      );

    case "stack":
      return (
        <div className="relative flex h-full items-center justify-center py-4">
          {[2, 1, 0].map((index) => (
            <Surface
              key={index}
              tokens={tokens}
              className="absolute flex w-[68%] flex-col overflow-hidden p-0 shadow-none"
              style={{
                transform: `translate(${index * 9}px, ${index * -9}px) rotate(${(index - 1) * 2.5}deg)`,
                zIndex: 3 - index,
              }}
            >
              {index === 0 ? (
                <>
                  <Media cover={cover} tokens={tokens} className="h-16" flush />
                  <div className="p-2.5">
                    <span className={cn("text-[11px]", tokens.heading)}>{copy.cards[0].title}</span>
                    <Line width="78%" height={4} opacity={0.14} className="mt-2" />
                  </div>
                </>
              ) : (
                <div className="p-3">
                  <Line width="48%" height={4} opacity={0.2} />
                  <Line width="82%" height={4} opacity={0.1} className="mt-2" />
                  <Line width="66%" height={4} opacity={0.1} className="mt-1.5" />
                </div>
              )}
            </Surface>
          ))}
        </div>
      );

    case "sidebar":
      return (
        <div className="grid h-full grid-cols-[52px_1fr] gap-2 @min-[26rem]:grid-cols-[68px_1fr] @min-[26rem]:gap-3">
          <div className={cn("flex flex-col gap-2 border-r border-solid p-2", tokens.borderColor)}>
            <span className="h-3 w-3" style={{ backgroundColor: tokens.accentHex }} />
            {[0, 1, 2, 3, 4].map((index) => (
              <Line key={index} width={index === 0 ? "80%" : "62%"} height={5} opacity={index === 0 ? 0.6 : 0.16} />
            ))}
            <div className="mt-auto flex items-center gap-1.5">
              <span className="h-4 w-4 rounded-full bg-current opacity-15" />
              <Line width={24} height={4} opacity={0.18} />
            </div>
          </div>
          <div className="flex min-w-0 flex-col gap-2 py-1">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-[8px] uppercase tracking-[0.18em] opacity-50">{copy.eyebrow}</p>
                <h3 className={cn("mt-1 text-[16px] leading-tight @min-[28rem]:text-[21px]", tokens.heading)}>
                  {copy.title}
                </h3>
              </div>
              <Button tokens={tokens} label={copy.cta} className="max-[25rem]:hidden" />
            </div>
            <div className="grid min-h-0 flex-1 grid-cols-2 gap-2">
              <Media cover={cover} tokens={tokens} className="col-span-2 row-span-2" />
              <Surface tokens={tokens} className="p-2" raised>
                <span className={cn("text-[9px]", tokens.heading)}>{copy.stats[0]}</span>
                <Line width="70%" height={3} opacity={0.14} className="mt-1.5" />
              </Surface>
              <Surface tokens={tokens} className="p-2">
                <span className={cn("text-[9px]", tokens.heading)}>{copy.stats[2]}</span>
                <Line width="58%" height={3} opacity={0.14} className="mt-1.5" />
              </Surface>
            </div>
          </div>
        </div>
      );

    case "magazine":
      return (
        <div className="grid h-full gap-3 @min-[26rem]:grid-cols-[1.35fr_0.9fr]">
          <div className="flex min-h-0 flex-col gap-2">
            <Media cover={cover} tokens={tokens} className="min-h-[100px] flex-1" />
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-[8px] uppercase tracking-[0.18em] opacity-50">Feature / 01</p>
                <h3 className={cn("mt-1 text-[17px] leading-tight @min-[28rem]:text-[22px]", tokens.heading)}>
                  {copy.title}
                </h3>
              </div>
              <Line width={34} height={34} opacity={0.12} className="shrink-0" />
            </div>
          </div>
          <div className="flex min-h-0 flex-col gap-2 border-l border-solid pl-3" style={{ borderColor: tokens.accentHex }}>
            <p className="text-[8px] uppercase tracking-[0.18em] opacity-50">{copy.eyebrow}</p>
            {copy.cards.slice(0, 3).map((card, index) => (
              <div key={card.title} className={cn("pb-2", index < 2 && "border-b border-current/10")}>
                <p className={cn("text-[10px] leading-tight", tokens.heading)}>{card.title}</p>
                <Line width="84%" height={3} opacity={0.13} className="mt-1.5" />
              </div>
            ))}
          </div>
        </div>
      );

    case "hero":
      return (
        <div className="flex h-full flex-col gap-3">
          <Media cover={cover} tokens={tokens} className="relative flex min-h-[150px] flex-1 items-end p-3 @min-[28rem]:p-5">
            <div className={cn("relative z-10 max-w-[24rem] border-solid p-3", tokens.border, tokens.radius, tokens.surface, tokens.ink, tokens.shadow)}>
              <p className="text-[8px] uppercase tracking-[0.2em] opacity-60">{copy.eyebrow}</p>
              <h3 className={cn("mt-2 text-[21px] leading-[1.02] @min-[28rem]:text-[32px]", tokens.heading)}>
                {copy.title}
              </h3>
              <p className="mt-2 max-w-[20rem] text-[9px] leading-relaxed opacity-65 @min-[28rem]:text-[11px]">
                {copy.body}
              </p>
              <div className="mt-3 flex gap-2">
                <Button tokens={tokens} label={copy.cta} />
                <span className="inline-flex items-center text-[8px] opacity-60">{copy.secondary} →</span>
              </div>
            </div>
          </Media>
          <div className="grid grid-cols-3 gap-2">
            {copy.cards.map((card) => (
              <Surface key={card.title} tokens={tokens} className="p-2">
                <p className={cn("text-[9px] leading-tight", tokens.heading)}>{card.title}</p>
                <Line width="68%" height={3} opacity={0.14} className="mt-1.5" />
              </Surface>
            ))}
          </div>
        </div>
      );

    case "f-pattern":
      return (
        <div className="grid h-full grid-cols-1 gap-2 @min-[26rem]:grid-cols-[1fr_34%]">
          <div className="flex min-w-0 flex-col gap-2.5">
            <h3 className={cn("max-w-[20rem] text-[18px] leading-tight @min-[28rem]:text-[24px]", tokens.heading)}>
              {copy.title}
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {copy.cards.slice(0, 2).map((card) => (
                <div key={card.title}>
                  <p className={cn("text-[9px] leading-tight", tokens.heading)}>{card.title}</p>
                  <Line width="90%" height={4} opacity={0.14} className="mt-1.5" />
                  <Line width="72%" height={4} opacity={0.12} className="mt-1" />
                  <Line width="82%" height={4} opacity={0.12} className="mt-1" />
                </div>
              ))}
            </div>
            <Surface tokens={tokens} className="mt-auto flex items-center justify-between gap-2 p-2">
              <div>
                <p className={cn("text-[9px]", tokens.heading)}>{copy.cards[2].title}</p>
                <Line width="120" height={3} opacity={0.14} className="mt-1.5" />
              </div>
              <Button tokens={tokens} label={copy.cta} />
            </Surface>
          </div>
          <div className="hidden flex-col gap-2 @min-[26rem]:flex">
            <Media cover={cover} tokens={tokens} className="min-h-[110px] flex-1" />
            <Surface tokens={tokens} className="p-2.5">
              <Line width="55%" height={4} opacity={0.18} />
              <Line width="80%" height={4} opacity={0.12} className="mt-2" />
              <Line width="68%" height={4} opacity={0.12} className="mt-1.5" />
            </Surface>
          </div>
        </div>
      );

    case "z-pattern":
      return (
        <div className="flex h-full flex-col justify-center gap-2.5">
          <div className="grid grid-cols-[1.05fr_0.95fr] items-center gap-3">
            <div>
              <p className="text-[8px] uppercase tracking-[0.18em] opacity-50">{copy.eyebrow}</p>
              <h3 className={cn("mt-1 text-[17px] leading-tight @min-[28rem]:text-[22px]", tokens.heading)}>
                {copy.title}
              </h3>
            </div>
            <Media cover={cover} tokens={tokens} className="min-h-[72px]" />
          </div>
          <div className="grid grid-cols-[0.95fr_1.05fr] items-center gap-3">
            <Surface tokens={tokens} className="p-2.5">
              <p className={cn("text-[9px]", tokens.heading)}>{copy.cards[0].title}</p>
              <Line width="82%" height={3} opacity={0.14} className="mt-1.5" />
            </Surface>
            <div>
              <p className={cn("text-[13px] leading-tight @min-[28rem]:text-[16px]", tokens.heading)}>{copy.cards[1].title}</p>
              <p className="mt-1 text-[8px] leading-relaxed opacity-55 @min-[28rem]:text-[9px]">{copy.cards[1].body}</p>
            </div>
          </div>
        </div>
      );

    case "holy-grail":
      return (
        <div className="grid h-full grid-cols-1 gap-2 @min-[26rem]:grid-cols-[38px_1fr_42px]">
          <div className="hidden flex-col gap-2 border-r border-solid pr-2 @min-[26rem]:flex" style={{ borderColor: tokens.accentHex }}>
            <Line width="80%" height={4} opacity={0.5} />
            <Line width="60%" height={4} opacity={0.14} />
            <Line width="70%" height={4} opacity={0.14} />
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <h3 className={cn("text-[16px] leading-tight @min-[28rem]:text-[21px]", tokens.heading)}>{copy.title}</h3>
            <div className="grid grid-cols-2 gap-2">
              <Media cover={cover} tokens={tokens} className="min-h-[88px]" />
              <Surface tokens={tokens} className="p-2">
                <Line width="74%" height={4} opacity={0.2} />
                <Line width="90%" height={3} opacity={0.12} className="mt-2" />
                <Line width="68%" height={3} opacity={0.12} className="mt-1.5" />
                <Line width="82%" height={3} opacity={0.12} className="mt-1.5" />
              </Surface>
            </div>
            <Surface tokens={tokens} className="mt-auto flex items-center justify-between p-2">
              <span className={cn("text-[9px]", tokens.heading)}>{copy.cards[2].title}</span>
              <Button tokens={tokens} label={copy.cta} />
            </Surface>
          </div>
          <div className="hidden flex-col gap-1.5 @min-[26rem]:flex">
            {copy.stats.map((stat) => (
              <div key={stat} className="border-b border-current/10 pb-1.5">
                <p className={cn("text-[10px]", tokens.heading)}>{stat}</p>
                <Line width="60%" height={3} opacity={0.13} className="mt-1" />
              </div>
            ))}
          </div>
        </div>
      );

    case "dashboard":
      return (
        <div className="grid h-full grid-cols-[44px_1fr] gap-2 @min-[26rem]:grid-cols-[58px_1fr] @min-[26rem]:gap-3">
          <div className={cn("flex flex-col gap-2 border-r border-solid p-2", tokens.borderColor)}>
            <span className="h-3 w-3" style={{ backgroundColor: tokens.accentHex }} />
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <Line key={index} width={index === 1 ? "86%" : "62%"} height={4} opacity={index === 1 ? 0.58 : 0.13} />
            ))}
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[7px] uppercase tracking-[0.18em] opacity-45">Overview</p>
                <p className={cn("text-[13px]", tokens.heading)}>{copy.eyebrow}</p>
              </div>
              <span className="h-5 w-5 rounded-full bg-current opacity-15" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {copy.stats.map((stat) => (
                <Surface key={stat} tokens={tokens} className="p-2">
                  <p className={cn("text-[13px] leading-none @min-[28rem]:text-[16px]", tokens.heading)}>{stat}</p>
                  <Line width="72%" height={3} opacity={0.14} className="mt-2" />
                </Surface>
              ))}
            </div>
            <div className="grid min-h-0 flex-1 grid-cols-[1.4fr_0.9fr] gap-2">
              <Surface tokens={tokens} className="flex min-h-0 flex-col justify-end p-2.5">
                <div className="flex items-end gap-1.5">
                  {[32, 48, 38, 66, 54, 78, 62].map((height, index) => (
                    <span
                      key={index}
                      className="flex-1"
                      style={{
                        height: `${height}%`,
                        backgroundColor: index === 5 ? tokens.accentHex : "currentColor",
                        opacity: index === 5 ? 1 : 0.14,
                      }}
                    />
                  ))}
                </div>
                <Line width="55%" height={3} opacity={0.14} className="mt-2" />
              </Surface>
              <div className="flex min-h-0 flex-col gap-2">
                <Media cover={cover} tokens={tokens} className="min-h-[52px] flex-1" />
                <Surface tokens={tokens} className="p-2">
                  <Line width="62%" height={3} opacity={0.18} />
                  <Line width="88%" height={3} opacity={0.12} className="mt-1.5" />
                </Surface>
              </div>
            </div>
          </div>
        </div>
      );

    case "asymmetric":
      return (
        <div className="grid h-full grid-cols-2 grid-rows-4 gap-2">
          <div className="col-span-1 row-span-3 flex min-h-0 flex-col gap-2">
            <Media cover={cover} tokens={tokens} className="flex-1" />
            <Surface tokens={tokens} className="p-2.5">
              <p className={cn("text-[11px] leading-tight", tokens.heading)}>{copy.cards[0].title}</p>
              <Line width="78%" height={3} opacity={0.14} className="mt-1.5" />
            </Surface>
          </div>
          <div className="col-span-1 row-span-2 flex min-h-0 flex-col gap-2">
            <Surface tokens={tokens} className="flex-1 p-2.5">
              <p className={cn("text-[15px] leading-none", tokens.heading)}>{copy.stats[0]}</p>
              <p className="mt-1 text-[8px] opacity-50">monthly</p>
            </Surface>
            <Surface tokens={tokens} className="flex-1 p-2.5">
              <Line width="54%" height={4} opacity={0.2} />
              <Line width="82%" height={3} opacity={0.13} className="mt-2" />
              <Line width="64%" height={3} opacity={0.13} className="mt-1.5" />
            </Surface>
          </div>
          <div className="col-span-2 row-span-1 flex items-center gap-2">
            <Surface tokens={tokens} className="h-full flex-1 p-2">
              <Line width="38%" height={4} opacity={0.2} />
              <Line width="72%" height={3} opacity={0.12} className="mt-1.5" />
            </Surface>
            <div className="hidden h-full flex-1 items-center @min-[26rem]:flex">
              <p className="text-[9px] leading-relaxed opacity-60">{copy.cards[1].body}</p>
            </div>
          </div>
        </div>
      );

    case "parallax":
      return (
        <div className="relative h-full overflow-hidden">
          <div className={cn("absolute inset-x-3 top-1 h-[58%] overflow-hidden", tokens.radius)}>
            <Media cover={cover} tokens={tokens} className="h-full w-full" />
          </div>
          <div className="absolute inset-x-8 top-[38%] flex flex-col gap-2">
            <div className={cn("border-solid p-3", tokens.border, tokens.radius, tokens.surfaceAlt)} data-reveal>
              <p className="text-[8px] uppercase tracking-[0.18em] opacity-50">{copy.eyebrow}</p>
              <h3 className={cn("mt-1 text-[16px] leading-tight @min-[28rem]:text-[21px]", tokens.heading)}>{copy.title}</h3>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {copy.cards.map((card, index) => (
                <Surface key={card.title} tokens={tokens} className="p-2" style={{ opacity: 1 - index * 0.1 }}>
                  <Line width="70%" height={4} opacity={0.28} />
                  <Line width="90%" height={3} opacity={0.12} className="mt-1.5" />
                </Surface>
              ))}
            </div>
          </div>
        </div>
      );

    case "horizontal":
      return (
        <div className="flex h-full flex-col justify-center gap-3">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-[8px] uppercase tracking-[0.18em] opacity-50">{copy.eyebrow}</p>
              <h3 className={cn("mt-1 text-[17px] leading-tight @min-[28rem]:text-[22px]", tokens.heading)}>{copy.title}</h3>
            </div>
            <span className="text-[8px] opacity-50">Drag →</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((index) => (
              <Surface
                key={index}
                tokens={tokens}
                className="overflow-hidden p-0"
                style={{ transform: index === 1 ? "translateY(-6px)" : undefined }}
              >
                <Media cover={cover} tokens={tokens} className={cn("rounded-none", index === 1 ? "h-16" : "h-11")} />
                <div className="p-2">
                  <p className={cn("text-[9px] leading-tight", tokens.heading)}>{copy.cards[index].title}</p>
                  <Line width="68%" height={3} opacity={0.14} className="mt-1.5" />
                </div>
              </Surface>
            ))}
          </div>
          <div className="relative h-px w-full bg-current opacity-15">
            <span className="absolute left-0 top-0 h-px w-1/3" style={{ backgroundColor: tokens.accentHex }} />
          </div>
        </div>
      );

    default:
      return null;
  }
}

export function StyleStackPreview({
  styleName,
  styleNameEn,
  cover,
  tokens,
  layoutSlug,
  packId,
  locale,
}: StyleStackPreviewProps) {
  const copy = getCopy(locale);
  const structure = getLayoutStructure(layoutSlug);

  return (
    <div
      className={cn(
        "stack-preview @container flex h-full min-h-0 w-full flex-col overflow-hidden",
        tokens.surface,
        tokens.ink,
        tokens.body,
      )}
      data-motion={packId}
      data-layout={structure}
      data-style={styleNameEn || styleName}
    >
      <PreviewHeader copy={copy} tokens={tokens} />
      <main className="min-h-0 flex-1 overflow-hidden p-3 @min-[28rem]:p-4">
        <div className="h-full" data-reveal>
          <StructurePreview structure={structure} cover={cover} tokens={tokens} copy={copy} />
        </div>
      </main>
      <PreviewFooter copy={copy} tokens={tokens} />
    </div>
  );
}
