export const instant = false;

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getWorkspaceContext } from "@/lib/workspace";
import { Badge, Card } from "@/components/ui";
import { InviteMemberForm } from "@/components/invite-member-form";
import { getDictionary, resolveLocale } from "@/i18n/get-dictionary";
import { localizedPath, localeDateFormats } from "@/i18n/config";
import { interpolate } from "@/i18n/interpolate";

export default async function OrgMembersPage() {
  const locale = await resolveLocale();
  const dict = await getDictionary(locale);
  const ctx = await getWorkspaceContext();
  if (ctx.mode !== "organization" || !ctx.organizationId) {
    redirect(localizedPath(locale, "/app/org"));
  }

  const [members, invitations] = await Promise.all([
    prisma.member.findMany({
      where: { organizationId: ctx.organizationId },
      include: {
        user: { select: { id: true, name: true, email: true } },
      },
      orderBy: { createdAt: "asc" },
    }),
    prisma.invitation.findMany({
      where: {
        organizationId: ctx.organizationId,
        status: "pending",
      },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
      <div>
        <h1 className="font-serif text-3xl tracking-tight">{dict.members.title}</h1>
        <p className="mt-2 text-muted-foreground">
          {interpolate(dict.members.subtitle, {
            name: ctx.organization?.name ?? "",
          })}
        </p>
      </div>

      {ctx.isAdmin && (
        <Card className="p-5">
          <h2 className="text-lg font-medium">{dict.members.inviteTitle}</h2>
          <InviteMemberForm />
        </Card>
      )}

      <section className="space-y-3">
        <h2 className="text-lg font-medium">{dict.members.membersTitle}</h2>
        <ul className="space-y-3">
          {members.map((member) => {
            const roleKey = member.role as "member" | "admin" | "owner";
            const roleLabel = dict.roles[roleKey] ?? member.role;
            return (
              <li
                key={member.id}
                className="flex items-center justify-between rounded-lg border border-border bg-card p-4"
              >
                <div>
                  <p className="font-medium">
                    {member.user.name || member.user.email}
                  </p>
                  <p className="text-sm text-muted-foreground">{member.user.email}</p>
                </div>
                <Badge>{roleLabel}</Badge>
              </li>
            );
          })}
        </ul>
      </section>

      {ctx.isAdmin && (
        <section className="space-y-3">
          <h2 className="text-lg font-medium">{dict.members.pendingTitle}</h2>
          {invitations.length === 0 ? (
            <p className="text-sm text-muted-foreground">{dict.members.noInvitations}</p>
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
                    className="rounded-lg border border-border bg-card p-4"
                  >
                    <p className="font-medium">{invitation.email}</p>
                    <p className="text-sm text-muted-foreground">
                      {interpolate(dict.members.pendingMeta, {
                        role: roleLabel,
                        date: invitation.expiresAt.toLocaleDateString(
                          localeDateFormats[locale],
                        ),
                      })}
                    </p>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
