"use client";

import { useState } from "react";
import { inviteMemberAction } from "@/app/actions/org";
import { Button, Input, Label, Select } from "@/components/ui";
import { useDictionary } from "@/i18n/dictionary-provider";

export function InviteMemberForm() {
  const { dict } = useDictionary();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [pending, setPending] = useState(false);

  return (
    <form
      className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto_auto] sm:items-end"
      onSubmit={async (e) => {
        e.preventDefault();
        setPending(true);
        setError(null);
        setSuccess(false);
        try {
          const result = await inviteMemberAction(new FormData(e.currentTarget));
          if (result?.error) {
            setError(dict.errors[result.error] ?? result.error);
            return;
          }
          setSuccess(true);
          e.currentTarget.reset();
        } catch (err) {
          setError(err instanceof Error ? err.message : dict.errors.inviteFailed);
        } finally {
          setPending(false);
        }
      }}
    >
      <div>
        <Label htmlFor="email">{dict.common.email}</Label>
        <Input id="email" name="email" type="email" required />
      </div>
      <div>
        <Label htmlFor="role">{dict.common.role}</Label>
        <Select id="role" name="role" defaultValue="member">
          <option value="member">{dict.roles.member}</option>
          <option value="admin">{dict.roles.admin}</option>
        </Select>
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "…" : dict.forms.invite.submit}
      </Button>
      {error && (
        <p className="text-sm text-destructive sm:col-span-3">{error}</p>
      )}
      {success && (
        <p className="text-sm text-muted-foreground sm:col-span-3">
          {dict.forms.invite.success}
        </p>
      )}
    </form>
  );
}
