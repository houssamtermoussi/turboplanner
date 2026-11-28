"use client";

import { updateTaskStatusAction, deleteTaskAction } from "@/app/actions/tasks";
import { Badge, Button, Select } from "@/components/ui";
import { useDictionary } from "@/i18n/dictionary-provider";
import { interpolate } from "@/i18n/interpolate";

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
  const { dict, formatDate } = useDictionary();

  if (tasks.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">{dict.tasks.empty}</p>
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
              <Badge status={task.status}>{dict.statuses[task.status]}</Badge>
            </div>
            {task.description && (
              <p className="mt-1 text-sm text-muted-foreground">{task.description}</p>
            )}
            <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted-foreground">
              {task.project && (
                <span>
                  {interpolate(dict.tasks.projectLabel, {
                    title: task.project.title,
                  })}
                </span>
              )}
              {showAssignee && (
                <span>
                  {interpolate(dict.tasks.assigneeLabel, {
                    name: task.assignee?.name || task.assignee?.email || "—",
                  })}
                </span>
              )}
              {task.dueDate && (
                <span>
                  {interpolate(dict.tasks.dueLabel, {
                    date: formatDate(task.dueDate),
                  })}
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
              <option value="TODO">{dict.statuses.TODO}</option>
              <option value="IN_PROGRESS">{dict.statuses.IN_PROGRESS}</option>
              <option value="DONE">{dict.statuses.DONE}</option>
            </Select>
            <Button
              variant="ghost"
              type="button"
              onClick={async () => {
                await deleteTaskAction(task.id);
              }}
            >
              {dict.common.delete}
            </Button>
          </div>
        </li>
      ))}
    </ul>
  );
}
