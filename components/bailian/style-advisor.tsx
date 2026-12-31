"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n/translations";

type AdvisorIntent = {
  styleSlug: string;
  confidence: number;
  rationale: string[];
};

type StyleSummary = {
  slug: string;
  name: string;
  nameEn: string;
  description: string;
  colors: { primary: string; secondary: string; accent: string[] };
  componentIds: string[];
  recipes: { available: boolean; ids: string[] };
  readinessCoverage: { overall?: number; accessibility?: number; states?: number } | null;
};

type AdvisorStatus = {
  provider: "dashscope" | "deepseek";
  model: string;
  liveAvailable: boolean;
  replayAvailable: boolean;
  supportedStyles: string[];
};

type AdvisorResponse = {
  source: "live" | "replay" | "dashscope" | "deepseek" | "fixture";
  provider: string;
  model: string;
  intent: AdvisorIntent;
  style: StyleSummary | null;
  knowledge?: KnowledgeReferenceContext;
  generatorKnowledge?: KnowledgeReference[];
};

type KnowledgeReference = {
  id: string;
  name: string;
  summary: string;
  sourceUrl: string;
  usagePolicy: string;
};

type KnowledgeReferenceContext = {
  references: KnowledgeReference[];
  retrieved: boolean;
};

const SAMPLE_REQUESTS = {
  zh: [
    "B2B 风控数据后台，强调清晰层级，需要加载、空数据、错误和成功状态。",
    "面向创意团队的项目管理工作区，要有高级感、柔和层次和轻量动效。",
    "一个移动优先的个人作品集，留白充足，内容像一本现代杂志。",
  ],
  en: [
    "Build a clear B2B account-risk dashboard with loading, empty, error, and success states.",
    "Design a project workspace for creative teams with soft layers and subtle motion.",
    "Create a mobile-first portfolio with generous whitespace and a modern magazine layout.",
  ],
};

function providerLabel(provider: AdvisorStatus["provider"], locale: Locale) {
  return provider === "deepseek" ? "DeepSeek" : locale === "zh" ? "百炼 / Qwen" : "Qwen";
}

