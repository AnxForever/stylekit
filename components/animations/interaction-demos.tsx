"use client";

import { useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronDown, Ellipsis } from "lucide-react";
import { Modal, ModalContent, ModalDescription, ModalTitle, ModalTrigger } from "@/components/ui/modal";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { InteractionId } from "@/lib/animations/interaction-atlas";
import { AnimationPreview } from "./animation-preview";
import { BoxDemo, InlineEditDemo, ReorderDemo, ResizerDemo, type DemoProps } from "./workspace-demos";
import { GrasslandCover } from "./grassland-cover";

const button = "inline-flex min-h-11 min-w-11 items-center justify-center border border-border bg-background px-3 text-sm hover:border-foreground disabled:opacity-35";
const prints = [
  { zh: "潮间带", en: "Intertidal", slug: "cyanotype-atlas" },
  { zh: "换乘站", en: "Interchange", slug: "transit-wayfinding" },
  { zh: "唱片 B 面", en: "Side B", slug: "record-sleeve" },
];

function Print({ index, zh }: DemoProps & { index: number }) {
  const print = prints[index];
  return <span role="img" aria-label={zh ? print.zh : print.en} className="block aspect-[1200/630] w-full bg-cover bg-center" style={{ backgroundImage: `url(/styles/${print.slug}.svg)` }} />;
}

function FloatingNav({ zh }: DemoProps) {
  const [active, setActive] = useState(0);
  const pages = useRef<HTMLDivElement>(null);
  return (
    <div className="relative w-full max-w-sm">
      <div className="h-60 snap-y snap-mandatory overflow-y-auto overscroll-contain motion-safe:scroll-smooth" ref={pages} tabIndex={0}
        onScroll={(e) => setActive(Math.round(e.currentTarget.scrollTop / e.currentTarget.clientHeight))}>
        {prints.map((p, i) => <section key={p.slug} className="h-full snap-start bg-background"><Print index={i} zh={zh} /></section>)}
      </div>
      <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 rounded-full border border-border bg-background p-1 shadow-sm">
        {prints.map((p, i) => <button key={p.slug} aria-pressed={i === active} className="h-11 whitespace-nowrap rounded-full px-2 text-xs transition-colors duration-150 aria-pressed:bg-foreground aria-pressed:text-background"
          onClick={() => { const el = pages.current!; el.scrollTo({ top: i * el.clientHeight }); }}>{zh ? p.zh : p.en}</button>)}
      </div>
    </div>
  );
}

