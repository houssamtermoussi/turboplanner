export const locales = ["fr", "en", "es", "ar"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fr";

export const localeCookieName = "NEXT_LOCALE";

export const localeLabels: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  es: "Español",
  ar: "العربية",
};

export const localeDateFormats: Record<Locale, string> = {
  fr: "fr-FR",
  en: "en-US",
  es: "es-ES",
  ar: "ar",
};

export const rtlLocales: ReadonlySet<Locale> = new Set(["ar"]);

export function isRtlLocale(locale: Locale) {
  return rtlLocales.has(locale);
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function localizedPath(locale: Locale, path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") return `/${locale}`;
  return `/${locale}${normalized}`;
}

export function stripLocaleFromPathname(pathname: string) {
  for (const locale of locales) {
    if (pathname === `/${locale}`) return "/";
    if (pathname.startsWith(`/${locale}/`)) {
      return pathname.slice(locale.length + 1) || "/";
    }
  }
  return pathname;
}

/** Match Accept-Language / cookie to a supported locale. */
export function negotiateLocale(
  preferred: string[] | string | null | undefined,
): Locale {
  const list = Array.isArray(preferred)
    ? preferred
    : preferred
      ? preferred.split(",").map((part) => part.trim().split(";")[0]!)
      : [];

  for (const raw of list) {
    const tag = raw.toLowerCase();
    const base = tag.split("-")[0]!;
    if (isLocale(base)) return base;
    if (tag.startsWith("fr")) return "fr";
    if (tag.startsWith("en")) return "en";
    if (tag.startsWith("es")) return "es";
    if (tag.startsWith("ar")) return "ar";
  }

  return defaultLocale;
}
