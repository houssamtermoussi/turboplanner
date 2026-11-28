"use client";

import { useState } from "react";
import { createProjectAction } from "@/app/actions/projects";
import { Button, Input, Label, Textarea } from "@/components/ui";
import { useDictionary } from "@/i18n/dictionary-provider";

export function CreateProjectForm() {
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
        const result = await createProjectAction(formData);
        setPending(false);
        if (result?.error) {
          setError(dict.errors[result.error] ?? result.error);
          return;
        }
        e.currentTarget.reset();
      }}
    >
      <div>
        <Label htmlFor="title">{dict.forms.project.title}</Label>
        <Input
          id="title"
          name="title"
          placeholder={dict.forms.project.placeholder}
          required
        />
      </div>
      <div>
        <Label htmlFor="description">{dict.common.description}</Label>
        <Textarea id="description" name="description" rows={2} />
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button type="submit" disabled={pending}>
        {pending ? dict.common.creating : dict.forms.project.submit}
      </Button>
    </form>
  );
}
