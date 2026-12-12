"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, Check, Plus, RotateCcw } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

interface UtilityTask {
  id: string;
  title: string;
  titleZh: string;
  due: string;
  status: "done" | "active" | "blocked";
  tag: string;
  tagZh: string;
}

const COLOR_TOKENS = [
  { name: "Mist Surface", zh: "浅雾主表面", hex: "#f4f8f6", role: "Canvas", roleZh: "主背景", darkText: true },
  { name: "Deep Teal", zh: "深青主行动", hex: "#2d5b63", role: "Primary CTA", roleZh: "主操作色", darkText: false },
  { name: "Ink Slate", zh: "深墨绿文字", hex: "#203b40", role: "Primary Ink", roleZh: "正文标题", darkText: false },
  { name: "Mint Success", zh: "薄荷完成态", hex: "#a9d8cc", role: "Success", roleZh: "完成状态", darkText: true },
  { name: "Apricot Notice", zh: "杏黄提示态", hex: "#f3c98b", role: "Warning", roleZh: "提醒状态", darkText: true },
  { name: "Blush Alert", zh: "柔和错误态", hex: "#e6b7b0", role: "Error", roleZh: "阻塞状态", darkText: true },
] as const;

const INITIAL_TASKS: UtilityTask[] = [
  {
    id: "t1",
    title: "Verify focus ring contrast across inputs",
    titleZh: "核对输入框聚焦环对比度",
    due: "09:30",
    status: "done",
    tag: "Audit",
    tagZh: "巡检",
  },
  {
    id: "t2",
    title: "Align thumb-zone bottom bar spacing",
    titleZh: "统一底部拇指操作栏间距",
    due: "11:00",
    status: "active",
    tag: "Layout",
    tagZh: "布局",
  },
  {
    id: "t3",
    title: "Resolve pending blocked dependency ticket",
    titleZh: "处理阻塞中的依赖项确认",
    due: "15:20",
    status: "blocked",
    tag: "Blocked",
    tagZh: "阻塞",
  },
];

