"use client";

import { createContext, useContext, useMemo } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { interpolate } from "@/i18n/interpolate";
import { localeDateFormats } from "@/i18n/config";

type DictionaryContextValue = {
  locale: Locale;
  dict: Dictionary;
  t: typeof interpolate;
  formatDate: (date: Date | string) => string;
};

const DictionaryContext = createContext<DictionaryContextValue | null>(null);

export function DictionaryProvider({
  locale,
  dict,
  children,
}: {
  locale: Locale;
  dict: Dictionary;
  children: React.ReactNode;
}) {
  const value = useMemo<DictionaryContextValue>(
    () => ({
      locale,
      dict,
      t: interpolate,
      formatDate: (date) =>
        new Date(date).toLocaleDateString(localeDateFormats[locale]),
    }),
    [locale, dict],
  );

  return (
    <DictionaryContext.Provider value={value}>
      {children}
    </DictionaryContext.Provider>
  );
}

export function useDictionary() {
  const ctx = useContext(DictionaryContext);
  if (!ctx) {
    throw new Error("useDictionary must be used within DictionaryProvider");
  }
  return ctx;
}
