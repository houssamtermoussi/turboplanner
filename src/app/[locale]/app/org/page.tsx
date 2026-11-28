export const instant = false;

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { requireSession } from "@/lib/workspace";
import { Card, Button } from "@/components/ui";
import {
  acceptInvitationAction,
  setActiveOrganizationAction,
} from "@/app/actions/org";
import { CreateOrgForm } from "@/components/create-org-form";
import { prisma } from "@/lib/prisma";
import { getDictionary, resolveLocale } from "@/i18n/get-dictionary";
import { localizedPath } from "@/i18n/config";
import { interpolate } from "@/i18n/interpolate";

export default async function OrganizationsPage() {
  const locale = await resolveLocale();
  const dict = await getDictionary(locale);
  const session = await requireSession();
  const organizations = await auth.api.listOrganizations({
    headers: await headers(),
  });

  const invitations = await prisma.invitation.findMany({
    where: {
      email: session.user.email,
      status: "pending",
      expiresAt: { gt: new Date() },
    },
    include: {
      organization: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
      <div>
        <h1 className="font-serif text-3xl tracking-tight">{dict.org.title}</h1>
        <p className="mt-2 text-muted-foreground">{dict.org.subtitle}</p>
      </div>

      <Card className="p-5">
        <h2 className="text-lg font-medium">{dict.org.createCompany}</h2>
        <CreateOrgForm />
      </Card>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">{dict.org.myOrgs}</h2>
        {(organizations ?? []).length === 0 ? (
          <p className="text-sm text-muted-foreground">{dict.org.noOrgs}</p>
        ) : (
          <ul className="space-y-3">
            {(organizations ?? []).map((org) => (
              <li
                key={org.id}
                className="flex items-center justify-between rounded-lg border border-border bg-card p-4"
              >
                <div>
                  <p className="font-medium">{org.name}</p>
                  <p className="text-sm text-muted-foreground">/{org.slug}</p>
                </div>
                <form
                  action={async () => {
                    "use server";
                    await setActiveOrganizationAction(org.id);
                    redirect(localizedPath(locale, "/app/org/dashboard"));
                  }}
                >
                  <Button type="submit" variant="secondary">
                    {dict.org.activate}
                  </Button>
                </form>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">{dict.org.invitations}</h2>
        {invitations.length === 0 ? (
          <p className="text-sm text-muted-foreground">{dict.org.noInvitations}</p>
        ) : (
          <ul className="space-y-3">
            {invitations.map((invitation) => {
              const roleKey = (invitation.role || "member") as
                | "member"
                | "admin"
                | "owner";
              const roleLabel = dict.roles[roleKey] ?? roleKey;
              return (
                <li
                  key={invitation.id}
                  className="flex items-center justify-between rounded-lg border border-border bg-card p-4"
                >
                  <div>
                    <p className="font-medium">{invitation.organization.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {interpolate(dict.org.roleLabel, { role: roleLabel })}
                    </p>
                  </div>
                  <form
                    action={async () => {
                      "use server";
                      await acceptInvitationAction(invitation.id);
                    }}
                  >
                    <Button type="submit">{dict.org.accept}</Button>
                  </form>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
