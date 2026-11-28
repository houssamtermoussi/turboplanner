"use client";

import { useState } from "react";
import { createTaskAction } from "@/app/actions/tasks";
import { Button, Input, Label, Select, Textarea } from "@/components/ui";
import { useDictionary } from "@/i18n/dictionary-provider";

type ProjectOption = { id: string; title: string };
type MemberOption = { id: string; name: string | null; email: string };

export function CreateTaskForm({
  projects,
  members = [],
  showAssignee = false,
}: {
  projects: ProjectOption[];
  members?: MemberOption[];
  showAssignee?: boolean;
}) {
  const { dict } = useDictionary();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  return (
    <form
      className="space-y-3"
      onSubmit={async (e) => {
        e.preventDefault();
        setPending(true);
        setError(null);
        const formData = new FormData(e.currentTarget);
        const result = await createTaskAction(formData);
        setPending(false);
        if (result?.error) {
          setError(dict.errors[result.error] ?? result.error);
          return;
        }
        e.currentTarget.reset();
      }}
    >
      <div>
        <Label htmlFor="task-title">{dict.forms.task.title}</Label>
        <Input
          id="task-title"
          name="title"
          required
          placeholder={dict.forms.task.placeholder}
        />
      </div>
      <div>
        <Label htmlFor="task-description">{dict.common.description}</Label>
        <Textarea id="task-description" name="description" rows={2} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <Label htmlFor="projectId">{dict.common.project}</Label>
          <Select id="projectId" name="projectId" defaultValue="">
            <option value="">{dict.forms.task.noProject}</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.title}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="dueDate">{dict.common.dueDate}</Label>
          <Input id="dueDate" name="dueDate" type="date" />
        </div>
      </div>
      {showAssignee && (
        <div>
          <Label htmlFor="assigneeId">{dict.forms.task.assignTo}</Label>
          <Select id="assigneeId" name="assigneeId" defaultValue="">
            <option value="">{dict.forms.task.myself}</option>
            {members.map((member) => (
              <option key={member.id} value={member.id}>
                {member.name || member.email}
              </option>
            ))}
          </Select>
        </div>
      )}
      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button type="submit" disabled={pending}>
        {pending ? dict.common.creating : dict.forms.task.submit}
      </Button>
    </form>
  );
}
