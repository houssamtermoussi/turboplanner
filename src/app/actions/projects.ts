"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getWorkspaceContext } from "@/lib/workspace";

export async function createProjectAction(formData: FormData) {
  const ctx = await getWorkspaceContext();
  const title = String(formData.get("title") || "").trim();
  const description = String(formData.get("description") || "").trim() || null;

  if (!title) {
    return { error: "Le titre est requis." };
  }

  await prisma.project.create({
    data: {
      title,
      description,
      createdById: ctx.user.id,
      organizationId: ctx.organizationId,
    },
  });

  revalidatePath(ctx.mode === "personal" ? "/app/personal" : "/app/org/projects");
  return { success: true };
}

export async function deleteProjectAction(projectId: string) {
  const ctx = await getWorkspaceContext();

  const project = await prisma.project.findFirst({
    where:
      ctx.mode === "personal"
        ? {
            id: projectId,
            organizationId: null,
            createdById: ctx.user.id,
          }
        : {
            id: projectId,
            organizationId: ctx.organizationId!,
          },
  });

  if (!project) {
    return { error: "Projet introuvable." };
  }

  if (ctx.mode === "organization" && !ctx.isAdmin && project.createdById !== ctx.user.id) {
    return { error: "Permission refusée." };
  }

  await prisma.project.delete({ where: { id: projectId } });
  revalidatePath(ctx.mode === "personal" ? "/app/personal" : "/app/org/projects");
  return { success: true };
}
