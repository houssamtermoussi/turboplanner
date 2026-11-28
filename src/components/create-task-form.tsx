"use client";

import { useState } from "react";
import { createTaskAction } from "@/app/actions/tasks";
import { Button, Input, Label, Select, Textarea } from "@/components/ui";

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
          setError(result.error);
          return;
        }
        e.currentTarget.reset();
      }}
    >
      <div>
        <Label htmlFor="task-title">Nouvelle tâche</Label>
        <Input id="task-title" name="title" required placeholder="Ex. Préparer le brief" />
      </div>
      <div>
        <Label htmlFor="task-description">Description</Label>
        <Textarea id="task-description" name="description" rows={2} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <Label htmlFor="projectId">Projet</Label>
          <Select id="projectId" name="projectId" defaultValue="">
            <option value="">Sans projet</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.title}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="dueDate">Échéance</Label>
          <Input id="dueDate" name="dueDate" type="date" />
        </div>
      </div>
      {showAssignee && (
        <div>
          <Label htmlFor="assigneeId">Assigné à</Label>
          <Select id="assigneeId" name="assigneeId" defaultValue="">
            <option value="">Moi-même</option>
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
        {pending ? "Création…" : "Ajouter la tâche"}
      </Button>
    </form>
  );
}
