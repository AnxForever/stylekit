import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import { ROUTES, mono } from "./_data";

export default function EcommerceProductNotFound() {
  return (
    <TemplateChrome active="home">
      <main className="border-b border-[#E6DFCE] bg-[#FBF8F0]">
        <div className="mx-auto grid max-w-3xl place-items-center px-5 py-24 text-center md:px-8 md:py-32">
          <p className={`${mono.className} text-[11px] tracking-[0.22em] text-[#98907E]`}>404 / NOT IN THE CATALOG</p>
          <h1 className="mt-6 text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.02em] md:text-[3.6rem]">
            This object has <span className="text-[#E8A317]">left the shelf</span>.
          </h1>
          <p className="mx-auto mt-6 max-w-md text-[15px] leading-relaxed text-[#5A5346]">
            The piece may have sold out, or the link was never part of this collection. The catalog
            still has eight objects, each chosen slowly.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={ROUTES.home}
              className="group inline-flex items-center gap-2 rounded-full bg-[#1B1712] px-6 py-3.5 text-sm font-semibold text-[#F5F1E6] transition-transform hover:-translate-y-0.5"
            >
              Back to Mono Goods
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href={ROUTES.shop}
              className="inline-flex items-center gap-1.5 border-b border-[#C9C0AC] pb-1 text-sm text-[#5A5346] transition-colors hover:border-[#E8A317] hover:text-[#1B1712]"
            >
              Browse the catalog
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </main>
    </TemplateChrome>
  );
}
