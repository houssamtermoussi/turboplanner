export const instant = false;

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getWorkspaceContext } from "@/lib/workspace";
import { Badge, Card } from "@/components/ui";
import { TaskList } from "@/components/task-list";
import { getDictionary, resolveLocale } from "@/i18n/get-dictionary";
import { localizedPath } from "@/i18n/config";
import { interpolate } from "@/i18n/interpolate";

export default async function OrgDashboardPage() {
  const locale = await resolveLocale();
  const dict = await getDictionary(locale);
  const ctx = await getWorkspaceContext();
  if (ctx.mode !== "organization" || !ctx.organizationId) {
    redirect(localizedPath(locale, "/app/org"));
  }

  const tasks = await prisma.task.findMany({
    where: ctx.isAdmin
      ? { organizationId: ctx.organizationId }
      : {
          organizationId: ctx.organizationId,
          OR: [{ assigneeId: ctx.user.id }, { createdById: ctx.user.id }],
        },
    include: {
      project: { select: { id: true, title: true } },
      assignee: { select: { id: true, name: true, email: true } },
    },
    orderBy: { updatedAt: "desc" },
  });

  const byStatus = {
    TODO: tasks.filter((t) => t.status === "TODO"),
    IN_PROGRESS: tasks.filter((t) => t.status === "IN_PROGRESS"),
    DONE: tasks.filter((t) => t.status === "DONE"),
  };

  const byAssignee = new Map<
    string,
    {
      label: string;
      counts: { TODO: number; IN_PROGRESS: number; DONE: number };
      tasks: typeof tasks;
    }
  >();

  for (const task of tasks) {
    const key = task.assigneeId || "unassigned";
    const label =
      task.assignee?.name || task.assignee?.email || dict.dashboard.unassigned;
    if (!byAssignee.has(key)) {
      byAssignee.set(key, {
        label,
        counts: { TODO: 0, IN_PROGRESS: 0, DONE: 0 },
        tasks: [],
      });
    }
    const bucket = byAssignee.get(key)!;
    bucket.counts[task.status] += 1;
    bucket.tasks.push(task);
  }

  const orgName = ctx.organization?.name ?? "";

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
      <div>
        <h1 className="font-serif text-3xl tracking-tight">{dict.dashboard.title}</h1>
        <p className="mt-2 text-muted-foreground">
          {interpolate(
            ctx.isAdmin
              ? dict.dashboard.subtitleManager
              : dict.dashboard.subtitleMember,
            { name: orgName },
          )}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {(["TODO", "IN_PROGRESS", "DONE"] as const).map((status) => (
          <Card key={status} className="p-5">
            <p className="text-sm text-muted-foreground">{dict.statuses[status]}</p>
            <p className="mt-2 text-3xl font-semibold">{byStatus[status].length}</p>
          </Card>
        ))}
      </div>

      {ctx.isAdmin && (
        <section className="space-y-3">
          <h2 className="text-lg font-medium">{dict.dashboard.byEmployee}</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {[...byAssignee.values()].map((bucket) => (
              <Card key={bucket.label} className="p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium">{bucket.label}</p>
                  <div className="flex gap-2">
                    <Badge status="TODO">{bucket.counts.TODO}</Badge>
                    <Badge status="IN_PROGRESS">{bucket.counts.IN_PROGRESS}</Badge>
                    <Badge status="DONE">{bucket.counts.DONE}</Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

      <section className="space-y-6">
        {(["TODO", "IN_PROGRESS", "DONE"] as const).map((status) => (
          <div key={status} className="space-y-3">
            <h2 className="text-lg font-medium">{dict.statuses[status]}</h2>
            <TaskList tasks={byStatus[status]} showAssignee={ctx.isAdmin} />
          </div>
        ))}
      </section>
    </div>
  );
}
