import Link from "next/link";

import { TemplateChrome } from "./_components/template-chrome";
import { TEMPLATE_BASE } from "./_data";

export default function SettingsNotFound() {
  return (
    <TemplateChrome active="not-found">
      <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8">
        <p className="text-sm font-medium text-blue-600">404</p>
        <h2 className="mt-2 text-lg font-semibold">This settings page does not exist</h2>
        <p className="mt-2 text-sm text-gray-500">
          The page may have moved, or the link was entered incorrectly.
        </p>
        <Link
          href={TEMPLATE_BASE}
          className="mt-6 inline-flex px-4 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          Back to Account Settings
        </Link>
      </div>
    </TemplateChrome>
  );
}
