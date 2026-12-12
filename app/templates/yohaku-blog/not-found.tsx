import Link from "next/link";

import { TemplateChrome } from "./_components/template-chrome";
import { TEMPLATE_BASE_PATH } from "./_data";

export default function YohakuNotFound() {
  return (
    <TemplateChrome active="not-found">
      <section className="pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-[11px] tracking-widest uppercase text-[var(--yh-muted)]">
            404 / Nothing written here
          </p>
          <h1 className="mt-4 mb-4 text-4xl md:text-5xl font-semibold leading-[1.15] tracking-tight text-[var(--yh-text)]">
            This page left no trace.
          </h1>
          <p className="max-w-md text-sm text-[var(--yh-muted)] leading-relaxed">
            The post may have moved, or it was never written. Either way, the
            archive is a short walk from here.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link
              href={TEMPLATE_BASE_PATH}
              className="text-sm text-[var(--yh-accent)] hover:underline underline-offset-4 transition-colors no-underline"
            >
              Back to home
            </Link>
            <Link
              href={`${TEMPLATE_BASE_PATH}/posts`}
              className="text-sm text-[var(--yh-muted)] hover:text-[var(--yh-text)] transition-colors no-underline"
            >
              Browse all posts
            </Link>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
