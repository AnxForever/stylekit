"use client";

import {
  createContext,
  useContext,
  useEffect,
  ReactNode,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import type { Locale, TranslationKey } from "./translations";
import {
  getLocaleFromPathname,
  LOCALE_COOKIE_NAME,
} from "./routing";

interface I18nContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey) => string;
}

const I18nContext = createContext<I18nContextType | null>(null);

type Messages = Record<TranslationKey, string>;

async function loadMessages(locale: Locale): Promise<Messages> {
  return locale === "zh"
    ? (await import("./translations-zh")).zh
    : (await import("./translations-en")).en;
}

const LOCALE_STORAGE_KEY = "stylekit-locale";

function persistLocale(locale: Locale) {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore localStorage access issues.
  }

  document.cookie = `${LOCALE_COOKIE_NAME}=${locale}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
}

function readPersistedLocale(): Locale | null {
  if (typeof window === "undefined") return null;

  let storedLocale: Locale | null = null;
  try {
    const rawLocale = localStorage.getItem(LOCALE_STORAGE_KEY);
    storedLocale = rawLocale === "en" || rawLocale === "zh" ? rawLocale : null;
  } catch {
    // Ignore localStorage access issues.
  }

  // localStorage is written by the client at the same time as the cookie and
  // is not changed by server-side route prefetches. Prefer it when available
  // so a static page cannot overwrite the user's locale before hydration.
  if (storedLocale) {
    return storedLocale;
  }

  const cookiePrefix = `${LOCALE_COOKIE_NAME}=`;
  const cookieLocale = document.cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(cookiePrefix))
    ?.slice(cookiePrefix.length);
  if (cookieLocale === "en" || cookieLocale === "zh") {
    return cookieLocale;
  }

  return null;
}

export function I18nProvider({
  children,
  initialLocale,
  initialMessages,
}: {
  children: ReactNode;
  initialLocale: Locale;
  initialMessages: Messages;
}) {
  const pathname = usePathname();
  const [preferredLocale, setPreferredLocale] = useState<Locale>(initialLocale);
  const pathnameLocale = pathname ? getLocaleFromPathname(pathname) : null;
  const requested = pathnameLocale ?? preferredLocale;
  const [loaded, setLoaded] = useState<{ locale: Locale; messages: Messages } | null>(null);
  const alternate = requested !== initialLocale && loaded?.locale === requested ? loaded : null;
  const locale = alternate?.locale ?? initialLocale;
  const messages = alternate?.messages ?? initialMessages;

  // Static rewrites and in-place switches can change the language without
  // remounting the server layout. Keep the current copy until its replacement arrives.
  useEffect(() => {
    if (requested === initialLocale || requested === loaded?.locale) return;
    let cancelled = false;
    void loadMessages(requested).then((next) => {
      if (!cancelled) setLoaded({ locale: requested, messages: next });
    }).catch((error) => {
      if (!cancelled) console.error("Unable to load translations", error);
    });
    return () => { cancelled = true; };
  }, [requested, initialLocale, loaded?.locale]);

  useEffect(() => {
    if (!pathnameLocale) {
      const persistedLocale = readPersistedLocale();
      if (persistedLocale) {
        if (persistedLocale !== preferredLocale) {
          const timeoutId = window.setTimeout(() => {
            setPreferredLocale(persistedLocale);
          }, 0);
          return () => window.clearTimeout(timeoutId);
        }
      }
    }

    persistLocale(requested);
    return undefined;
  }, [requested, pathnameLocale, preferredLocale]);

  const setLocale = (newLocale: Locale) => {
    setPreferredLocale(newLocale);
    persistLocale(newLocale);
  };

  const t = (key: TranslationKey): string => {
    return messages[key] || key;
  };

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return context;
}

export function useTranslation() {
  const { t } = useI18n();
  return t;
}
