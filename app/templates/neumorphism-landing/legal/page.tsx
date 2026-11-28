import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  LEGAL_SECTIONS,
  TEMPLATE_BASE,
  neuIn,
  neuOutLg,
  neuSubtle,
} from "../_data";

export default function NeumorphismLegalPage() {
  return (
    <TemplateChrome active="legal">
      <section className="py-16 md:py-24 px-6 md:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-full ${neuIn} mb-8`}
            >
              <FileText className="w-3.5 h-3.5 text-indigo-600" />
              <span className="text-xs font-semibold text-indigo-600 tracking-wide uppercase">
                Policies
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 leading-tight tracking-tight">
              The small print,
              <br />
              <span className="text-indigo-600">kept readable.</span>
            </h1>
            <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
              Privacy, terms, and security in plain language. If anything here
              is unclear, write to us and we will explain it.
            </p>
          </div>

          {/* In-page navigation */}
          <nav
            aria-label="Policy sections"
            className={`flex flex-wrap gap-2 justify-center p-3 rounded-2xl ${neuIn} mb-10`}
          >
            {LEGAL_SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium text-gray-600 ${neuSubtle} hover:shadow-[2px_2px_4px_#b8bcc2,-2px_-2px_4px_#ffffff] transition-all duration-200`}
              >
                {section.title}
              </a>
            ))}
          </nav>

          <div className="space-y-6">
            {LEGAL_SECTIONS.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                className={`p-8 md:p-10 rounded-3xl ${neuOutLg} scroll-mt-28`}
              >
                <p className="text-xs font-semibold text-indigo-600 uppercase tracking-widest mb-2">
                  Policy {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-1.5">
                  {section.title}
                </h2>
                <p className="text-xs text-gray-400 mb-6">
                  Last updated {section.updated}
                </p>
                <div className="space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-sm text-gray-500 leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className={`mt-6 p-8 rounded-3xl ${neuOutLg} text-center`}>
            <h2 className="text-lg font-bold text-gray-800 mb-2">
              Still have a question?
            </h2>
            <p className="text-sm text-gray-500 mb-5">
              Our team answers policy and security questionnaires directly.
            </p>
            <Link
              href={`${TEMPLATE_BASE}/contact`}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-indigo-600 text-white font-semibold text-sm shadow-[6px_6px_12px_#b8bcc2,-6px_-6px_12px_#ffffff] hover:shadow-[4px_4px_8px_#b8bcc2,-4px_-4px_8px_#ffffff] active:shadow-[inset_2px_2px_6px_rgba(79,70,229,0.4)] transition-all duration-200"
            >
              Contact us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
