import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getRequestLocale } from "@/i18n/paths";
import { localizedPath } from "@/i18n/config";

export type WorkspaceMode = "personal" | "organization";

export type WorkspaceContext = {
  user: {
    id: string;
    name: string;
    email: string;
    image?: string | null;
  };
  mode: WorkspaceMode;
  organizationId: string | null;
  organization: {
    id: string;
    name: string;
    slug: string;
  } | null;
  role: string | null;
  isAdmin: boolean;
};

export async function requireSession() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    const locale = await getRequestLocale();
    redirect(localizedPath(locale, "/login"));
  }

  return session;
}

export async function getWorkspaceContext(): Promise<WorkspaceContext> {
  const session = await requireSession();
  const organizationId = session.session.activeOrganizationId ?? null;

  if (!organizationId) {
    return {
      user: {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
        image: session.user.image,
      },
      mode: "personal",
      organizationId: null,
      organization: null,
      role: null,
      isAdmin: false,
    };
  }

  const member = await prisma.member.findFirst({
    where: {
      organizationId,
      userId: session.user.id,
    },
    include: {
      organization: true,
    },
  });

  if (!member) {
    return {
      user: {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
        image: session.user.image,
      },
      mode: "personal",
      organizationId: null,
      organization: null,
      role: null,
      isAdmin: false,
    };
  }

  const role = member.role;
  const isAdmin = role === "owner" || role === "admin";

  return {
    user: {
      id: session.user.id,
      name: session.user.name,
      email: session.user.email,
      image: session.user.image,
    },
    mode: "organization",
    organizationId,
    organization: {
      id: member.organization.id,
      name: member.organization.name,
      slug: member.organization.slug,
    },
    role,
    isAdmin,
  };
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
    .slice(0, 48);
}
