"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { setActiveOrganizationAction } from "@/app/actions/org";
import { Button } from "@/components/ui";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { cn } from "@/lib/utils";
import { useDictionary } from "@/i18n/dictionary-provider";
import { localizedPath } from "@/i18n/config";

type OrgOption = {
  id: string;
  name: string;
  slug: string;
};

export function AppShell({
  userName,
  mode,
  organizations,
  activeOrganizationId,
  children,
}: {
  userName: string;
  mode: "personal" | "organization";
  organizations: OrgOption[];
  activeOrganizationId: string | null;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, dict } = useDictionary();

  const personalLinks = [
    { href: localizedPath(locale, "/app/personal"), label: dict.shell.myProjects },
  ];

  const orgLinks = [
    { href: localizedPath(locale, "/app/org/dashboard"), label: dict.shell.dashboard },
    { href: localizedPath(locale, "/app/org/projects"), label: dict.shell.projects },
    { href: localizedPath(locale, "/app/org/members"), label: dict.shell.team },
  ];

  const links = mode === "personal" ? personalLinks : orgLinks;
  const orgHref = localizedPath(locale, "/app/org");

  async function onWorkspaceChange(value: string) {
    if (value === "personal") {
      await setActiveOrganizationAction(null);
      router.push(localizedPath(locale, "/app/personal"));
    } else {
      await setActiveOrganizationAction(value);
      router.push(localizedPath(locale, "/app/org/dashboard"));
    }
    router.refresh();
  }

  async function onSignOut() {
    await authClient.signOut();
    router.push(localizedPath(locale, "/"));
    router.refresh();
  }

  return (
    <div className="min-h-full flex bg-background">
      <aside className="hidden w-64 shrink-0 border-e border-sidebar-border bg-sidebar text-sidebar-foreground md:flex md:flex-col">
        <div className="border-b border-sidebar-border px-5 py-5">
          <Link
            href={localizedPath(locale, "/app")}
            className="font-serif text-xl tracking-tight"
          >
            Turbo Planner
          </Link>
          <p className="mt-1 text-xs text-muted-foreground">{userName}</p>
        </div>

        <div className="px-4 py-4">
          <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
            {dict.shell.workspace}
          </label>
          <select
            className="w-full rounded-md border border-sidebar-border bg-background px-2.5 py-2 text-sm"
            value={activeOrganizationId ?? "personal"}
            onChange={(e) => onWorkspaceChange(e.target.value)}
          >
            <option value="personal">{dict.shell.personal}</option>
            {organizations.map((org) => (
              <option key={org.id} value={org.id}>
                {org.name}
              </option>
            ))}
          </select>
        </div>

        <nav className="flex flex-1 flex-col gap-1 px-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm transition-colors",
                pathname.startsWith(link.href)
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "hover:bg-sidebar-accent/70",
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={orgHref}
            className={cn(
              "rounded-md px-3 py-2 text-sm transition-colors",
              pathname === orgHref
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "hover:bg-sidebar-accent/70",
            )}
          >
            {dict.shell.organizations}
          </Link>
        </nav>

        <div className="space-y-3 border-t border-sidebar-border p-4">
          <Button variant="ghost" className="w-full justify-start" onClick={onSignOut}>
            {dict.shell.signOut}
          </Button>
          <div className="flex items-center justify-between gap-2">
            <LanguageSwitcher variant="compact" className="min-w-0 flex-1 [&_select]:w-full" />
            <ThemeSwitcher variant="compact" />
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 md:hidden">
          <Link href={localizedPath(locale, "/app")} className="font-serif text-lg">
            Turbo Planner
          </Link>
          <div className="flex items-center gap-2">
            <select
              className="rounded-md border border-border bg-background px-2 py-1.5 text-sm"
              value={activeOrganizationId ?? "personal"}
              onChange={(e) => onWorkspaceChange(e.target.value)}
            >
              <option value="personal">{dict.shell.personal}</option>
              {organizations.map((org) => (
                <option key={org.id} value={org.id}>
                  {org.name}
                </option>
              ))}
            </select>
            <LanguageSwitcher variant="compact" />
            <ThemeSwitcher variant="compact" />
          </div>
        </header>
        <main className="flex-1 px-4 py-6 md:px-8">{children}</main>
      </div>
    </div>
  );
}
