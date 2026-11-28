export const instant = false;

import { redirect } from "next/navigation";
import { getWorkspaceContext } from "@/lib/workspace";
import { resolveLocale } from "@/i18n/get-dictionary";
import { localizedPath } from "@/i18n/config";

export default async function AppHomePage() {
  const locale = await resolveLocale();
  const ctx = await getWorkspaceContext();
  redirect(
    localizedPath(
      locale,
      ctx.mode === "personal" ? "/app/personal" : "/app/org/dashboard",
    ),
  );
}
