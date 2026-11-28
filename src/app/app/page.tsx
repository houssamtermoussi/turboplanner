export const instant = false;

import { redirect } from "next/navigation";
import { getWorkspaceContext } from "@/lib/workspace";

export default async function AppHomePage() {
  const ctx = await getWorkspaceContext();
  redirect(ctx.mode === "personal" ? "/app/personal" : "/app/org/dashboard");
}
