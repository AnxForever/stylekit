import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import { TEMPLATE_BASE, neuIn, neuOut, neuOutLg } from "./_data";

export default function NeumorphismNotFound() {
  return (
    <TemplateChrome active="not-found">
      <section className="py-20 md:py-32 px-6 md:px-8">
        <div className="max-w-xl mx-auto text-center">
          <div
            className={`w-20 h-20 mx-auto rounded-3xl ${neuIn} flex items-center justify-center mb-8`}
          >
            <Compass className="w-8 h-8 text-indigo-600" />
          </div>

          <p className="text-xs font-semibold text-indigo-600 uppercase tracking-widest mb-3">
            Error 404
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 leading-tight tracking-tight">
            This page slipped
            <br />
            <span className="text-indigo-600">out of the layout.</span>
          </h1>
          <p className="text-gray-500 leading-relaxed mb-10">
            The link may be out of date, or the page was never part of this
            template. Everything else is right where you left it.
          </p>

          <div className={`p-6 rounded-3xl ${neuOutLg}`}>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href={TEMPLATE_BASE}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-indigo-600 text-white font-semibold text-sm shadow-[6px_6px_12px_#b8bcc2,-6px_-6px_12px_#ffffff] hover:shadow-[4px_4px_8px_#b8bcc2,-4px_-4px_8px_#ffffff] active:shadow-[inset_2px_2px_6px_rgba(79,70,229,0.4)] transition-all duration-200"
              >
                Back to home
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={`${TEMPLATE_BASE}/contact`}
                className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-gray-700 font-semibold text-sm ${neuOut} hover:shadow-[4px_4px_8px_#b8bcc2,-4px_-4px_8px_#ffffff] transition-all duration-200`}
              >
                Contact support
              </Link>
            </div>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
