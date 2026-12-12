import Link from "next/link";

import { TemplateChrome } from "./_components/template-chrome";
import { CRM_BASE_PATH, CRM_COLORS, CRM_SITE } from "./_data";
import { mono, serif } from "./_fonts";

export default function CrmNotFound() {
  return (
    <TemplateChrome active="dashboard">
      <div className="grid min-h-[60vh] place-items-center px-4 py-16">
        <section
          className="w-full max-w-md border px-6 py-10 text-center"
          style={{ borderColor: CRM_COLORS.line, backgroundColor: CRM_COLORS.card }}
        >
          <p className={`${mono.className} text-[10px] uppercase tracking-[0.2em] opacity-50`}>
            404 / Ledger entry missing
          </p>
          <p className={`${serif.className} mt-6 text-5xl leading-none`}>
            {CRM_SITE.name}
            <span style={{ color: CRM_COLORS.green }}>{CRM_SITE.wordmarkSuffix}</span>
          </p>
          <h1 className="mt-4 text-lg">This record was never filed.</h1>
          <p className="mt-2 text-[13px] leading-relaxed opacity-60">
            The page you followed is not part of the Q3 ledger. Return to the dashboard to keep working.
          </p>
          <Link
            href={CRM_BASE_PATH}
            className={`${mono.className} mt-6 inline-block px-4 py-2 text-[11px] uppercase tracking-[0.12em] no-underline`}
            style={{ backgroundColor: CRM_COLORS.green, color: CRM_COLORS.paper }}
          >
            Back to dashboard
          </Link>
        </section>
      </div>
    </TemplateChrome>
  );
}
