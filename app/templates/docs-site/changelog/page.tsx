import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import { RELEASES, TEMPLATE_BASE, VERSION_BADGE } from "../_data";

export const metadata = {
  title: "Changelog — DocKit Docs",
  description: "Versioned release notes for every DocKit release, newest first.",
};

export default function ChangelogPage() {
  return (
    <TemplateChrome active="changelog">
      <main className="flex-1 min-w-0 px-6 md:px-10 lg:px-16 py-10">
        <div className="max-w-3xl">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-sm text-gray-400 mb-8" aria-label="Breadcrumb">
            <span>Docs</span>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <span className="text-gray-700 font-medium">Changelog</span>
          </nav>

          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-4">Changelog</h1>
          <p className="text-lg text-gray-500 mb-10 leading-relaxed">
            Every DocKit release, newest first. Breaking changes link to the migration guide.
          </p>

          {RELEASES.map((release) => (
            <article key={release.anchor} id={release.anchor} className="mb-14 scroll-mt-20">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span
                  className={`text-xs font-medium px-2.5 py-1 rounded-full border ${VERSION_BADGE[release.version]}`}
                >
                  {release.version}
                </span>
                <span className="text-sm text-gray-400">{release.date}</span>
              </div>
              <p className="text-gray-600 leading-relaxed mb-5">{release.summary}</p>
              <div className="border border-gray-200 rounded-xl divide-y divide-gray-100">
                {release.groups.map((group) => (
                  <div key={group.label} className="p-5">
                    <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                      {group.label}
                    </h2>
                    <ul className="space-y-2 text-sm text-gray-600">
                      {group.items.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span className="mt-1.5 w-1.5 h-1.5 bg-indigo-500 rounded-full shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ))}

          <div className="border-t border-gray-100 pt-8">
            <Link
              href={`${TEMPLATE_BASE}/docs/migration-guide`}
              className="inline-flex items-center gap-2 text-sm font-medium text-indigo-700 hover:text-indigo-900 transition-colors"
            >
              Read the migration guide
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      {/* Release index */}
      <aside className="hidden xl:block w-56 shrink-0">
        <div className="sticky top-14 pt-10 pr-6">
          <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Releases</h4>
          <ul className="space-y-1.5 text-sm border-l border-gray-200">
            {RELEASES.map((release) => (
              <li key={release.anchor}>
                <a
                  href={`#${release.anchor}`}
                  className="block pl-4 py-0.5 -ml-px text-gray-400 hover:text-gray-700 transition-colors"
                >
                  {release.version}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </TemplateChrome>
  );
}
