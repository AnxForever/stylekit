"use client";

import { useState, type CSSProperties } from "react";
import { ArrowUpRight, Check, Copy, Pause, Play, RotateCcw } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import { useClipboard } from "@/lib/hooks/use-clipboard";
import { ClipboardFeedback } from "@/components/ui/clipboard-feedback";
import { loaders, momentsSource } from "@/lib/animations/ui-moments/catalog";
import { motifs } from "@/lib/animations/ui-moments/motifs";
import { loaderCSS, loaderSnippet } from "@/lib/animations/ui-moments/snippets";

export function LoaderPreview({ slug }: { slug: string }) {
  const { locale } = useI18n();
  const zh = locale === "zh";
  const defaults = loaders.find((item) => item.slug === slug)!;
  const motif = motifs[slug];
  const [size, setSize] = useState(defaults.size);
  const [color, setColor] = useState(defaults.color);
  const [seconds, setSeconds] = useState(defaults.seconds);
  const [paused, setPaused] = useState(false);
  const { copy, result, isCopied } = useClipboard();
  const id = `${slug}/${size}/${color}/${seconds}`;
  const copied = isCopied(id);
  const css = loaderCSS(motif);
  const control = "inline-flex min-h-11 items-center justify-center gap-2 border border-border px-3 text-sm hover:border-foreground";

  return (
    <div className="border border-border">
      <style>{css}</style>
      <style>{`.sk-loader-paused, .sk-loader-paused *, .sk-loader-paused *::after, .sk-loader-paused *::before { animation-play-state: paused !important; }`}</style>
      <div className="relative grid min-h-60 place-items-center overflow-hidden bg-[#f5f4ee] text-zinc-950">
        <span aria-hidden="true" className={`${motif.className} ${paused ? "sk-loader-paused" : ""}`}
          style={{ "--size": `${size}px`, "--period": `${seconds}s`, "--color": color } as CSSProperties}>
          {motif.parts.map((part, i) => <span className={part} key={`${part}-${i}`} />)}
        </span>
        <button type="button" onClick={() => setPaused(!paused)} className="absolute right-3 top-3 inline-flex min-h-11 min-w-11 items-center justify-center motion-reduce:hidden" aria-label={paused ? (zh ? "继续" : "Play") : (zh ? "暂停" : "Pause")}>
          {paused ? <Play size={17} /> : <Pause size={17} />}
        </button>
      </div>
      <div className="space-y-4 border-t border-border p-4 sm:p-5">
        <div className="grid gap-x-7 gap-y-3 text-sm sm:grid-cols-[1fr_1fr_auto]">
          <label>{zh ? "尺寸" : "Size"} <output className="float-right font-mono">{size}px</output>
            <input type="range" min={24} max={140} value={size} onChange={(e) => setSize(e.target.valueAsNumber)} className="block h-8 w-full accent-foreground" />
          </label>
          <label>{zh ? "周期" : "Period"} <output className="float-right font-mono">{seconds}s</output>
            <input type="range" min={0.8} max={5} step={0.05} value={seconds} onChange={(e) => setSeconds(e.target.valueAsNumber)} className="block h-8 w-full accent-foreground" />
          </label>
          <label className="flex items-center gap-3">{zh ? "颜色" : "Ink"}
            <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="size-11 cursor-pointer bg-transparent" />
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className={`${control} bg-foreground text-background`} onClick={() => void copy(loaderSnippet(motif, { size, color, seconds }), id)}>
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? (zh ? "已复制" : "Copied") : (zh ? "复制当前 TSX" : "Copy current TSX")}
          </button>
          <button type="button" className={control} onClick={() => { setSize(defaults.size); setSeconds(defaults.seconds); setColor(defaults.color); setPaused(false); }}>
            <RotateCcw size={15} />{zh ? "还原" : "Reset"}
          </button>
          <a href={momentsSource} target="_blank" rel="noreferrer" className="ml-auto inline-flex min-h-11 items-center gap-1 text-xs underline underline-offset-4">UI Moments · Guanmo · MIT <ArrowUpRight size={12} /></a>
        </div>
        {result?.state === "failed" && result.id === id && <ClipboardFeedback result={result} locale={locale} />}
      </div>
    </div>
  );
}
