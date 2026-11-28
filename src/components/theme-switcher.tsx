"use client";

import { themes, useTheme, type Theme } from "@/components/theme-provider";
import { useDictionary } from "@/i18n/dictionary-provider";
import { cn } from "@/lib/utils";

function ThemeIcon({ theme, className }: { theme: Theme; className?: string }) {
  const paths: Record<Theme, React.ReactNode> = {
    light: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </>
    ),
    dark: <path d="M21 14.5A8.5 8.5 0 0 1 9.5 3 7 7 0 1 0 21 14.5Z" />,
    system: (
      <>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("size-4", className)}
    >
      {paths[theme]}
    </svg>
  );
}

export function ThemeSwitcher({
  className,
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "compact" | "on-dark";
}) {
  const { theme, setTheme } = useTheme();
  const { dict } = useDictionary();
  const labels: Record<Theme, string> = {
    light: dict.theme.light,
    dark: dict.theme.dark,
    system: dict.theme.system,
  };

  return (
    <div
      role="group"
      aria-label={dict.theme.label}
      className={cn(
        "inline-flex items-center rounded-md border p-0.5",
        variant === "on-dark"
          ? "border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground"
          : "border-border bg-background text-muted-foreground",
        className,
      )}
    >
      {themes.map((code) => {
        const active = theme === code;
        return (
          <button
            key={code}
            type="button"
            aria-label={labels[code]}
            aria-pressed={active}
            title={labels[code]}
            onClick={() => setTheme(code)}
            className={cn(
              "inline-flex items-center justify-center rounded-sm transition-colors",
              variant === "compact" ? "size-6" : "size-7",
              active
                ? variant === "on-dark"
                  ? "bg-primary-foreground/20 text-primary-foreground"
                  : "bg-accent text-foreground"
                : variant === "on-dark"
                  ? "hover:bg-primary-foreground/10 hover:text-primary-foreground"
                  : "hover:bg-accent/70 hover:text-foreground",
            )}
          >
            <ThemeIcon theme={code} />
          </button>
        );
      })}
    </div>
  );
}
