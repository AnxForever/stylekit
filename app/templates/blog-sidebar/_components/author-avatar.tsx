const AVATAR_COLORS = [
  "bg-emerald-600",
  "bg-cyan-600",
  "bg-teal-600",
  "bg-slate-600",
  "bg-sky-700",
  "bg-emerald-800",
];

export function authorInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function authorColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) % 997;
  }
  return AVATAR_COLORS[hash % AVATAR_COLORS.length] ?? "bg-emerald-600";
}

export function AuthorAvatar({ name, size = "sm" }: { name: string; size?: "sm" | "md" }) {
  return (
    <span
      aria-hidden="true"
      className={`${authorColor(name)} ${
        size === "md" ? "w-7 h-7 text-[11px]" : "w-5 h-5 text-[9px]"
      } rounded-full inline-flex items-center justify-center font-semibold text-white tracking-wide shrink-0 select-none`}
    >
      {authorInitials(name)}
    </span>
  );
}
