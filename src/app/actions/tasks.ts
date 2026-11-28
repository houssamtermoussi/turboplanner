"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getWorkspaceContext } from "@/lib/workspace";
import type { TaskStatus } from "@/generated/prisma/enums";

function revalidateTaskPaths(mode: "personal" | "organization") {
  if (mode === "personal") {
    revalidatePath("/app/personal");
  } else {
    revalidatePath("/app/org/projects");
    revalidatePath("/app/org/dashboard");
  }
}

export async function createTaskAction(formData: FormData) {
  const ctx = await getWorkspaceContext();
  const title = String(formData.get("title") || "").trim();
  const description = String(formData.get("description") || "").trim() || null;
  const projectId = String(formData.get("projectId") || "").trim() || null;
  const assigneeIdRaw = String(formData.get("assigneeId") || "").trim();
  const dueDateRaw = String(formData.get("dueDate") || "").trim();

  if (!title) {
    return { error: "Le titre est requis." };
  }

  let assigneeId: string | null = null;
  if (ctx.mode === "organization") {
    assigneeId = assigneeIdRaw || ctx.user.id;
    if (assigneeId) {
      const member = await prisma.member.findFirst({
        where: {
          organizationId: ctx.organizationId!,
          userId: assigneeId,
        },
      });
      if (!member) {
        return { error: "L'assigné doit être membre de l'organisation." };
      }
    }
  }

  if (projectId) {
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
  }

  await prisma.task.create({
    data: {
      title,
      description,
      projectId,
      createdById: ctx.user.id,
      organizationId: ctx.organizationId,
      assigneeId,
      dueDate: dueDateRaw ? new Date(dueDateRaw) : null,
    },
  });

  revalidateTaskPaths(ctx.mode);
  return { success: true };
}

export async function updateTaskStatusAction(taskId: string, status: TaskStatus) {
  const ctx = await getWorkspaceContext();

  const task = await prisma.task.findFirst({
    where:
      ctx.mode === "personal"
        ? {
            id: taskId,
            organizationId: null,
            createdById: ctx.user.id,
          }
        : {
            id: taskId,
            organizationId: ctx.organizationId!,
          },
  });

  if (!task) {
    return { error: "Tâche introuvable." };
  }

  if (
    ctx.mode === "organization" &&
    !ctx.isAdmin &&
    task.assigneeId !== ctx.user.id &&
    task.createdById !== ctx.user.id
  ) {
    return { error: "Permission refusée." };
  }

  await prisma.task.update({
    where: { id: taskId },
    data: { status },
  });

  revalidateTaskPaths(ctx.mode);
  return { success: true };
}

export async function deleteTaskAction(taskId: string) {
  const ctx = await getWorkspaceContext();

  const task = await prisma.task.findFirst({
    where:
      ctx.mode === "personal"
        ? {
            id: taskId,
            organizationId: null,
            createdById: ctx.user.id,
          }
        : {
            id: taskId,
            organizationId: ctx.organizationId!,
          },
  });

  if (!task) {
    return { error: "Tâche introuvable." };
  }

  if (
    ctx.mode === "organization" &&
    !ctx.isAdmin &&
    task.createdById !== ctx.user.id
  ) {
    return { error: "Permission refusée." };
  }

  await prisma.task.delete({ where: { id: taskId } });
  revalidateTaskPaths(ctx.mode);
  return { success: true };
}
