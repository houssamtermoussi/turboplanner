"use server";

import { prisma } from "@/lib/prisma";
import { getWorkspaceContext } from "@/lib/workspace";
import type { TaskStatus } from "@/generated/prisma/enums";
import { revalidateLocalizedPaths } from "@/i18n/paths";
import type { ErrorCode } from "@/i18n/errors";

function revalidateTaskPaths(mode: "personal" | "organization") {
  if (mode === "personal") {
    revalidateLocalizedPaths("/app/personal");
  } else {
    revalidateLocalizedPaths("/app/org/projects", "/app/org/dashboard");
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
    return { error: "titleRequired" as ErrorCode };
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
        return { error: "assigneeMustBeMember" as ErrorCode };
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
      return { error: "projectNotFound" as ErrorCode };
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
    return { error: "taskNotFound" as ErrorCode };
  }

  if (
    ctx.mode === "organization" &&
    !ctx.isAdmin &&
    task.assigneeId !== ctx.user.id &&
    task.createdById !== ctx.user.id
  ) {
    return { error: "permissionDenied" as ErrorCode };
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
    return { error: "taskNotFound" as ErrorCode };
  }

  if (
    ctx.mode === "organization" &&
    !ctx.isAdmin &&
    task.createdById !== ctx.user.id
  ) {
    return { error: "permissionDenied" as ErrorCode };
  }

  await prisma.task.delete({ where: { id: taskId } });
  revalidateTaskPaths(ctx.mode);
  return { success: true };
}
