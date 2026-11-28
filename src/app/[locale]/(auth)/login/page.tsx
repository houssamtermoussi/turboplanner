"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";
import { authClient } from "@/lib/auth-client";
import { Button, Card, Input, Label } from "@/components/ui";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { useDictionary } from "@/i18n/dictionary-provider";
import { localizedPath } from "@/i18n/config";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { locale, dict } = useDictionary();
  const next = searchParams.get("next") || localizedPath(locale, "/app");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") || "");
    const password = String(form.get("password") || "");

    const { error: signInError } = await authClient.signIn.email({
      email,
      password,
    });

    setLoading(false);
    if (signInError) {
      setError(signInError.message || dict.errors.loginFailed);
      return;
    }
    router.push(next);
    router.refresh();
  }

  return (
    <Card className="w-full max-w-md p-8">
      <h1 className="font-serif text-3xl tracking-tight">{dict.auth.login.title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{dict.auth.login.subtitle}</p>
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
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
            autoComplete="current-password"
          />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? dict.auth.login.loading : dict.auth.login.submit}
        </Button>
      </form>
      <p className="mt-4 text-sm text-muted-foreground">
        {dict.auth.login.noAccount}{" "}
        <Link
          href={localizedPath(locale, "/signup")}
          className="text-foreground underline"
        >
          {dict.auth.login.createAccount}
        </Link>
      </p>
    </Card>
  );
}

export default function LoginPage() {
  const { dict } = useDictionary();
  return (
    <div className="relative flex flex-1 items-center justify-center px-4 py-16">
      <div className="absolute top-4 end-4 flex items-center gap-2">
        <LanguageSwitcher variant="compact" />
        <ThemeSwitcher variant="compact" />
      </div>
      <Suspense
        fallback={
          <Card className="w-full max-w-md p-8">{dict.common.loading}</Card>
        }
      >
        <LoginForm />
      </Suspense>
    </div>
  );
}
