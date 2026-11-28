import Link from "next/link";
import { ArrowRight, KeyRound, LogIn, UserPlus } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import { AUTH_SCREENS, OVERVIEW_COPY, type AuthScreenIcon } from "./_data";

const SCREEN_ICONS: Record<AuthScreenIcon, typeof LogIn> = {
  login: LogIn,
  signup: UserPlus,
  reset: KeyRound,
};

export const dynamic = "force-static";

export default function AuthPagesHome() {
  return (
    <TemplateChrome active="home">
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-gray-900">{OVERVIEW_COPY.title}</h1>
          <p className="text-gray-500 text-sm">{OVERVIEW_COPY.description}</p>
        </div>

        <ul className="space-y-3">
          {AUTH_SCREENS.map((screen) => {
            const Icon = SCREEN_ICONS[screen.icon];

            return (
              <li key={screen.key}>
                <Link
                  href={screen.href}
                  className="group flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 no-underline transition-all duration-200 hover:border-emerald-600/40 hover:bg-emerald-50/40"
                >
                  <span className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-gray-900">{screen.title}</span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-gray-500">
                      {screen.description}
                    </span>
                  </span>
                  <ArrowRight
                    className="w-4 h-4 mt-2 flex-shrink-0 text-gray-300 transition-colors group-hover:text-emerald-700"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <p className="text-center text-xs text-gray-400">{OVERVIEW_COPY.note}</p>
      </div>
    </TemplateChrome>
  );
}