function ExpandCard({ zh }: DemoProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="w-full max-w-sm self-start border border-border bg-background">
      <button className="flex w-full items-center justify-between p-5 text-left" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <span>{zh ? "样张 · 蓝晒" : "Proof · Cyanotype"}</span><ChevronDown size={17} className={open ? "rotate-180" : ""} />
      </button>
      <div id={id} aria-hidden={!open} className={`grid transition-[grid-template-rows] duration-200 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden"><Print index={0} zh={zh} /></div>
      </div>
    </div>
  );
}

function OnboardingCard({ zh }: DemoProps) {
  const [ready, setReady] = useState(false);

  return (
    <div className="relative grid min-h-[420px] w-full place-items-center overflow-hidden rounded-2xl bg-[#f3f4ef] px-4 py-8 sm:px-8">
      <div aria-hidden="true" className="absolute inset-x-8 top-12 bottom-10 space-y-5 opacity-35 sm:inset-x-12">
        <div className="h-3 w-2/5 rounded-full bg-stone-500" />
        <div className="h-3 w-[86%] rounded-full bg-stone-400" />
        <div className="h-3 w-[74%] rounded-full bg-stone-400" />
        <div className="mt-8 h-3 w-[92%] rounded-full bg-stone-400" />
        <div className="h-3 w-[68%] rounded-full bg-stone-400" />
        <div className="h-3 w-[81%] rounded-full bg-stone-400" />
      </div>

      <article aria-label={zh ? "首次使用欢迎卡片" : "Onboarding welcome card"} className="relative z-10 w-full max-w-[22.5rem] overflow-hidden rounded-[2.25rem] bg-[#f7f7f5] text-zinc-950 shadow-[0_12px_40px_rgba(24,34,21,0.16)]">
        <GrasslandCover zh={zh} />
        <div className="px-6 pb-5 pt-2 text-center">
          <span className="inline-flex bg-[#8be298] px-1 py-0.5 text-sm font-semibold">Welcome</span>
          <div aria-live="polite" className="mt-1 min-h-28">
            <h3 className="font-sans text-sm font-semibold leading-5">
              {ready
                ? (zh ? "一切就绪，开始探索吧" : "You're ready to explore")
                : (zh ? "欢迎使用！划选英文单词，即可自动朗读" : "Welcome! Select a word to hear it aloud.")}
            </h3>
            <p className="mx-auto mt-3 max-w-64 text-xs leading-5 text-zinc-600">
              {ready
                ? (zh ? "现在打开任意网页，选择一个英文单词试试看。" : "Open a page and select any English word to try it.")
                : (zh ? "选中英文单词即可查看释义并听到发音。" : "Highlight an English word to see its meaning and hear the pronunciation.")}
            </p>
            <p className="mt-1 text-xs leading-5 text-zinc-600">
              {ready
                ? (zh ? "你可以随时从扩展菜单返回调整偏好。" : "You can update your preferences from the extension menu.")
                : (zh ? "语速与声音可随时调整。" : "Change the voice and speed anytime.")}
            </p>
          </div>
          <button type="button" onClick={() => setReady((value) => !value)} className="mx-auto mt-3 flex min-h-11 touch-manipulation items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 text-sm font-semibold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-zinc-800 motion-safe:active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 motion-reduce:transition-none">
            <span>{ready ? (zh ? "返回介绍" : "Back to welcome") : (zh ? "立即开始" : "Start now")}</span>
            {ready ? <ArrowLeft size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}
          </button>
        </div>
      </article>
    </div>
  );
}

function Commands({ zh }: DemoProps) {
  const [open, setOpen] = useState(false);
  const [term, setTerm] = useState("");
  const [active, setActive] = useState(0);
  const [index, setIndex] = useState(0);
  const id = useId();
  const matches = prints.filter((p) => `${p.zh} ${p.en}`.toLowerCase().includes(term.trim().toLowerCase()));
  function run(choice: (typeof prints)[number]) {
    setIndex(prints.indexOf(choice));
    setTerm("");
    setActive(0);
    setOpen(false);
  }
  return (
    <div className="w-full max-w-xs text-center" onKeyDown={(e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") { e.preventDefault(); setOpen(true); }
    }}>
      <Print index={index} zh={zh} />
      <Modal open={open} onOpenChange={(next) => { setOpen(next); setTerm(""); setActive(0); }}>
        <ModalTrigger asChild><button className={`${button} mt-3`}>{zh ? "切换作品" : "Switch print"} · ⌘ K</button></ModalTrigger>
        <ModalContent>
          <ModalTitle>{zh ? "切换作品" : "Switch print"}</ModalTitle>
          <ModalDescription className="sr-only">{zh ? "输入作品名" : "Type a title"}</ModalDescription>
          <input aria-label={zh ? "搜索作品" : "Find print"} className="h-12 border border-border bg-background px-3" role="combobox" aria-expanded aria-controls={id}
            aria-activedescendant={matches[active] ? `${id}-${active}` : undefined} value={term} onChange={(e) => { setTerm(e.target.value); setActive(0); }}
            onKeyDown={(e) => {
              if (!matches.length || e.nativeEvent.isComposing) return;
              if (e.key === "Enter") run(matches[active]);
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                setActive((active + (e.key === "ArrowDown" ? 1 : -1) + matches.length) % matches.length);
              }
            }} />
          <ul id={id} role="listbox">
            {matches.map((p, i) => <li key={p.slug} id={`${id}-${i}`} role="option" aria-selected={i === active} className="cursor-pointer px-3 py-3 aria-selected:bg-foreground aria-selected:text-background" onPointerMove={() => setActive(i)} onClick={() => run(p)}>{zh ? p.zh : p.en}</li>)}
          </ul>
          {!matches.length && <p role="status">{zh ? "未匹配到作品" : "No matching prints"}</p>}
        </ModalContent>
      </Modal>
    </div>
  );
}

function ContextActions({ zh }: DemoProps) {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [archived, setArchived] = useState(false);
  return (
    <div className="flex w-full max-w-xs items-center justify-between border border-border bg-background p-4"
      onContextMenu={(e) => { e.preventDefault(); setOpen(true); }}>
      <p className="font-mono text-sm">plate-04.svg<br /><span className="text-muted">{archived ? (zh ? "已归档" : "Archived") : (zh ? "工作区" : "Workspace")}{pinned && (zh ? " · 已置顶" : " · Pinned")}</span></p>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild><button className={button} aria-label={zh ? "更多" : "More"} onKeyDown={(e) => { if (e.shiftKey && e.key === "F10") { e.preventDefault(); setOpen(true); } }}><Ellipsis size={16} /></button></PopoverTrigger>
        <PopoverContent align="end" className="grid w-44 gap-1 p-2" onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            const nodes = e.currentTarget.querySelectorAll("button");
            (nodes[0] === document.activeElement ? nodes[1] : nodes[0]).focus();
          }
        }}>
          <button className={button} onClick={() => { setPinned(!pinned); setOpen(false); }}>{pinned ? (zh ? "取消置顶" : "Unpin") : (zh ? "置顶" : "Pin")}</button>
          <button className={button} onClick={() => { setArchived(!archived); setOpen(false); }}>{archived ? (zh ? "恢复" : "Restore") : (zh ? "归档" : "Archive")}</button>
        </PopoverContent>
      </Popover>
    </div>
  );
}

function Markers({ zh }: DemoProps) {
  return (
    <div className="relative w-full max-w-md">
      <Print index={1} zh={zh} />
      {["left-2 top-2", "right-2 bottom-2"].map((pos, i) => (
        <Popover key={pos}>
          <PopoverTrigger className={`absolute ${pos} size-11 rounded-full bg-white font-mono text-black ring-1 ring-black`}>{i + 1}</PopoverTrigger>
          <PopoverContent align={i ? "end" : "start"} collisionPadding={12} sideOffset={8} className="w-44 text-sm">
            {i ? (zh ? "站台号对应上车位置。" : "The platform identifies where to board.") : (zh ? "线路用字母和颜色区分。" : "Lines use both letters and color.")}
          </PopoverContent>
        </Popover>
      ))}
    </div>
  );
}

function ProofList({ zh }: DemoProps) {
  const [choice, setChoice] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);
  return (
    <div className="grid w-full max-w-lg grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
      <div className="grid" onMouseLeave={() => setPreview(null)}>
        {prints.map((p, i) => <button key={p.slug} className="min-h-11 text-left text-sm aria-pressed:underline" aria-pressed={choice === i}
          onFocus={() => setPreview(i)} onBlur={() => setPreview(null)} onMouseEnter={() => setPreview(i)} onClick={() => setChoice(i)}>{zh ? p.zh : p.en}</button>)}
      </div>
      <div key={preview ?? choice} className="motion-safe:animate-in motion-safe:fade-in motion-safe:duration-150"><Print index={preview ?? choice} zh={zh} /></div>
    </div>
  );
}

function SharedPrint({ zh }: DemoProps) {
  const [large, setLarge] = useState(false);
  return (
    <button aria-expanded={large} className="relative aspect-[1200/630] w-full max-w-sm overflow-hidden bg-background text-left" onClick={() => setLarge(!large)}>
      <span className={`absolute inset-0 z-10 block origin-top-left transition-transform duration-[250ms] motion-reduce:transition-none ${large ? "scale-100" : "scale-[.42]"}`}><Print index={2} zh={zh} /></span>
      <span className={`absolute left-0 top-1/2 font-serif text-xl transition-opacity ${large ? "opacity-0" : ""}`}>{zh ? "唱片内页 · 查看大图" : "Liner notes · Enlarge"}</span>
    </button>
  );
}

function Gallery({ zh }: DemoProps) {
  const [index, setIndex] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const down = useRef({ x: 0, start: 0 });
  function go(to: number) {
    const el = track.current!;
    el.scrollTo({ left: to * el.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  return (
    <div className="w-full max-w-xs">
      <div className="flex cursor-grab snap-x snap-mandatory overflow-x-auto overscroll-x-contain no-scrollbar" ref={track}
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") return;
          e.currentTarget.setPointerCapture(e.pointerId);
          e.currentTarget.style.scrollSnapType = "none";
          down.current = { x: e.clientX, start: e.currentTarget.scrollLeft };
        }}
        onPointerMove={(e) => {
          if (e.pointerType === "mouse" && e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.scrollLeft = down.current.start + down.current.x - e.clientX;
        }}
        onLostPointerCapture={(e) => { e.currentTarget.style.scrollSnapType = ""; }}>
        {prints.map((p, i) => <div key={p.slug} className="w-full shrink-0 snap-center"><Print index={i} zh={zh} /></div>)}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <button className={button} disabled={!index} onClick={() => go(index - 1)} aria-label={zh ? "上一张" : "Previous"}><ArrowLeft size={15} /></button>
        <span aria-live="polite" className="font-mono text-xs">{index + 1} / {prints.length}</span>
        <button className={button} disabled={index === prints.length - 1} onClick={() => go(index + 1)} aria-label={zh ? "下一张" : "Next"}><ArrowRight size={15} /></button>
      </div>
    </div>
  );
}

export function InteractionDemo({ id, zh }: DemoProps & { id: InteractionId }) {
  switch (id) {
    case "floating-nav": return <FloatingNav zh={zh} />;
    case "expandable-card": return <ExpandCard zh={zh} />;
    case "onboarding-card": return <OnboardingCard zh={zh} />;
    case "command-palette": return <Commands zh={zh} />;
    case "context-menu": return <ContextActions zh={zh} />;
    case "smart-popover": return <Markers zh={zh} />;
    case "hover-preview": return <ProofList zh={zh} />;
    case "shared-element": return <SharedPrint zh={zh} />;
    case "draggable-gallery": return <Gallery zh={zh} />;
    case "drag-physics": return <ReorderDemo zh={zh} />;
    case "pane-resizer": return <ResizerDemo zh={zh} />;
    case "editable-grid": return <InlineEditDemo zh={zh} />;
    case "box-select": return <BoxDemo zh={zh} />;
    default: return <AnimationPreview slug={id} />;
  }
}
