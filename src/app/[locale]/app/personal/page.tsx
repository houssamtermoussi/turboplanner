export const instant = false;

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getWorkspaceContext } from "@/lib/workspace";
import { Card } from "@/components/ui";
import { CreateProjectForm } from "@/components/create-project-form";
import { CreateTaskForm } from "@/components/create-task-form";
import { TaskList } from "@/components/task-list";
import { deleteProjectAction } from "@/app/actions/projects";
import { Button } from "@/components/ui";
import { getDictionary, resolveLocale } from "@/i18n/get-dictionary";
import { localizedPath } from "@/i18n/config";

export default async function PersonalPage() {
  const locale = await resolveLocale();
  const dict = await getDictionary(locale);
  const ctx = await getWorkspaceContext();
  if (ctx.mode !== "personal") {
    redirect(localizedPath(locale, "/app/org/dashboard"));
  }

  const [projects, tasks] = await Promise.all([
    prisma.project.findMany({
      where: {
        organizationId: null,
        createdById: ctx.user.id,
      },
      orderBy: { updatedAt: "desc" },
    }),
    prisma.task.findMany({
      where: {
        organizationId: null,
        createdById: ctx.user.id,
      },
      include: {
        project: { select: { id: true, title: true } },
      },
      orderBy: { updatedAt: "desc" },
    }),
  ]);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <div>
        <h1 className="font-serif text-3xl tracking-tight">{dict.personal.title}</h1>
        <p className="mt-2 text-muted-foreground">{dict.personal.subtitle}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-5">
          <CreateProjectForm />
        </Card>
        <Card className="p-5">
          <CreateTaskForm projects={projects} />
        </Card>
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">{dict.common.projects}</h2>
        {projects.length === 0 ? (
          <p className="text-sm text-muted-foreground">{dict.personal.noProjects}</p>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {projects.map((project) => (
              <li key={project.id} className="rounded-lg border border-border bg-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{project.title}</p>
                    {project.description && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        {project.description}
                      </p>
                    )}
                  </div>
                  <form
                    action={async () => {
                      "use server";
                      await deleteProjectAction(project.id);
                    }}
                  >
                    <Button variant="ghost" type="submit">
                      {dict.common.delete}
                    </Button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">{dict.common.tasks}</h2>
        <TaskList tasks={tasks} />
      </section>
    </div>
  );
}
