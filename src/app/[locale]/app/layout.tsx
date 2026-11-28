import { Suspense } from "react";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { getWorkspaceContext, requireSession } from "@/lib/workspace";
import { AppShell } from "@/components/app-shell";
import { getDictionary } from "@/i18n/get-dictionary";

export const instant = false;

async function AppShellLoader({ children }: { children: React.ReactNode }) {
  await requireSession();
  const ctx = await getWorkspaceContext();
  const organizations = await auth.api.listOrganizations({
    headers: await headers(),
  });

  return (
    <AppShell
      userName={ctx.user.name || ctx.user.email}
      mode={ctx.mode}
      organizations={(organizations ?? []).map((org) => ({
        id: org.id,
        name: org.name,
        slug: org.slug,
      }))}
      activeOrganizationId={ctx.organizationId}
    >
      {children}
    </AppShell>
  );
}

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const dict = await getDictionary();
  return (
    <Suspense
      fallback={
        <div className="flex min-h-full items-center justify-center text-sm text-muted-foreground">
          {dict.shell.loading}
        </div>
      }
    >
      <AppShellLoader>{children}</AppShellLoader>
    </Suspense>
  );
}
