"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { setActiveOrganizationAction } from "@/app/actions/org";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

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

  const personalLinks = [
    { href: "/app/personal", label: "Mes projets" },
  ];

  const orgLinks = [
    { href: "/app/org/dashboard", label: "Dashboard" },
    { href: "/app/org/projects", label: "Projets" },
    { href: "/app/org/members", label: "Équipe" },
  ];

  const links = mode === "personal" ? personalLinks : orgLinks;

  async function onWorkspaceChange(value: string) {
    if (value === "personal") {
      await setActiveOrganizationAction(null);
      router.push("/app/personal");
    } else {
      await setActiveOrganizationAction(value);
      router.push("/app/org/dashboard");
    }
    router.refresh();
  }

  async function onSignOut() {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <div className="min-h-full flex bg-background">
      <aside className="hidden w-64 shrink-0 border-r border-sidebar-border bg-sidebar text-sidebar-foreground md:flex md:flex-col">
        <div className="border-b border-sidebar-border px-5 py-5">
          <Link href="/app" className="font-serif text-xl tracking-tight">
            Turbo Planner
          </Link>
          <p className="mt-1 text-xs text-muted-foreground">{userName}</p>
        </div>

        <div className="px-4 py-4">
          <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
            Espace de travail
          </label>
          <select
            className="w-full rounded-md border border-sidebar-border bg-background px-2.5 py-2 text-sm"
            value={activeOrganizationId ?? "personal"}
            onChange={(e) => onWorkspaceChange(e.target.value)}
          >
            <option value="personal">Personnel</option>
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
            href="/app/org"
            className={cn(
              "rounded-md px-3 py-2 text-sm transition-colors",
              pathname === "/app/org"
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "hover:bg-sidebar-accent/70",
            )}
          >
            Organisations
          </Link>
        </nav>

        <div className="border-t border-sidebar-border p-4">
          <Button variant="ghost" className="w-full justify-start" onClick={onSignOut}>
            Déconnexion
          </Button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-border px-4 py-3 md:hidden">
          <Link href="/app" className="font-serif text-lg">
            Turbo Planner
          </Link>
          <select
            className="rounded-md border border-border bg-background px-2 py-1.5 text-sm"
            value={activeOrganizationId ?? "personal"}
            onChange={(e) => onWorkspaceChange(e.target.value)}
          >
            <option value="personal">Personnel</option>
            {organizations.map((org) => (
              <option key={org.id} value={org.id}>
                {org.name}
              </option>
            ))}
          </select>
        </header>
        <main className="flex-1 px-4 py-6 md:px-8">{children}</main>
      </div>
    </div>
  );
}
