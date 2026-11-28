"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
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

const localeShort: Record<Locale, string> = {
  fr: "FR",
  en: "EN",
  es: "ES",
  ar: "ع",
};

export function LanguageSwitcher({
  className,
  variant = "default",
  menuPlacement = "auto",
}: {
  className?: string;
  variant?: "default" | "compact" | "on-dark";
  /** Prefer opening upward near footers / bottom bars. */
  menuPlacement?: "auto" | "top" | "bottom";
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, dict } = useDictionary();
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState<"top" | "bottom">(
    menuPlacement === "top" ? "top" : "bottom",
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  function onChange(next: Locale) {
    setOpen(false);
    if (next === locale) return;
    document.cookie = `${localeCookieName}=${next};path=/;max-age=31536000;samesite=lax`;
    const rest = stripLocaleFromPathname(pathname);
    router.push(rest === "/" ? `/${next}` : `/${next}${rest}`);
    router.refresh();
  }

  useLayoutEffect(() => {
    if (!open || !rootRef.current) return;
    if (menuPlacement === "top" || menuPlacement === "bottom") {
      setPlacement(menuPlacement);
      return;
    }
    const rect = rootRef.current.getBoundingClientRect();
    const menuHeight = 220;
    const spaceBelow = window.innerHeight - rect.bottom;
    setPlacement(spaceBelow < menuHeight ? "top" : "bottom");
  }, [open, menuPlacement]);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cn("relative inline-flex", className)}>
      <button
        type="button"
        aria-label={dict.landing.language}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          // Same shell as ThemeSwitcher: border + p-0.5, inner control size-6/7
          "inline-flex items-center gap-0.5 rounded-md border p-0.5 text-sm transition-colors",
          variant === "on-dark"
            ? "border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/15"
            : "border-border bg-background text-foreground hover:bg-accent",
        )}
      >
        <span
          className={cn(
            "inline-flex items-center justify-center rounded-sm px-1.5 font-medium tracking-wide",
            variant === "compact" ? "h-6 text-xs" : "h-7 text-sm",
          )}
        >
          {localeShort[locale]}
        </span>
        <span
          className={cn(
            "inline-flex items-center justify-center rounded-sm text-muted-foreground",
            variant === "compact" ? "size-6" : "size-7",
            variant === "on-dark" && "text-primary-foreground/70",
          )}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
            className={cn(
              "size-3.5 opacity-70 transition-transform",
              (placement === "top") !== open && "rotate-180",
            )}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </button>

      {open ? (
        <ul
          id={listId}
          role="listbox"
          aria-label={dict.landing.language}
          className={cn(
            "absolute end-0 z-50 min-w-[10.5rem] overflow-hidden rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-lg",
            placement === "top"
              ? "bottom-[calc(100%+0.35rem)]"
              : "top-[calc(100%+0.35rem)]",
          )}
        >
          {locales.map((code) => {
            const active = code === locale;
            return (
              <li key={code} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => onChange(code)}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-sm transition-colors",
                    active
                      ? "bg-accent text-foreground"
                      : "text-muted-foreground hover:bg-accent/70 hover:text-foreground",
                  )}
                >
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-md border border-border bg-background text-[11px] font-semibold tracking-wide text-foreground">
                    {localeShort[code]}
                  </span>
                  <span className="flex-1 text-start">{localeLabels[code]}</span>
                  {active ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                      className="size-3.5"
                    >
                      <path d="m5 12 5 5 9-10" />
                    </svg>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
