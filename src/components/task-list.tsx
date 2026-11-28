"use client";

import { updateTaskStatusAction, deleteTaskAction } from "@/app/actions/tasks";
import { Badge, Button, Select } from "@/components/ui";
import { TASK_STATUS_LABELS } from "@/lib/utils";

type TaskItem = {
  id: string;
  title: string;
  description: string | null;
  status: "TODO" | "IN_PROGRESS" | "DONE";
  dueDate: Date | string | null;
  assignee?: { id: string; name: string | null; email: string } | null;
  project?: { id: string; title: string } | null;
};

export function TaskList({
  tasks,
  showAssignee = false,
}: {
  tasks: TaskItem[];
  showAssignee?: boolean;
}) {
  if (tasks.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">Aucune tâche pour le moment.</p>
    );
  }

  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <li
          key={task.id}
          className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-medium">{task.title}</p>
              <Badge status={task.status}>{TASK_STATUS_LABELS[task.status]}</Badge>
            </div>
            {task.description && (
              <p className="mt-1 text-sm text-muted-foreground">{task.description}</p>
            )}
            <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted-foreground">
              {task.project && <span>Projet : {task.project.title}</span>}
              {showAssignee && (
                <span>
                  Assigné : {task.assignee?.name || task.assignee?.email || "—"}
                </span>
              )}
              {task.dueDate && (
                <span>
                  Échéance :{" "}
                  {new Date(task.dueDate).toLocaleDateString("fr-FR")}
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Select
              className="w-auto"
              defaultValue={task.status}
              onChange={async (e) => {
                await updateTaskStatusAction(
                  task.id,
                  e.target.value as "TODO" | "IN_PROGRESS" | "DONE",
                );
              }}
            >
              <option value="TODO">À faire</option>
              <option value="IN_PROGRESS">En cours</option>
              <option value="DONE">Terminé</option>
            </Select>
            <Button
              variant="ghost"
              type="button"
              onClick={async () => {
                await deleteTaskAction(task.id);
              }}
            >
              Supprimer
            </Button>
          </div>
        </li>
      ))}
    </ul>
  );
}
