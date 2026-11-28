import type { CourseCategory } from "../_data";

export function CourseThumb({ category }: { category: CourseCategory }) {
  if (category === "Programming") {
    return (
      <div className="absolute inset-0 flex items-center justify-center gap-3" aria-hidden="true">
        <span className="font-mono text-5xl font-bold text-white/25 select-none">{"{"}</span>
        <div className="flex flex-col gap-1.5">
          <div className="h-1.5 w-16 rounded-full bg-white/40" />
          <div className="h-1.5 w-10 rounded-full bg-white/25 ml-3" />
          <div className="h-1.5 w-14 rounded-full bg-white/30 ml-3" />
          <div className="h-1.5 w-8 rounded-full bg-white/20" />
        </div>
        <span className="font-mono text-5xl font-bold text-white/25 select-none">{"}"}</span>
      </div>
    );
  }
  if (category === "Design") {
    return (
      <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <div className="relative w-24 h-16">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-pink-300/50 mix-blend-screen" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-purple-300/50 mix-blend-screen" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/40 mix-blend-screen" />
        </div>
      </div>
    );
  }
  if (category === "Data Science") {
    return (
      <div className="absolute inset-0 flex items-end justify-center gap-2 pb-6" aria-hidden="true">
        <div className="w-4 h-6 rounded-t bg-white/25" />
        <div className="w-4 h-12 rounded-t bg-white/40" />
        <div className="w-4 h-8 rounded-t bg-white/30" />
        <div className="w-4 h-16 rounded-t bg-white/50" />
        <div className="w-4 h-10 rounded-t bg-white/35" />
      </div>
    );
  }
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5" aria-hidden="true">
      <div className="h-3 w-24 rounded-full bg-white/50" />
      <div className="h-3 rounded-full bg-white/35" style={{ width: "4.5rem" }} />
      <div className="h-3 w-12 rounded-full bg-white/25" />
      <div className="h-3 w-6 rounded-full bg-white/15" />
    </div>
  );
}
