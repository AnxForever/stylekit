"use client";

import { useRef, useState, type PointerEvent } from "react";
import { ArrowDown, ArrowUp, GripVertical } from "lucide-react";

export interface DemoProps { zh: boolean }
const keyStyle = "inline-flex min-h-11 min-w-11 items-center justify-center border border-border bg-background hover:border-foreground disabled:opacity-30";

export function ReorderDemo({ zh }: DemoProps) {
  const [rows, setRows] = useState(zh ? ["封套", "曲目单", "录音手记"] : ["Cover", "Track list", "Liner notes"]);
  const [over, setOver] = useState(-1);
  const list = useRef<HTMLOListElement>(null);
  function move(from: number, to: number) {
    setOver(-1);
    if (from === to || to < 0) return;
    const next = rows.slice();
    next.splice(to, 0, ...next.splice(from, 1));
    setRows(next);
  }
  return (
    <ol aria-live="polite" ref={list} className="w-full max-w-sm space-y-2" onKeyDown={(e) => { if (e.key === "Escape") setOver(-1); }}>
      {rows.map((row, i) => (
        <li key={row} className={`flex items-center gap-1 border bg-background p-1 ${over === i ? "border-accent" : "border-border"}`}>
          <span className="inline-flex size-11 touch-none select-none items-center justify-center cursor-grab" aria-hidden="true"
            onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); setOver(i); }}
            onPointerMove={(event) => {
              if (over < 0 || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
              const items = Array.from(list.current!.children);
              const y = event.clientY;
              const target = items.findIndex((el) => el.getBoundingClientRect().bottom > y);
              setOver(target < 0 ? items.length - 1 : target);
            }}
            onPointerUp={() => move(i, over)} onPointerCancel={() => setOver(-1)}>
            <GripVertical size={17} />
          </span>
          <span className="mr-auto text-sm">{row}</span>
          <button type="button" className={keyStyle} disabled={i === 0} aria-label={`${zh ? "上移" : "Move up"} ${row}`} onClick={() => move(i, i - 1)}><ArrowUp size={15} /></button>
          <button type="button" className={keyStyle} disabled={i === rows.length - 1} aria-label={`${zh ? "下移" : "Move down"} ${row}`} onClick={() => move(i, i + 1)}><ArrowDown size={15} /></button>
        </li>
      ))}
    </ol>
  );
}

export function ResizerDemo({ zh }: DemoProps) {
  const [width, setWidth] = useState(40);
  const clamp = (value: number) => setWidth(Math.max(25, Math.min(75, Math.round(value))));
  const start = useRef(width);
  const label = zh ? "调整左栏宽度" : "Resize left pane";
  return (
    <div className="w-full max-w-lg text-center">
      <div className="relative flex h-36 select-none font-mono text-xl tabular-nums">
        <div style={{ width: width + "%" }} className="grid place-items-center bg-[#183258] text-white">{width}%</div>
        <div className="grid flex-1 place-items-center bg-[#d7e6ef] text-[#183258]">{100 - width}%</div>
        <div role="separator" tabIndex={0} aria-label={label} aria-valuenow={width} aria-valuemin={25} aria-valuemax={75} aria-orientation="vertical"
          className="absolute inset-y-0 flex w-11 -translate-x-1/2 touch-none items-center justify-center cursor-col-resize outline-offset-2" style={{ left: width + "%" }}
          onPointerDown={(e) => { start.current = width; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerCancel={() => setWidth(start.current)}
          onPointerMove={(e) => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
            const bounds = e.currentTarget.parentElement!.getBoundingClientRect();
            clamp(100 * (e.clientX - bounds.left) / bounds.width);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
              e.preventDefault();
              clamp(width + (e.key === "ArrowLeft" ? -5 : 5));
            } else if (e.key === "Enter") setWidth(40);
          }}>
          <GripVertical className="h-10 w-5 rounded border border-border bg-background" />
        </div>
      </div>
      <div className="mt-3 flex justify-center gap-1">
        <button className={keyStyle} aria-label={zh ? "缩窄" : "Narrow"} onClick={() => clamp(width - 5)}>−</button>
        <button className={`${keyStyle} px-4 text-sm`} onClick={() => setWidth(40)}>{zh ? "还原" : "Reset"}</button>
        <button className={keyStyle} aria-label={zh ? "加宽" : "Widen"} onClick={() => clamp(width + 5)}>+</button>
      </div>
    </div>
  );
}

