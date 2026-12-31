"use client";

import { ThemeProvider } from "@/components/theme-provider";
import { I18nProvider } from "@/lib/i18n/context";
import type { Locale, TranslationKey } from "@/lib/i18n/translations";
import { HtmlLangUpdater } from "@/components/i18n/html-lang-updater";
import { FavoritesProvider } from "@/lib/favorites/context";
import { KitProvider } from "@/lib/kit/context";
import { PageTransition } from "@/components/page-transition";
import { SWRProvider } from "@/lib/swr/provider";
import { UtmProvider } from "@/components/analytics/utm-provider";
import { AuthProvider } from "@/lib/auth/use-user";

interface ClientProvidersProps {
  children: React.ReactNode;
  initialLocale: Locale;
  initialMessages: Record<TranslationKey, string>;
}

/**
 * 客户端 Provider 容器
 * 将所有需要客户端渲染的 Context Provider 集中管理
 * 这样可以让 RootLayout 的其他部分保持为 Server Component
 */
export function ClientProviders({ children, initialLocale, initialMessages }: ClientProvidersProps) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
    >
      <I18nProvider initialLocale={initialLocale} initialMessages={initialMessages}>
        <HtmlLangUpdater />
        <SWRProvider>
          <AuthProvider>
            <FavoritesProvider>
              <KitProvider>
              <UtmProvider>
                <PageTransition>
                  {children}
                </PageTransition>
              </UtmProvider>
              </KitProvider>
            </FavoritesProvider>
          </AuthProvider>
        </SWRProvider>
      </I18nProvider>
    </ThemeProvider>
  );
}
