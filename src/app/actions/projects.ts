"use server";

import { prisma } from "@/lib/prisma";
import { getWorkspaceContext } from "@/lib/workspace";
import { revalidateLocalizedPaths } from "@/i18n/paths";
import type { ErrorCode } from "@/i18n/errors";

export async function createProjectAction(formData: FormData) {
  const ctx = await getWorkspaceContext();
  const title = String(formData.get("title") || "").trim();
  const description = String(formData.get("description") || "").trim() || null;

  if (!title) {
    return { error: "titleRequired" as ErrorCode };
  }

  await prisma.project.create({
    data: {
      title,
      description,
      createdById: ctx.user.id,
      organizationId: ctx.organizationId,
    },
  });

  revalidateLocalizedPaths(
    ctx.mode === "personal" ? "/app/personal" : "/app/org/projects",
  );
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
    return { error: "projectNotFound" as ErrorCode };
  }

  if (ctx.mode === "organization" && !ctx.isAdmin && project.createdById !== ctx.user.id) {
    return { error: "permissionDenied" as ErrorCode };
  }

  await prisma.project.delete({ where: { id: projectId } });
  revalidateLocalizedPaths(
    ctx.mode === "personal" ? "/app/personal" : "/app/org/projects",
  );
  return { success: true };
}
