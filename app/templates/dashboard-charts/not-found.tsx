import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import { DASHBOARD_BASE } from "./_data";

export default function DashboardChartsNotFound() {
  return (
    <TemplateChrome active="dashboard">
      <div className="grid min-h-[60vh] place-items-center">
        <div className="w-full max-w-lg bg-gray-900 border border-gray-800 rounded-xl p-10 text-center">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gray-500">
            404 / Page not found
          </p>
          <h2 className="mt-4 text-2xl font-semibold text-gray-100">This view does not exist</h2>
          <p className="mt-3 text-sm text-gray-500">
            The panel may have moved, or it was never part of this workspace.
          </p>
          <Link
            href={DASHBOARD_BASE}
            className="mt-7 inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-500 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to dashboard
          </Link>
        </div>
      </div>
    </TemplateChrome>
  );
}
