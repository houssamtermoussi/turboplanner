import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import {
  defaultLocale,
  isLocale,
  localeCookieName,
  locales,
  localizedPath,
  type Locale,
} from "@/i18n/config";

export async function getRequestLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const value = cookieStore.get(localeCookieName)?.value;
  if (value && isLocale(value)) return value;
  return defaultLocale;
}

export async function localeHref(path: string) {
  const locale = await getRequestLocale();
  return localizedPath(locale, path);
}

export function revalidateLocalizedPaths(...paths: string[]) {
  for (const path of paths) {
    for (const locale of locales) {
      revalidatePath(localizedPath(locale, path));
    }
  }
}
