"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  localeCookieName,
  localeLabels,
  locales,
  stripLocaleFromPathname,
  type Locale,
} from "@/i18n/config";
import { useDictionary } from "@/i18n/dictionary-provider";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({
  className,
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "compact" | "on-dark";
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, dict } = useDictionary();

  function onChange(next: Locale) {
    document.cookie = `${localeCookieName}=${next};path=/;max-age=31536000;samesite=lax`;
    const rest = stripLocaleFromPathname(pathname);
    router.push(rest === "/" ? `/${next}` : `/${next}${rest}`);
    router.refresh();
  }

  return (
    <label className={cn("inline-flex items-center gap-2 text-sm", className)}>
      <span className="sr-only">{dict.landing.language}</span>
      <select
        aria-label={dict.landing.language}
        className={cn(
          "rounded-md border px-2 py-1.5 text-sm transition-colors",
          variant === "on-dark"
            ? "border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground"
            : "border-border bg-background text-foreground",
          variant === "compact" && "py-1",
        )}
        value={locale}
        onChange={(e) => onChange(e.target.value as Locale)}
      >
        {locales.map((code) => (
          <option key={code} value={code}>
            {localeLabels[code]}
          </option>
        ))}
      </select>
    </label>
  );
}
