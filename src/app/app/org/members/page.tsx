export const instant = false;

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getWorkspaceContext } from "@/lib/workspace";
import { Badge, Card } from "@/components/ui";
import { InviteMemberForm } from "@/components/invite-member-form";

export default async function OrgMembersPage() {
  const ctx = await getWorkspaceContext();
  if (ctx.mode !== "organization" || !ctx.organizationId) {
    redirect("/app/org");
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
        <h1 className="font-serif text-3xl tracking-tight">Équipe</h1>
        <p className="mt-2 text-muted-foreground">
          {ctx.organization?.name} — membres et invitations.
        </p>
      </div>

      {ctx.isAdmin && (
        <Card className="p-5">
          <h2 className="text-lg font-medium">Inviter un employé</h2>
          <InviteMemberForm />
        </Card>
      )}

      <section className="space-y-3">
        <h2 className="text-lg font-medium">Membres</h2>
        <ul className="space-y-3">
          {members.map((member) => (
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
              <Badge>{member.role}</Badge>
            </li>
          ))}
        </ul>
      </section>

      {ctx.isAdmin && (
        <section className="space-y-3">
          <h2 className="text-lg font-medium">Invitations en attente</h2>
          {invitations.length === 0 ? (
            <p className="text-sm text-muted-foreground">Aucune invitation.</p>
          ) : (
            <ul className="space-y-3">
              {invitations.map((invitation) => (
                <li
                  key={invitation.id}
                  className="rounded-lg border border-border bg-card p-4"
                >
                  <p className="font-medium">{invitation.email}</p>
                  <p className="text-sm text-muted-foreground">
                    Rôle {invitation.role || "member"} · expire le{" "}
                    {invitation.expiresAt.toLocaleDateString("fr-FR")}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
