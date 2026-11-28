import { notFound } from "next/navigation";
import { locale as localeParam } from "next/root-params";
import { defaultLocale, isLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { interpolate } from "@/i18n/interpolate";

export type { Dictionary };
export { interpolate };

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  fr: () => import("@/i18n/dictionaries/fr").then((m) => m.default),
  en: () => import("@/i18n/dictionaries/en").then((m) => m.default),
  es: () => import("@/i18n/dictionaries/es").then((m) => m.default),
  ar: () => import("@/i18n/dictionaries/ar").then((m) => m.default),
};

export async function getDictionary(locale?: Locale): Promise<Dictionary> {
  const resolved = locale ?? (await resolveLocale());
  return dictionaries[resolved]();
}

export async function resolveLocale(): Promise<Locale> {
  const value = await localeParam();
  if (!isLocale(value)) notFound();
  return value;
}

export function getDictionarySync(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]?.() ?? dictionaries[defaultLocale]();
}