export default function SoftUtilityShowcase() {
  const { locale } = useI18n();
  const zh = locale === "zh";

  const [tasks, setTasks] = useState<UtilityTask[]>(INITIAL_TASKS);
  const [filter, setFilter] = useState<"all" | "active" | "done" | "blocked">("all");
  const [newTaskText, setNewTaskText] = useState("");
  const [newTaskMode, setNewTaskMode] = useState<"active" | "blocked">("active");
  const [inputError, setInputError] = useState(false);
  const [lastCompletedTitle, setLastCompletedTitle] = useState<string | null>(null);
  const [compactDensity, setCompactDensity] = useState(false);

  const completedCount = tasks.filter((item) => item.status === "done").length;
  const progressPct = tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  const visibleTasks = useMemo(() => {
    if (filter === "all") return tasks;
    return tasks.filter((item) => item.status === filter);
  }, [tasks, filter]);

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;
        const nextStatus = task.status === "done" ? "active" : "done";
        if (nextStatus === "done") {
          setLastCompletedTitle(zh ? task.titleZh : task.title);
        }
        return { ...task, status: nextStatus };
      }),
    );
  }

  function addTask(event: React.FormEvent) {
    event.preventDefault();
    const cleaned = newTaskText.trim();
    if (!cleaned) {
      setInputError(true);
      return;
    }
    setTasks((prev) => [
      {
        id: `task-${Date.now()}`,
        title: cleaned,
        titleZh: cleaned,
        due: "Now",
        status: newTaskMode,
        tag: newTaskMode === "blocked" ? "Blocked" : "Queue",
        tagZh: newTaskMode === "blocked" ? "阻塞" : "待办",
      },
      ...prev,
    ]);
    setNewTaskText("");
    setInputError(false);
  }

  function resetDemo() {
    setTasks(INITIAL_TASKS);
    setLastCompletedTitle(null);
    setFilter("all");
  }

  const statusBadge = {
    done: { bg: "bg-[#a9d8cc]/60", text: "text-[#173b33]", label: zh ? "已完成" : "Done" },
    active: { bg: "bg-[#f3c98b]/65", text: "text-[#4f3812]", label: zh ? "进行中" : "Active" },
    blocked: { bg: "bg-[#e6b7b0]/70", text: "text-[#59221d]", label: zh ? "受阻" : "Blocked" },
  };

  return (
    <div className="min-h-screen bg-[#f4f8f6] text-[#203b40]">
      {/* 1. Top Bar */}
      <header className="sticky top-0 z-20 border-b border-[#2d5b63]/12 bg-[#f4f8f6]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href="/styles/soft-utility"
            className="inline-flex items-center gap-2 rounded-xl border border-[#2d5b63]/15 bg-white px-4 py-2 text-sm font-medium text-[#203b40] hover:border-[#2d5b63]/40 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 text-[#2d5b63]" />
            <span>{zh ? "返回风格页" : "Back to style"}</span>
          </Link>
          <span className="text-sm font-semibold text-[#2d5b63]">Soft Utility</span>
          <Link
            href="/styles"
            className="rounded-xl bg-[#2d5b63] px-4 py-2 text-sm font-semibold text-white hover:bg-[#234b52] transition-colors"
          >
            {zh ? "全部风格" : "All Styles"}
          </Link>
        </div>
      </header>

      {/* 2. Hero & Live Utility Cockpit */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="mb-4 inline-block rounded-full bg-[#a9d8cc]/60 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#203b40]">
            {zh ? "高频任务工具界面规范" : "High-Frequency Mobile Utility"}
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-balance text-[#203b40] md:text-5xl">
            {zh ? "柔和而不糊涂：状态清晰、操作直达。" : "Calm surfaces, sharp task states."}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#4b656b]">
            {zh
              ? "Soft Utility 面向每天高频打开的待办、记账与效率工具。以雾绿表面降低久看疲劳，同时用深青主色和语义状态色让每次交互都有明确反馈。"
              : "Built for tools opened every day: calm mist surfaces reduce fatigue while deep teal primaries and explicit status hues make every action unmistakable."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#task-workbench"
              className="rounded-2xl bg-[#2d5b63] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#2d5b63]/20 hover:bg-[#234b52] active:scale-[0.98] transition-all"
            >
              {zh ? "试用任务工作台" : "Try Task Workbench"}
            </a>
            <button
              type="button"
              onClick={() => setCompactDensity((prev) => !prev)}
              className="rounded-2xl border border-[#2d5b63]/20 bg-white px-5 py-3.5 text-sm font-semibold text-[#203b40] hover:bg-[#e3f1ed] transition-colors"
            >
              {compactDensity ? (zh ? "切换标准密度" : "Standard Density") : zh ? "切换紧凑密度" : "Compact Density"}
            </button>
          </div>
        </div>

        {/* Live Progress Widget */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-[#2d5b63]/15 bg-white p-6 shadow-[0_14px_34px_rgba(45,91,99,0.08)]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#a9d8cc] text-sm font-bold text-[#203b40]">
                  {completedCount}/{tasks.length}
                </span>
                <div>
                  <h2 className="font-semibold text-[#203b40]">
                    {zh ? "今日专注清单" : "Today's Focus Progress"}
                  </h2>
                  <p className="text-xs text-[#4b656b]">
                    {tasks.length - completedCount} {zh ? "项待完成" : "tasks remaining"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={resetDemo}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#f4f8f6] px-3 py-2 text-xs font-semibold text-[#2d5b63] hover:bg-[#e3f1ed] transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{zh ? "重置" : "Reset"}</span>
              </button>
            </div>

            <div className="h-2.5 rounded-full bg-[#e3f1ed] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#2d5b63] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl bg-[#f4f8f6] p-3">
                <p className="font-mono text-lg font-bold text-[#203b40]">{progressPct}%</p>
                <p className="text-[11px] text-[#4b656b]">{zh ? "完成率" : "Complete"}</p>
              </div>
              <div className="rounded-xl bg-[#f4f8f6] p-3">
                <p className="font-mono text-lg font-bold text-[#203b40]">
                  {tasks.filter((t) => t.status === "active").length}
                </p>
                <p className="text-[11px] text-[#4b656b]">{zh ? "进行中" : "Active"}</p>
              </div>
              <div className="rounded-xl bg-[#f4f8f6] p-3">
                <p className="font-mono text-lg font-bold text-[#203b40]">
                  {tasks.filter((t) => t.status === "blocked").length}
                </p>
                <p className="text-[11px] text-[#4b656b]">{zh ? "受阻" : "Blocked"}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Semantic Color Tokens */}
      <section className="mx-auto max-w-6xl px-6 py-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2d5b63]">
          {zh ? "01 · 语义状态色系统" : "01 · Semantic State Palette"}
        </p>
        <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {COLOR_TOKENS.map((item) => (
            <div key={item.hex} className="overflow-hidden rounded-2xl border border-[#2d5b63]/14 bg-white">
              <div className="flex h-20 items-end p-3" style={{ backgroundColor: item.hex }}>
                <span
                  className={`rounded-md px-2 py-0.5 font-mono text-[11px] ${
                    item.darkText ? "bg-white/85 text-[#203b40]" : "bg-black/20 text-white"
                  }`}
                >
                  {item.hex}
                </span>
              </div>
              <div className="p-3">
                <p className="text-sm font-semibold">{zh ? item.zh : item.name}</p>
                <p className="text-xs text-[#4b656b]">{zh ? item.roleZh : item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Interactive Task Workbench */}
      <section id="task-workbench" className="mx-auto max-w-6xl px-6 py-12">
        <div className="rounded-2xl border border-[#2d5b63]/15 bg-white p-6 md:p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2d5b63]/12 pb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2d5b63]">
                {zh ? "02 · 交互任务列表与校验输入" : "02 · Interactive Task Workbench"}
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#203b40]">
                {zh ? "一键勾选、可撤销与即时过滤" : "One-tap completion, undo & state filtering"}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: zh ? "全部" : "All" },
                  { id: "active", label: zh ? "进行中" : "Active" },
                  { id: "done", label: zh ? "已完成" : "Done" },
                  { id: "blocked", label: zh ? "受阻" : "Blocked" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    filter === tab.id
                      ? "bg-[#2d5b63] text-white"
                      : "bg-[#f4f8f6] text-[#4b656b] hover:text-[#203b40]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={addTask} className="mt-5 flex flex-wrap items-center gap-3">
            <input
              type="text"
              value={newTaskText}
              onChange={(event) => {
                setNewTaskText(event.target.value);
                if (inputError) setInputError(false);
              }}
              placeholder={zh ? "输入新任务内容..." : "Add a new task..."}
              className={`min-w-[220px] flex-1 rounded-2xl border bg-[#f4f8f6] px-4 py-3 text-sm text-[#203b40] placeholder:text-[#557077]/65 focus:outline-none focus:ring-4 ${
                inputError
                  ? "border-[#b44332] focus:ring-[#e6b7b0]/50"
                  : "border-[#2d5b63]/20 focus:border-[#2d5b63] focus:ring-[#a9d8cc]/45"
              }`}
            />
            <div className="flex rounded-xl bg-[#f4f8f6] p-1 border border-[#2d5b63]/15">
              {(["active", "blocked"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setNewTaskMode(mode)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    newTaskMode === mode ? "bg-white text-[#203b40] shadow-xs" : "text-[#4b656b]"
                  }`}
                >
                  {mode === "active" ? (zh ? "普通" : "Active") : zh ? "受阻" : "Blocked"}
                </button>
              ))}
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-2xl bg-[#2d5b63] px-5 py-3 text-sm font-semibold text-white hover:bg-[#234b52] active:scale-[0.98] transition-all"
            >
              <Plus className="h-4 w-4" />
              <span>{zh ? "添加任务" : "Add Task"}</span>
            </button>
          </form>

          {inputError && (
            <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#e6b7b0]/55 px-4 py-2.5 text-xs font-medium text-[#59221d]">
              <AlertCircle className="h-4 w-4" />
              <span>{zh ? "任务名称不能为空，请输入后重试。" : "Task title cannot be empty."}</span>
            </div>
          )}

          {lastCompletedTitle && (
            <div className="mt-3 flex items-center justify-between rounded-xl bg-[#a9d8cc]/45 px-4 py-2.5 text-xs font-medium text-[#173b33]">
              <span>
                {zh ? `已完成「${lastCompletedTitle}」` : `Completed "${lastCompletedTitle}"`}
              </span>
              <button
                type="button"
                onClick={() => setLastCompletedTitle(null)}
                className="font-semibold underline underline-offset-2"
              >
                {zh ? "关闭提示" : "Dismiss"}
              </button>
            </div>
          )}

          <div className="mt-5 divide-y divide-[#2d5b63]/10">
            {visibleTasks.map((task) => {
              const badge = statusBadge[task.status];
              return (
                <div
                  key={task.id}
                  className={`flex flex-wrap items-center justify-between gap-3 ${
                    compactDensity ? "py-2.5" : "py-4"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    className="flex items-center gap-3 text-left"
                  >
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-md border transition-colors ${
                        task.status === "done"
                          ? "border-[#2d5b63] bg-[#2d5b63] text-white"
                          : "border-[#2d5b63]/35 bg-white"
                      }`}
                    >
                      {task.status === "done" && <Check className="h-3.5 w-3.5" />}
                    </span>
                    <span
                      className={`text-sm font-medium ${
                        task.status === "done" ? "line-through text-[#4b656b]" : "text-[#203b40]"
                      }`}
                    >
                      {zh ? task.titleZh : task.title}
                    </span>
                  </button>

                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs text-[#4b656b]">{task.due}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badge.bg} ${badge.text}`}>
                      {badge.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Footer */}
      <footer className="border-t border-[#2d5b63]/12 px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-xs text-[#4b656b]">
          <span>Soft Utility Showcase · StyleKit</span>
          <Link href="/styles/soft-utility" className="font-semibold text-[#2d5b63] hover:underline">
            {zh ? "查看完整风格规范 →" : "Read full style spec ->"}
          </Link>
        </div>
      </footer>
    </div>
  );
}
