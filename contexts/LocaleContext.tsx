"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";
import en from "@/dictionaries/en.json";
import nl from "@/dictionaries/nl.json";

export type Locale = "en" | "nl";

const STORAGE_KEY = "blade-locale";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const DICTIONARIES: Record<Locale, Record<string, any>> = { en, nl };

function resolvePath(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  obj: Record<string, any>,
  path: string,
): unknown {
  return path.split(".").reduce((acc: unknown, key: string) => {
    if (acc != null && typeof acc === "object" && !Array.isArray(acc)) {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, obj);
}

type LocaleContextValue = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string) => string;
  tArray: (key: string) => string[];
};

const LocaleContext = createContext<LocaleContextValue>({
  locale: "en",
  setLocale: () => {},
  t: (k) => k,
  tArray: () => [],
});

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  // Hydrate from localStorage after first paint
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "nl") {
      setLocaleState(stored);
    }
  }, []);

  // Persist + sync <html lang> on every locale change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, locale);
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((l: Locale) => setLocaleState(l), []);

  const dict = DICTIONARIES[locale];

  const t = useCallback(
    (key: string): string => {
      const val = resolvePath(dict, key);
      return typeof val === "string" ? val : key;
    },
    [dict],
  );

  const tArray = useCallback(
    (key: string): string[] => {
      const val = resolvePath(dict, key);
      return Array.isArray(val) ? (val as string[]) : [];
    },
    [dict],
  );

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t, tArray }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
