"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { requireSession, slugify } from "@/lib/workspace";

export async function createOrganizationAction(formData: FormData) {
  await requireSession();
  const name = String(formData.get("name") || "").trim();
  if (!name) {
    throw new Error("Le nom de l'entreprise est requis.");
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

  revalidatePath("/app");
}

export async function setActiveOrganizationAction(organizationId: string | null) {
  await requireSession();

  await auth.api.setActiveOrganization({
    body: {
      organizationId,
    },
    headers: await headers(),
  });

  revalidatePath("/app");
}

export async function inviteMemberAction(formData: FormData) {
  await requireSession();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const role = String(formData.get("role") || "member");

  if (!email) {
    throw new Error("L'email est requis.");
  }

  await auth.api.createInvitation({
    body: {
      email,
      role: role as "member" | "admin" | "owner",
    },
    headers: await headers(),
  });

  revalidatePath("/app/org/members");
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
      error:
        error instanceof Error
          ? error.message
          : "Impossible d'accepter l'invitation.",
    };
  }

  revalidatePath("/app");
  redirect("/app/org/dashboard");
}