export function StyleAdvisor({
  locale = "zh",
  initialRequest = SAMPLE_REQUESTS[locale][0],
  onApplyStyle,
  applyLabel,
  applyHelpText,
}: {
  locale?: Locale;
  initialRequest?: string;
  onApplyStyle: (styleSlug: string) => void;
  applyLabel?: string;
  applyHelpText?: string;
}) {
  const zh = locale === "zh";
  const liveAction = zh ? "实时推荐" : "Get recommendation";
  const replayAction = zh ? "离线回放" : "Offline replay";
  const [request, setRequest] = useState(initialRequest);
  const [resultRequest, setResultRequest] = useState<string | null>(null);
  const [resultMode, setResultMode] = useState<"live" | "replay" | null>(null);
  const [resultGeneration, setResultGeneration] = useState<number | null>(null);
  const [intent, setIntent] = useState<AdvisorIntent | null>(null);
  const [style, setStyle] = useState<StyleSummary | null>(null);
  const [status, setStatus] = useState<AdvisorStatus | null>(null);
  const [mode, setMode] = useState<"live" | "replay" | null>(null);
  const [currentGeneration, setCurrentGeneration] = useState(0);
  const [source, setSource] = useState<AdvisorResponse["source"] | null>(null);
  const [knowledge, setKnowledge] = useState<KnowledgeReferenceContext | null>(null);
  const [generatorKnowledge, setGeneratorKnowledge] = useState<KnowledgeReference[]>([]);
  const [working, setWorking] = useState(false);
  const [statusLoading, setStatusLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const requestGenerationRef = useRef(0);
  const requestControllerRef = useRef<AbortController | null>(null);

  useEffect(() => () => {
    requestGenerationRef.current += 1;
    requestControllerRef.current?.abort();
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/ai/style-advisor", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Advisor status unavailable");
        return (await response.json()) as AdvisorStatus;
      })
      .then((payload) => {
        if (active) setStatus(payload);
      })
      .catch(() => {
        if (active) setStatus(null);
      })
      .finally(() => {
        if (active) setStatusLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const liveLabel = useMemo(() => {
    if (statusLoading) return zh ? "检查模型状态…" : "Checking model availability…";
    if (!status) return zh ? "模型状态未知" : "Model status unknown";
    const label = providerLabel(status.provider, locale);
    return status.liveAvailable
      ? `${label} · ${zh ? "可实时推荐" : "Live recommendations available"}`
      : `${label} · ${zh ? "未配置 Key" : "API key missing"}`;
  }, [status, statusLoading, zh, locale]);

  function handleRequestChange(nextRequest: string) {
    requestControllerRef.current?.abort();
    requestControllerRef.current = null;
    const nextGeneration = ++requestGenerationRef.current;
    setCurrentGeneration(nextGeneration);
    setRequest(nextRequest);
    setIntent(null);
    setStyle(null);
    setResultRequest(null);
    setResultMode(null);
    setResultGeneration(null);
    setSource(null);
    setKnowledge(null);
    setGeneratorKnowledge([]);
    setMode(null);
    setWorking(false);
    setError(null);
  }

  async function recommend(nextMode: "live" | "replay") {
    const requestSnapshot = request.trim();
    if (!requestSnapshot) return;
    const requestGeneration = ++requestGenerationRef.current;
    requestControllerRef.current?.abort();
    const controller = new AbortController();
    requestControllerRef.current = controller;
    setCurrentGeneration(requestGeneration);
    setWorking(true);
    setMode(nextMode);
    setIntent(null);
    setStyle(null);
    setResultRequest(null);
    setResultMode(null);
    setResultGeneration(null);
    setSource(null);
    setKnowledge(null);
    setGeneratorKnowledge([]);
    setError(null);
    try {
      const response = await fetch("/api/ai/style-advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept-Language": locale },
        body: JSON.stringify({ request: requestSnapshot, mode: nextMode }),
        signal: controller.signal,
      });
      const payload = (await response.json()) as Partial<AdvisorResponse>;
      if (requestGeneration !== requestGenerationRef.current) return;
      if (!response.ok || !payload.intent) {
        setError(response.status === 429
          ? (zh ? "请求过于频繁，请稍后重试。" : "Too many requests. Please try again later.")
          : (zh ? "风格分析失败，请稍后重试。" : "Style analysis failed. Please try again later."));
        return;
      }
      setIntent(payload.intent);
      setStyle(payload.style ?? null);
      setResultRequest(requestSnapshot);
      setResultMode(nextMode);
      setResultGeneration(requestGeneration);
      setSource(payload.source ?? (nextMode === "replay" ? "replay" : "live"));
      setKnowledge(payload.knowledge ?? { references: [], retrieved: false });
      setGeneratorKnowledge(payload.generatorKnowledge ?? []);
    } catch {
      if (requestGeneration !== requestGenerationRef.current) return;
      setError(zh ? "无法连接风格顾问，请稍后重试。" : "Could not reach the advisor. Please try again later.");
    } finally {
      if (requestControllerRef.current === controller) requestControllerRef.current = null;
      if (requestGeneration === requestGenerationRef.current) setWorking(false);
    }
  }

  const confidence = intent ? Math.round(intent.confidence * 100) : 0;
  const readiness = style?.readinessCoverage?.overall;
  const resultLabel = source === "replay" || source === "fixture"
    ? (zh ? "离线推荐结果" : "Offline replay result")
    : (zh ? "实时推荐结果" : "Live recommendation");

  return (
    <section
      className="relative overflow-hidden border border-border bg-background p-5 shadow-[0_14px_40px_-32px_rgba(0,0,0,.55)]"
      aria-labelledby="style-advisor-title"
    >
      <div className="pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full border border-border/70" aria-hidden="true" />
      <div className="relative">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">StyleKit / {zh ? "意图识别" : "Intent Router"}</p>
            <h2 id="style-advisor-title" className="mt-2 text-lg font-medium tracking-tight">{zh ? "AI 风格顾问" : "AI Style Advisor"}</h2>
            <p className="mt-2 max-w-[34rem] text-sm leading-6 text-muted">
              {zh ? "先理解需求，再从已验证的 StyleKit 风格中做一个可解释的选择。" : "Get a verified StyleKit style and a short explanation of how it fits your brief."}
            </p>
          </div>
          <span className="shrink-0 border border-border px-2 py-1 font-mono text-[10px] tracking-[0.14em] text-muted">V1</span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-y border-border py-2 text-[11px] text-muted" role="status" aria-live="polite">
          <span className="flex items-center gap-2">
            <span className={`h-1.5 w-1.5 rounded-full ${status?.liveAvailable ? "bg-emerald-600" : "bg-amber-500"}`} aria-hidden="true" />
            {liveLabel}
          </span>
          <span>{status?.supportedStyles.length ?? 4} {zh ? "个已验证风格" : "verified styles"}</span>
        </div>

        <div className="mt-4">
          <label htmlFor="style-advisor-request" className="flex items-center justify-between gap-3 text-sm font-medium">
            <span>{zh ? "项目需求" : "Project brief"}</span>
            <span className="font-mono text-[10px] font-normal text-muted">{request.length}/2000</span>
          </label>
          <textarea
            id="style-advisor-request"
            value={request}
            onChange={(event) => handleRequestChange(event.target.value)}
            rows={5}
            maxLength={2_000}
            className="workspace-input mt-2 min-h-28 resize-y leading-6 focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
            aria-describedby="style-advisor-help"
          />
          <p id="style-advisor-help" className="mt-2 text-xs leading-5 text-muted">
            {zh
              ? "描述用户、目标、页面类型、状态和你不想要的视觉效果。模型只返回风格意图，不直接写最终代码。"
              : "Describe the audience, goals, page types, states and visual effects to avoid. The model suggests a design direction."}
          </p>
        </div>

        <div className="mt-3 flex flex-wrap gap-2" aria-label={zh ? "需求示例" : "Example briefs"}>
          {SAMPLE_REQUESTS[locale].map((sample) => (
            <button
              key={sample}
              aria-label={sample}
              type="button"
              onClick={() => handleRequestChange(sample)}
              className="border border-border px-2.5 py-1.5 text-left text-[11px] leading-4 text-muted transition-colors hover:border-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
            >
              {zh ? sample.slice(0, 18) : sample.split(" ").slice(0, 6).join(" ")}…
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => void recommend("live")}
            disabled={working || !request.trim() || statusLoading || !status?.liveAvailable}
            aria-busy={working && mode === "live"}
            className="min-h-11 bg-foreground px-3 text-sm font-medium text-background transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {working && mode === "live" ? (zh ? "分析中…" : "Analyzing…") : liveAction}
          </button>
          <button
            type="button"
            onClick={() => void recommend("replay")}
            disabled={working || !request.trim()}
            aria-busy={working && mode === "replay"}
            className="min-h-11 border border-border px-3 text-sm font-medium transition-colors hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {working && mode === "replay" ? (zh ? "加载中…" : "Loading…") : replayAction}
          </button>
        </div>

        {error ? (
          <div className="mt-4 border border-red-300 bg-red-50 p-3 text-xs leading-5 text-red-800" role="alert">
            <p className="font-medium">{zh ? "无法完成推荐" : "Recommendation unavailable"}</p>
            <p className="mt-1">{error}</p>
            {!status?.liveAvailable ? <p className="mt-1">{zh ? "可以先使用“离线回放”验证整个工作流。" : "Try offline replay to explore the workflow."}</p> : null}
          </div>
        ) : null}

        {intent ? (
          <div className="mt-5 border-t border-border pt-5" aria-live="polite" aria-labelledby="style-advisor-result-title">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-muted">{resultLabel}</p>
                <h3 id="style-advisor-result-title" className="mt-1 font-mono text-base">{style?.nameEn ?? intent.styleSlug}</h3>
                {zh && style?.name ? <p className="mt-1 text-sm text-muted">{style.name}</p> : null}
              </div>
              <div className="text-right">
                <p className="font-mono text-lg">{confidence}%</p>
                <p className="text-[10px] uppercase tracking-[0.14em] text-muted">{zh ? "置信度" : "Confidence"}</p>
              </div>
            </div>

            <details className="mt-3 border-t border-border pt-3 text-xs text-muted">
              <summary className="cursor-pointer">
                {zh
                  ? `本次推荐对应的需求（${resultMode === "live" ? liveAction : replayAction}）`
                  : `Submitted brief (${resultMode === "live" ? "live" : "offline replay"})`}
              </summary>
              <p className="mt-2 whitespace-pre-wrap leading-5">{resultRequest}</p>
            </details>

            <div className="mt-3 h-1.5 overflow-hidden bg-border" role="progressbar" aria-label={zh ? "推荐置信度" : "Recommendation confidence"} aria-valuemin={0} aria-valuemax={100} aria-valuenow={confidence}>
              <div className="h-full bg-foreground transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${confidence}%` }} />
            </div>

            {style?.description ? <p className="mt-4 text-sm leading-6 text-muted">{style.description}</p> : null}
            <ul className="mt-4 grid gap-2 text-xs leading-5 text-muted">
              {intent.rationale.map((reason) => <li key={reason} className="flex gap-2"><span aria-hidden="true">↳</span><span>{reason}</span></li>)}
            </ul>

            {style ? (
              <div className="mt-4 grid grid-cols-3 border-y border-border py-3 text-[10px] text-muted">
                <div><p className="font-mono text-sm text-foreground">{style.componentIds.length}</p><p className="mt-1">{zh ? "组件" : "Components"}</p></div>
                <div><p className="font-mono text-sm text-foreground">{style.recipes.ids.length}</p><p className="mt-1">{zh ? "配方" : "Recipes"}</p></div>
                <div><p className="font-mono text-sm text-foreground">{readiness == null ? "—" : `${Math.round(readiness * 100)}%`}</p><p className="mt-1">{zh ? "就绪度" : "Readiness"}</p></div>
              </div>
            ) : null}

            <button
              type="button"
              disabled={
                working ||
                !resultRequest ||
                resultRequest !== request.trim() ||
                resultMode !== mode ||
                resultGeneration !== currentGeneration
              }
              onClick={() => {
                if (
                  !working &&
                  resultRequest === request.trim() &&
                  resultMode === mode &&
                  resultGeneration === requestGenerationRef.current
                ) {
                  onApplyStyle(intent.styleSlug);
                }
              }}
              className="mt-4 min-h-11 w-full bg-foreground px-3 text-sm font-medium text-background transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
            >
              {applyLabel ?? (zh ? `应用 ${style?.nameEn ?? intent.styleSlug} 到项目` : `Apply ${style?.nameEn ?? intent.styleSlug} to project`)}
            </button>
            <p className="mt-2 text-center text-[11px] text-muted">
              {applyHelpText ?? (zh ? "应用后仍需点击“保存新版本”，再开始生成工程。" : "Save a new version before generating the project.")}
            </p>
            <div className="mt-5 grid gap-3 border-t border-border pt-5 sm:grid-cols-2" aria-label={zh ? "知识来源" : "Knowledge sources"}>
              <KnowledgeSourceGroup
                locale={locale}
                title={zh ? "推荐依据" : "Advisor context"}
                description={zh ? "顾问推荐时参考的已发布资料。" : "Published references used to ground the recommendation."}
                references={knowledge?.references ?? []}
              />
              <KnowledgeSourceGroup
                locale={locale}
                title={zh ? "生成器可用资料" : "Generator allowlist"}
                description={zh ? "只列出已审核、已发布且哈希值完整的资料。" : "Only approved, published, hash-complete resources can appear here."}
                references={generatorKnowledge}
              />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function KnowledgeSourceGroup({
  locale,
  title,
  description,
  references,
}: {
  locale: Locale;
  title: string;
  description: string;
  references: KnowledgeReference[];
}) {
  return (
    <section className="min-w-0 border border-border bg-background/50 p-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{title}</p>
          <p className="mt-1 text-[11px] leading-4 text-muted">{description}</p>
        </div>
        <span className="font-mono text-xs text-foreground">{references.length.toString().padStart(2, "0")}</span>
      </div>
      {references.length > 0 ? (
        <div className="mt-3 space-y-2">
          {references.slice(0, 3).map((reference) => (
            <a
              key={reference.id}
              href={reference.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="block border-t border-border pt-2 transition-colors hover:text-foreground"
            >
              <span className="block truncate text-xs font-medium">{reference.name}</span>
              <span className="mt-1 block line-clamp-2 text-[11px] leading-4 text-muted">{reference.summary}</span>
            </a>
          ))}
        </div>
      ) : (
        <p className="mt-3 border-t border-dashed border-border pt-2 text-[11px] leading-4 text-muted">
          {locale === "zh" ? "暂无符合条件的资料。资料通过审核并发布后才能使用。" : "No eligible resources yet. Resources become available after review and publication."}
        </p>
      )}
    </section>
  );
}
