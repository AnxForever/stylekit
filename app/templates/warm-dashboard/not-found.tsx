import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import { DASHBOARD_BASE } from "./_data";

export default function WarmDashboardNotFound() {
  return (
    <TemplateChrome active="overview">
      <div className="grid min-h-[60vh] place-items-center">
        <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl shadow-black/[0.04] p-10 text-center">
          <p className="text-xs font-medium tracking-[0.2em] text-gray-400">404 / PAGE NOT FOUND</p>
          <h1 className="mt-4 text-2xl font-semibold text-gray-800">页面不存在</h1>
          <p className="mt-3 text-sm text-gray-500">该页面可能已被移动，或从未存在。</p>
          <Link
            href={DASHBOARD_BASE}
            className="mt-7 inline-flex items-center gap-2 px-5 py-2.5 bg-[#4a9d9a] text-white text-sm font-medium rounded-xl shadow-lg shadow-[#4a9d9a]/20 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            返回仪表盘
          </Link>
        </div>
      </div>
    </TemplateChrome>
  );
}