export function InlineEditDemo({ zh }: DemoProps) {
  const [title, setTitle] = useState(zh ? "潮汐观测手册" : "A register of tides");
  const [editing, setEditing] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  function finish() {
    setEditing(false);
    requestAnimationFrame(() => button.current?.focus());
  }
  return (
    <div className="w-full max-w-md border-y border-border py-4">
      <p className="mb-2 text-xs text-muted">{zh ? "图版名称" : "Plate title"}</p>
      {editing ? (
        <form onSubmit={(e) => { e.preventDefault(); setTitle(String(new FormData(e.currentTarget).get("title")).trim()); finish(); }}
          onKeyDown={(e) => { if (e.key === "Escape") finish(); }} className="flex flex-wrap gap-2">
          <input name="title" aria-label={zh ? "名称" : "Title"} defaultValue={title} autoFocus onFocus={(e) => e.currentTarget.select()}
            required pattern=".*\S.*" maxLength={64} className="h-11 w-full border border-border bg-background px-2 text-base" />
          <button className={`${keyStyle} px-3`}>{zh ? "保存" : "Save"}</button>
          <button className={`${keyStyle} px-3`} type="button" onClick={finish}>{zh ? "取消" : "Cancel"}</button>
        </form>
      ) : (
        <button className="flex min-h-11 w-full items-center justify-between gap-4 text-left" ref={button} onClick={() => setEditing(true)}>
          <span className="text-xl [overflow-wrap:anywhere]">{title}</span>
          <span className="shrink-0 text-sm underline underline-offset-4">{zh ? "编辑" : "Edit"}</span>
        </button>
      )}
    </div>
  );
}

interface SelectionStart { x: number; y: number; before: number[]; append: boolean }

export function BoxDemo({ zh }: DemoProps) {
  const [selected, setSelected] = useState<number[]>([]);
  const [box, setBox] = useState<DOMRect>();
  const start = useRef<SelectionStart | null>(null);
  function cancel() {
    if (start.current) setSelected(start.current.before);
    start.current = null;
    setBox(undefined);
  }
  function draw(e: PointerEvent<HTMLDivElement>) {
    const anchor = start.current;
    if (!anchor) return;
    const x = Math.min(anchor.x, e.clientX);
    const y = Math.min(anchor.y, e.clientY);
    const rect = new DOMRect(x, y, Math.abs(e.clientX - anchor.x), Math.abs(e.clientY - anchor.y));
    const stage = e.currentTarget.getBoundingClientRect();
    setBox(new DOMRect(x - stage.left, y - stage.top, rect.width, rect.height));
    const next = new Set(anchor.append ? anchor.before : []);
    e.currentTarget.querySelectorAll("button").forEach((node, i) => {
      const b = node.getBoundingClientRect();
      if (b.left < rect.right && b.right > rect.left && b.top < rect.bottom && b.bottom > rect.top) next.add(i);
    });
    setSelected([...next]);
  }
  return (
    <div className="w-full max-w-md">
      <div className="relative grid touch-none select-none grid-cols-3 gap-5 overflow-hidden border border-dashed border-border p-6" tabIndex={-1}
        onPointerDown={(e) => {
          if (e.target !== e.currentTarget || e.button !== 0) return;
          e.currentTarget.focus();
          e.currentTarget.setPointerCapture(e.pointerId);
          start.current = { x: e.clientX, y: e.clientY, before: selected, append: e.shiftKey };
        }} onPointerMove={draw} onPointerUp={() => { start.current = null; setBox(undefined); }} onPointerCancel={cancel}
        onKeyDown={(e) => { if (e.key === "Escape") cancel(); }}>
        {["A", "B", "C", "D", "E", "F"].map((letter, i) => (
          <button key={letter} aria-pressed={selected.includes(i)} className="h-14 border border-border bg-background font-mono aria-pressed:bg-foreground aria-pressed:text-background"
            onClick={() => setSelected(selected.includes(i) ? selected.filter((v) => v !== i) : [...selected, i])}>{letter}</button>
        ))}
        {box && <div className="pointer-events-none absolute border border-accent bg-accent/15" style={{ left: box.x, top: box.y, width: box.width, height: box.height }} />}
      </div>
      <p role="status" className="mt-3 text-center text-sm">{zh ? `已选 ${selected.length} 项` : `${selected.length} selected`}</p>
    </div>
  );
}
