import Link from "next/link";
import { Compass } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import { AUTH_BASE_PATH } from "./_data";

export default function AuthPagesNotFound() {
  return (
    <TemplateChrome active="home">
      <div className="flex flex-col items-center justify-center text-center space-y-4 py-12">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
          <Compass className="w-8 h-8 text-emerald-700" aria-hidden="true" />
        </div>
        <div>
          <h1 className="text-xl font-semibold text-gray-900">This screen isn&apos;t here.</h1>
          <p className="text-gray-500 text-sm mt-1">
            The link may have moved, or the screen was never part of this demo.
          </p>
        </div>
        <Link
          href={AUTH_BASE_PATH}
          className="inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold rounded-xl shadow-lg shadow-emerald-900/20 hover:shadow-emerald-900/30 transition-all duration-200"
        >
          Back to the overview
        </Link>
        <Link
          href={`${AUTH_BASE_PATH}/login`}
          className="text-emerald-700 hover:text-emerald-800 text-sm font-medium transition-colors"
        >
          Sign in instead
        </Link>
      </div>
    </TemplateChrome>
  );
}
