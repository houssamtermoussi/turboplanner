export const instant = false;

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getWorkspaceContext } from "@/lib/workspace";
import { Badge, Card } from "@/components/ui";
import { TASK_STATUS_LABELS } from "@/lib/utils";
import { TaskList } from "@/components/task-list";

export default async function OrgDashboardPage() {
  const ctx = await getWorkspaceContext();
  if (ctx.mode !== "organization" || !ctx.organizationId) {
    redirect("/app/org");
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
      task.assignee?.name ||
      task.assignee?.email ||
      "Non assigné";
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

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
      <div>
        <h1 className="font-serif text-3xl tracking-tight">Dashboard équipe</h1>
        <p className="mt-2 text-muted-foreground">
          Suivi des tâches de {ctx.organization?.name}
          {ctx.isAdmin ? " (vue manager)" : " (vos tâches)"}.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {(["TODO", "IN_PROGRESS", "DONE"] as const).map((status) => (
          <Card key={status} className="p-5">
            <p className="text-sm text-muted-foreground">
              {TASK_STATUS_LABELS[status]}
            </p>
            <p className="mt-2 text-3xl font-semibold">{byStatus[status].length}</p>
          </Card>
        ))}
      </div>

      {ctx.isAdmin && (
        <section className="space-y-3">
          <h2 className="text-lg font-medium">Par employé</h2>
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
            <h2 className="text-lg font-medium">{TASK_STATUS_LABELS[status]}</h2>
            <TaskList tasks={byStatus[status]} showAssignee={ctx.isAdmin} />
          </div>
        ))}
      </section>
    </div>
  );
}
