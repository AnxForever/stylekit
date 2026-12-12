import { type Issue } from "../_data";

export function IssueCover({
  issue,
  className = "",
}: {
  issue: Issue;
  className?: string;
}) {
  return (
    <div
      className={`${issue.coverAccent} relative flex flex-col justify-between overflow-hidden p-6 md:p-8 text-white ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-black/25" />

      <div className="relative">
        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/75">
          {issue.kicker}
        </p>
        <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/50">
          {issue.date}
        </p>
      </div>

      <div className="relative mt-8">
        <p className="text-[10px] uppercase tracking-[0.3em] text-white/60">Issue</p>
        <p className="mt-1 font-serif text-6xl md:text-7xl font-bold leading-none">
          {issue.number.replace(/^No\.\s*/, "")}
        </p>
        <p className="mt-4 font-serif text-2xl font-bold leading-tight">
          {issue.title}
        </p>
        <ul className="mt-5 space-y-1.5 border-t border-white/25 pt-4">
          {issue.coverLines.map((line) => (
            <li key={line} className="text-[11px] leading-snug text-white/75">
              {line}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
