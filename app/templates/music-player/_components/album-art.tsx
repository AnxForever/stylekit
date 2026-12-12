/** Generative album art: motif keyed by track id, tinted by the track gradient. */
export function AlbumArt({ id, color, className = "" }: { id: number; color: string; className?: string }) {
  const motif = id % 5;
  return (
    <div aria-hidden="true" className={`relative overflow-hidden bg-gradient-to-br ${color} ${className}`}>
      {motif === 0 && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="absolute h-3/4 w-3/4 rounded-full border-2 border-white/25" />
          <span className="absolute h-1/2 w-1/2 rounded-full border border-white/35" />
          <span className="absolute h-[12%] w-[12%] rounded-full bg-white/80" />
        </div>
      )}
      {motif === 1 && (
        <div className="absolute inset-x-[16%] inset-y-[26%] flex items-center gap-[6%]">
          {[42, 72, 55, 92, 64, 80, 46].map((height, i) => (
            <span key={i} className="flex-1 rounded-full bg-white/60" style={{ height: `${height}%` }} />
          ))}
        </div>
      )}
      {motif === 2 && (
        <>
          <span className="absolute left-1/2 top-[24%] h-[46%] w-[46%] -translate-x-1/2 rounded-full bg-white/70" />
          <span className="absolute inset-x-0 bottom-0 h-[34%] bg-black/30" />
        </>
      )}
      {motif === 3 && (
        <>
          <span className="absolute left-1/2 top-1/2 h-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45 border-2 border-white/50" />
          <span className="absolute left-1/2 top-1/2 h-1/4 w-1/4 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-white/30" />
        </>
      )}
      {motif === 4 && (
        <>
          <span className="absolute -right-1/4 -top-1/4 h-3/4 w-3/4 rounded-full border-4 border-white/25" />
          <span className="absolute -bottom-1/4 -left-1/4 h-3/4 w-3/4 rounded-full border-4 border-white/25" />
          <span className="absolute left-[45%] top-[45%] h-[10%] w-[10%] rounded-full bg-white/70" />
        </>
      )}
    </div>
  );
}
