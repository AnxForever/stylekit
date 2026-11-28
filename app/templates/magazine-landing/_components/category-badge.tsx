const COLOR_MAP: Record<string, string> = {
  Technology: "bg-slate-800 text-white",
  Culture: "bg-amber-700 text-white",
  Politics: "bg-blue-900 text-white",
  Business: "bg-green-900 text-white",
  Sports: "bg-red-900 text-white",
};

export function CategoryBadge({
  category,
  small = false,
}: {
  category: string;
  small?: boolean;
}) {
  const color = COLOR_MAP[category] ?? "bg-zinc-700 text-white";
  return (
    <span
      className={`inline-block font-semibold uppercase tracking-widest rounded ${color} ${
        small ? "text-[10px] px-2 py-0.5" : "text-xs px-2.5 py-1"
      }`}
    >
      {category}
    </span>
  );
}
