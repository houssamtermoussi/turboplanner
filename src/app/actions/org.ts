"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { requireSession, slugify } from "@/lib/workspace";
import { getRequestLocale, revalidateLocalizedPaths } from "@/i18n/paths";
import { localizedPath } from "@/i18n/config";
import type { ErrorCode } from "@/i18n/errors";

export async function createOrganizationAction(formData: FormData) {
  await requireSession();
  const name = String(formData.get("name") || "").trim();
  if (!name) {
    return { error: "companyNameRequired" as ErrorCode };
  }

  const baseSlug = slugify(name) || `org-${Date.now()}`;
  const slug = `${baseSlug}-${Math.random().toString(36).slice(2, 6)}`;

  await auth.api.createOrganization({
    body: {
      name,
      slug,
    },
    headers: await headers(),
  });

  revalidateLocalizedPaths("/app");
  return { success: true };
}

export async function setActiveOrganizationAction(organizationId: string | null) {
  await requireSession();

  await auth.api.setActiveOrganization({
    body: {
      organizationId,
    },
    headers: await headers(),
  });

  revalidateLocalizedPaths("/app");
}

export async function inviteMemberAction(formData: FormData) {
  await requireSession();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const role = String(formData.get("role") || "member");

  if (!email) {
    return { error: "emailRequired" as ErrorCode };
  }

  await auth.api.createInvitation({
    body: {
      email,
      role: role as "member" | "admin" | "owner",
    },
    headers: await headers(),
  });

  revalidateLocalizedPaths("/app/org/members");
  return { success: true };
}

export async function acceptInvitationAction(invitationId: string) {
  await requireSession();

  try {
    await auth.api.acceptInvitation({
      body: { invitationId },
      headers: await headers(),
    });
  } catch (error) {
    return {
      error: "acceptInviteFailed" as ErrorCode,
      message: error instanceof Error ? error.message : undefined,
    };
  }

  revalidateLocalizedPaths("/app");
  const locale = await getRequestLocale();
  redirect(localizedPath(locale, "/app/org/dashboard"));
}
