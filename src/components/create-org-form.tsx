"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createOrganizationAction } from "@/app/actions/org";
import { Button, Input, Label } from "@/components/ui";
import { useDictionary } from "@/i18n/dictionary-provider";
import { localizedPath } from "@/i18n/config";

export function CreateOrgForm() {
  const router = useRouter();
  const { locale, dict } = useDictionary();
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
          const result = await createOrganizationAction(new FormData(e.currentTarget));
          if (result?.error) {
            setError(dict.errors[result.error] ?? result.error);
            setPending(false);
            return;
          }
          router.push(localizedPath(locale, "/app/org/dashboard"));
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
          setError(err instanceof Error ? err.message : dict.errors.createFailed);
          setPending(false);
        }
      }}
    >
      <div>
        <Label htmlFor="name">{dict.forms.org.name}</Label>
        <Input
          id="name"
          name="name"
          required
          placeholder={dict.forms.org.placeholder}
        />
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button type="submit" disabled={pending}>
        {pending ? dict.common.creating : dict.forms.org.submit}
      </Button>
    </form>
  );
}
