"use client";

import { useState } from "react";
import { createProjectAction } from "@/app/actions/projects";
import { Button, Input, Label, Textarea } from "@/components/ui";

export function CreateProjectForm() {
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
          setError(result.error);
          return;
        }
        e.currentTarget.reset();
      }}
    >
      <div>
        <Label htmlFor="title">Nouveau projet</Label>
        <Input id="title" name="title" placeholder="Ex. Lancement produit" required />
      </div>
      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" rows={2} />
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button type="submit" disabled={pending}>
        {pending ? "Création…" : "Créer le projet"}
      </Button>
    </form>
  );
}
