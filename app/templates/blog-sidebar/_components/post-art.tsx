/* Pure-CSS editorial art per post topic. Keyed by post title. */
export function PostArt({ title, className = "" }: { title: string; className?: string }) {
  if (title === "Building Design Systems at Scale") {
    // Token swatch grid with a type specimen
    return (
      <div className={`relative overflow-hidden bg-emerald-950 ${className}`}>
        <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 gap-px p-6 opacity-90">
          {Array.from({ length: 24 }).map((_, i) => (
            <div
              key={i}
              className={
                i % 7 === 0
                  ? "bg-emerald-400/70 rounded-sm"
                  : i % 5 === 0
                    ? "bg-cyan-400/40 rounded-sm"
                    : "bg-white/5 rounded-sm"
              }
            />
          ))}
        </div>
        <span className="absolute bottom-3 left-5 text-emerald-100 font-black text-5xl leading-none select-none">
          Aa
        </span>
        <span className="absolute top-3 right-5 text-emerald-300/60 text-[10px] font-mono tracking-widest select-none">
          TOKENS / 24
        </span>
      </div>
    );
  }
  if (title === "The Future of CSS") {
    // Nested container-query outlines
    return (
      <div className={`relative overflow-hidden bg-cyan-950 ${className}`}>
        <div className="absolute inset-5 border border-cyan-400/50 rounded-lg" />
        <div className="absolute inset-x-10 top-9 bottom-5 border border-cyan-300/35 rounded-lg" />
        <div className="absolute right-14 top-1/2 -translate-y-1/2 w-16 h-16 border border-emerald-300/60 rounded-full" />
        <span className="absolute bottom-4 left-8 text-cyan-200 font-mono text-sm select-none">
          @container
        </span>
        <span className="absolute top-4 left-8 text-cyan-400/50 font-mono text-[10px] select-none">
          @layer base, components;
        </span>
      </div>
    );
  }
  if (title === "React Server Components Deep Dive") {
    // Server shell with client islands
    return (
      <div className={`relative overflow-hidden bg-slate-900 ${className}`}>
        <div className="absolute inset-5 rounded-lg border border-slate-600" />
        <div className="absolute left-9 top-9 w-1/3 h-2 rounded-full bg-slate-600/70" />
        <div className="absolute left-9 top-14 w-1/2 h-2 rounded-full bg-slate-700/70" />
        <div className="absolute right-10 top-10 w-8 h-8 rounded-full bg-cyan-400/80" />
        <div className="absolute right-16 bottom-8 w-5 h-5 rounded-full bg-emerald-400/80" />
        <div className="absolute left-10 bottom-8 w-4 h-4 rounded-full bg-cyan-300/60" />
        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 text-slate-400 font-mono text-[10px] select-none">
          &quot;use client&quot; islands
        </span>
      </div>
    );
  }
  if (title === "Typography in Web Design") {
    // Cropped serif specimen with baseline rules
    return (
      <div className={`relative overflow-hidden bg-stone-100 ${className}`}>
        <div className="absolute inset-x-6 top-1/4 border-t border-stone-300" />
        <div className="absolute inset-x-6 top-2/4 border-t border-stone-300" />
        <div className="absolute inset-x-6 top-3/4 border-t border-emerald-400/60" />
        <span className="absolute -bottom-6 left-4 font-serif italic text-stone-800 text-8xl leading-none select-none">
          Rg
        </span>
        <span className="absolute top-3 right-5 text-stone-400 font-mono text-[10px] tracking-widest select-none">
          1.5 LEADING
        </span>
      </div>
    );
  }
  if (title === "Core Web Vitals and Performance Optimization") {
    // Mini bar chart with threshold line
    return (
      <div className={`relative overflow-hidden bg-gray-900 ${className}`}>
        <div className="absolute inset-x-8 bottom-10 top-8 flex items-end gap-2">
          {[38, 62, 45, 80, 55, 70, 30, 90, 48].map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className={`flex-1 rounded-t-sm ${
                h > 65 ? "bg-emerald-400" : "bg-gray-600"
              }`}
            />
          ))}
        </div>
        <div className="absolute inset-x-8 bottom-[52%] border-t border-dashed border-cyan-400/60" />
        <span className="absolute bottom-3 left-8 text-gray-400 font-mono text-[10px] select-none">
          LCP · INP · CLS
        </span>
      </div>
    );
  }
  if (title === "TypeScript Generics in Practice") {
    // Angle-bracket type specimen
    return (
      <div className={`relative overflow-hidden bg-sky-950 ${className}`}>
        <span className="absolute left-6 top-1/2 -translate-y-1/2 text-sky-500/30 font-black text-8xl select-none">
          {"<"}
        </span>
        <span className="absolute right-6 top-1/2 -translate-y-1/2 text-sky-500/30 font-black text-8xl select-none">
          {">"}
        </span>
        <span className="absolute inset-0 flex items-center justify-center font-mono font-bold text-4xl text-sky-200 select-none">
          T
        </span>
        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 text-sky-400/60 font-mono text-[10px] select-none">
          K extends keyof T
        </span>
      </div>
    );
  }
  // Fallback: duotone diagonal split
  return (
    <div className={`relative overflow-hidden bg-emerald-900 ${className}`}>
      <div className="absolute -right-1/4 -top-1/2 w-full h-[200%] bg-cyan-800 rotate-12" />
      <span className="absolute bottom-3 left-5 text-white/60 font-black text-4xl select-none">
        {title.charAt(0)}
      </span>
    </div>
  );
}
