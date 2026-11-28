"use client";

import { useState } from "react";
import { inviteMemberAction } from "@/app/actions/org";
import { Button, Input, Label, Select } from "@/components/ui";

export function InviteMemberForm() {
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
          await inviteMemberAction(new FormData(e.currentTarget));
          setSuccess(true);
          e.currentTarget.reset();
        } catch (err) {
          setError(err instanceof Error ? err.message : "Invitation impossible.");
        } finally {
          setPending(false);
        }
      }}
    >
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" required />
      </div>
      <div>
        <Label htmlFor="role">Rôle</Label>
        <Select id="role" name="role" defaultValue="member">
          <option value="member">Employé</option>
          <option value="admin">Admin</option>
        </Select>
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "…" : "Inviter"}
      </Button>
      {error && (
        <p className="text-sm text-destructive sm:col-span-3">{error}</p>
      )}
      {success && (
        <p className="text-sm text-muted-foreground sm:col-span-3">
          Invitation créée. L&apos;employé la verra dans Organisations.
        </p>
      )}
    </form>
  );
}
