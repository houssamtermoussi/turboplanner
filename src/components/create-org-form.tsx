"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createOrganizationAction } from "@/app/actions/org";
import { Button, Input, Label } from "@/components/ui";

export function CreateOrgForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  return (
    <form
      className="mt-4 space-y-3"
      onSubmit={async (e) => {
        e.preventDefault();
        setPending(true);
        setError(null);
        try {
          await createOrganizationAction(new FormData(e.currentTarget));
          router.push("/app/org/dashboard");
          router.refresh();
        } catch (err) {
          if (
            err &&
            typeof err === "object" &&
            "digest" in err &&
            String((err as { digest?: string }).digest).includes("NEXT_REDIRECT")
          ) {
            throw err;
          }
          setError(err instanceof Error ? err.message : "Création impossible.");
          setPending(false);
        }
      }}
    >
      <div>
        <Label htmlFor="name">Nom de l&apos;entreprise</Label>
        <Input id="name" name="name" required placeholder="Ex. Acme SAS" />
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button type="submit" disabled={pending}>
        {pending ? "Création…" : "Créer l'organisation"}
      </Button>
    </form>
  );
}
