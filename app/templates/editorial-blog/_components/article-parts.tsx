import Link from "next/link";
import { ChevronRight } from "lucide-react";

import {
  ART_PALETTES,
  AUTHOR_BG,
  CATEGORY_COLORS,
  type Article,
} from "../_data";

export function CategoryBadge({ category }: { category: Article["category"] }) {
  return (
    <span
      className={`inline-block px-2.5 py-0.5 text-[10px] font-semibold tracking-widest uppercase rounded-sm ${CATEGORY_COLORS[category]}`}
    >
      {category}
    </span>
  );
}

export function AuthorAvatar({
  initial,
  size = "sm",
}: {
  initial: string;
  size?: "sm" | "lg";
}) {
  const dim = size === "lg" ? "w-12 h-12 text-lg" : "w-8 h-8 text-sm";
  return (
    <div
      className={`${dim} rounded-full flex items-center justify-center font-semibold shrink-0 ${AUTHOR_BG[initial] ?? "bg-zinc-100 text-zinc-600"}`}
    >
      {initial}
    </div>
  );
}

/**
 * Generative editorial cover: the motif comes from the category, the
 * composition variant from the article id, so no two covers repeat.
 */
export function ArticleArt({
  article,
  tall = false,
}: {
  article: Article;
  tall?: boolean;
}) {
  const palette = ART_PALETTES[article.category];
  const variant = article.id % 3;
  const initial = article.title.charAt(0);
  const shift = variant === 0 ? "left-6" : variant === 1 ? "left-1/3" : "left-1/2";
  const tilt = variant === 0 ? "rotate-6" : variant === 1 ? "-rotate-3" : "rotate-12";

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden border-b border-zinc-200 ${tall ? "aspect-[4/5]" : "aspect-[16/9]"}`}
      style={{ backgroundColor: palette.paper }}
    >
      {/* paper grain */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 3px, ${palette.wash} 3px, ${palette.wash} 4px)`,
        }}
      />
      {article.category === "Design" && (
        <>
          <span
            className={`absolute -top-6 font-serif italic leading-none select-none ${shift} ${tall ? "text-[11rem]" : "text-[8rem]"}`}
            style={{ color: palette.ink, opacity: 0.85 }}
          >
            {initial}
          </span>
          <span
            className={`absolute bottom-4 right-6 block rounded-full mix-blend-multiply ${tall ? "h-24 w-24" : "h-16 w-16"}`}
            style={{ backgroundColor: palette.wash, border: `1px solid ${palette.ink}` }}
          />
        </>
      )}
      {article.category === "Technology" && (
        <>
          <div
            className="absolute inset-4"
            style={{
              backgroundImage: `linear-gradient(${palette.wash} 1px, transparent 1px), linear-gradient(90deg, ${palette.wash} 1px, transparent 1px)`,
              backgroundSize: "28px 28px",
            }}
          />
          <span className={`absolute top-1/3 ${shift} h-2 w-2 rounded-full`} style={{ backgroundColor: palette.ink }} />
          <span className="absolute top-1/3 left-6 right-10 h-px" style={{ backgroundColor: palette.ink, opacity: 0.5 }} />
          <span className="absolute bottom-6 right-8 h-10 w-10 rounded-full border" style={{ borderColor: palette.ink }} />
          <span className="absolute bottom-6 right-8 h-10 w-10 rounded-full border translate-x-2 -translate-y-2 opacity-40" style={{ borderColor: palette.ink }} />
        </>
      )}
      {article.category === "Business" && (
        <div className="absolute inset-x-8 bottom-0 top-1/4 flex items-end gap-2">
          {[34, 58, 44, 76, 62, 92].map((height, i) => (
            <span
              key={i}
              className="flex-1"
              style={{
                height: `${height}%`,
                backgroundColor: (i + variant) % 3 === 0 ? palette.ink : palette.wash,
                border: `1px solid ${palette.ink}`,
                borderBottom: "none",
                opacity: (i + variant) % 3 === 0 ? 0.9 : 1,
              }}
            />
          ))}
        </div>
      )}
      {article.category === "Culture" && (
        <>
          <span className={`absolute top-6 h-20 w-20 rounded-full mix-blend-multiply ${shift}`} style={{ backgroundColor: palette.wash }} />
          <span className={`absolute top-10 h-20 w-20 rounded-full mix-blend-multiply ${tilt} ${variant === 2 ? "left-1/4" : "left-1/2"}`} style={{ backgroundColor: palette.ink, opacity: 0.25 }} />
          <span className="absolute bottom-5 left-6 right-6 h-px" style={{ backgroundColor: palette.ink, opacity: 0.5 }} />
          <span className="absolute bottom-8 left-6 font-serif italic text-sm" style={{ color: palette.ink }}>
            No. {article.id}
          </span>
        </>
      )}
    </div>
  );
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/templates/editorial-blog/posts/${article.slug}`}
      className="group text-left w-full border border-zinc-200 bg-white hover:border-zinc-400 transition-all duration-200 flex flex-col"
    >
      <ArticleArt article={article} />
      <div className="p-6 flex flex-col gap-4 flex-1">
        <div className="flex items-center justify-between">
          <CategoryBadge category={article.category} />
          <span className="text-[10px] text-zinc-400 tracking-wide">
            {article.readTime}
          </span>
        </div>

        <div>
          <h3 className="font-serif italic text-xl leading-snug text-zinc-900 mb-2 group-hover:text-zinc-600 transition-colors">
            {article.title}
          </h3>
          <p className="text-sm text-zinc-500 leading-relaxed line-clamp-3">
            {article.excerpt}
          </p>
        </div>

        <div className="flex items-center justify-between mt-auto pt-2 border-t border-zinc-100">
          <div className="flex items-center gap-2.5">
            <AuthorAvatar initial={article.authorInitial} />
            <div>
              <p className="text-xs font-medium text-zinc-700">{article.author}</p>
              <p className="text-[10px] text-zinc-400">{article.date}</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-zinc-300 group-hover:text-zinc-600 transition-colors" />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] text-zinc-400 bg-zinc-50 border border-zinc-100 px-2 py-0.5 rounded-sm tracking-wide"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

export function ArticleRow({ article }: { article: Article }) {
  return (
    <Link
      href={`/templates/editorial-blog/posts/${article.slug}`}
      className="group grid gap-3 py-6 transition-colors hover:bg-zinc-50 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-6 sm:px-2"
    >
      <div className="flex items-center gap-3 text-[10px] tracking-widest uppercase text-zinc-400 sm:block sm:pt-1">
        <time dateTime={article.iso}>{article.date}</time>
        <p className="tracking-wide normal-case sm:mt-2">{article.readTime}</p>
      </div>

      <div>
        <div className="flex items-center gap-3 mb-2">
          <CategoryBadge category={article.category} />
          {article.featured ? (
            <span className="text-[10px] tracking-widest uppercase text-zinc-400">
              Featured
            </span>
          ) : null}
        </div>
        <h3 className="font-serif italic text-2xl leading-snug text-zinc-900 group-hover:text-zinc-600 transition-colors">
          {article.title}
        </h3>
        <p className="text-sm text-zinc-500 leading-relaxed mt-2 line-clamp-2 max-w-2xl">
          {article.excerpt}
        </p>
        <div className="mt-4 flex items-center gap-2.5">
          <AuthorAvatar initial={article.authorInitial} />
          <p className="text-xs font-medium text-zinc-700">{article.author}</p>
        </div>
      </div>
    </Link>
  );
}
