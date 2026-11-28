import Link from "next/link";
import { ArrowRight, Heart, MessageCircle, Clock } from "lucide-react";

import { BLOG_SITE, type Article } from "../_data";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`${BLOG_SITE.basePath}/posts/${article.slug}`}
      className="group text-left block border-4 border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
    >
      {/* Accent Header */}
      <div
        className="px-5 py-3 border-b-4 border-black flex items-center justify-between"
        style={{ backgroundColor: article.accentColor }}
      >
        <span className="text-[10px] font-black tracking-[0.15em] uppercase">
          {article.category}
        </span>
        <span className="text-[10px] font-black">{article.date}</span>
      </div>

      <div className="p-5">
        <h3 className="text-xl md:text-2xl font-black leading-tight mb-3 group-hover:underline decoration-4 underline-offset-4">
          {article.title}
        </h3>
        <p className="text-sm text-gray-600 mb-4 leading-relaxed line-clamp-3">
          {article.excerpt}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs font-bold text-gray-500">
            <span className="flex items-center gap-1">
              <Heart className="w-3.5 h-3.5" aria-hidden="true" />{" "}
              {article.likes}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />{" "}
              {article.comments}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />{" "}
              {article.readTime}
            </span>
          </div>
          <span className="flex items-center gap-1 text-xs font-black group-hover:text-black transition-colors">
            READ <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
