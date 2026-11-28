"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Button, Card, Input, Label } from "@/components/ui";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { useDictionary } from "@/i18n/dictionary-provider";
import { localizedPath } from "@/i18n/config";

export default function SignupPage() {
  const router = useRouter();
  const { locale, dict } = useDictionary();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const password = String(form.get("password") || "");

    const { error: signUpError } = await authClient.signUp.email({
      name,
      email,
      password,
    });

    setLoading(false);
    if (signUpError) {
      setError(signUpError.message || dict.errors.signupFailed);
      return;
    }
    router.push(localizedPath(locale, "/app"));
    router.refresh();
  }

  return (
    <div className="relative flex flex-1 items-center justify-center px-4 py-16">
      <div className="absolute top-4 end-4 flex items-center gap-2">
        <LanguageSwitcher variant="compact" />
        <ThemeSwitcher variant="compact" />
      </div>
      <Card className="w-full max-w-md p-8">
        <h1 className="font-serif text-3xl tracking-tight">{dict.auth.signup.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{dict.auth.signup.subtitle}</p>
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <Label htmlFor="name">{dict.common.name}</Label>
            <Input id="name" name="name" required autoComplete="name" />
          </div>
          <div>
            <Label htmlFor="email">{dict.common.email}</Label>
            <Input id="email" name="email" type="email" required autoComplete="email" />
          </div>
          <div>
            <Label htmlFor="password">{dict.common.password}</Label>
            <Input
              id="password"
              name="password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
            />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? dict.auth.signup.loading : dict.auth.signup.submit}
          </Button>
        </form>
        <p className="mt-4 text-sm text-muted-foreground">
          {dict.auth.signup.hasAccount}{" "}
          <Link
            href={localizedPath(locale, "/login")}
            className="text-foreground underline"
          >
            {dict.auth.signup.login}
          </Link>
        </p>
      </Card>
    </div>
  );
}
