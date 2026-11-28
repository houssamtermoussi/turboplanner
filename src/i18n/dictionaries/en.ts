import type { Dictionary } from "@/i18n/types";

const en: Dictionary = {
  meta: {
    title: "Turbo Planner",
    description: "Plan your tasks solo or manage your team at work.",
  },
  common: {
    delete: "Delete",
    loading: "Loading…",
    creating: "Creating…",
    email: "Email",
    password: "Password",
    name: "Name",
    role: "Role",
    description: "Description",
    project: "Project",
    projects: "Projects",
    tasks: "Tasks",
    dueDate: "Due date",
    assignee: "Assignee",
  },
  statuses: {
    TODO: "To do",
    IN_PROGRESS: "In progress",
    DONE: "Done",
  },
  roles: {
    member: "Member",
    admin: "Admin",
    owner: "Owner",
  },
  errors: {
    titleRequired: "Title is required.",
    companyNameRequired: "Company name is required.",
    emailRequired: "Email is required.",
    projectNotFound: "Project not found.",
    taskNotFound: "Task not found.",
    permissionDenied: "Permission denied.",
    assigneeMustBeMember: "The assignee must be a member of the organization.",
    acceptInviteFailed: "Unable to accept the invitation.",
    createFailed: "Unable to create.",
    inviteFailed: "Unable to invite.",
    loginFailed: "Unable to sign in.",
    signupFailed: "Unable to sign up.",
  },
  landing: {
    nav: {
      features: "Features",
      plans: "Plans",
      login: "Sign in",
      start: "Get started",
    },
    hero: {
      eyebrow: "From solo to team, without switching tools",
      titleBefore: "Your projects, from idea to ",
      titleItalic: "done",
      titleAfter: ".",
      subtitle:
        "Turbo Planner organizes your tasks when you work alone, then supports your team as it grows: clear statuses, deadlines, assignments, and per-member tracking.",
      ctaCreate: "Create an account",
      ctaPlans: "See plans",
      pricingLine: "Solo {free} · Team at {price} · 1 month free trial.",
      free: "free",
      price: "€5 / month",
    },
    features: {
      eyebrow: "Features",
      titlePlan: "Plan",
      titleAlone: "alone.",
      titleSteer: "Lead",
      titleTeam: "the team.",
      intro:
        "Everything you need to move forward—nothing extra. Start in your personal space, then open an organization the day you’re no longer alone.",
      soloLabel: "Solo",
      teamLabel: "Team",
      items: {
        projects: {
          title: "Projects and tasks",
          description:
            "Group your tasks by project, with no limits, in a space that belongs only to you.",
        },
        statuses: {
          title: "Three statuses, zero ambiguity",
          description:
            "To do, in progress, done: see where everything stands at a glance.",
        },
        deadlines: {
          title: "Visible deadlines",
          description:
            "Add a date to each task to keep the pace and leave nothing behind.",
        },
        org: {
          title: "Organization and invites",
          description:
            "Create your organization and invite colleagues by email in seconds.",
        },
        assign: {
          title: "Clear ownership",
          description:
            "Every task has an owner. No more “I thought you were on it.”",
        },
        dashboard: {
          title: "Team dashboard",
          description:
            "Track overall progress and each member’s load from a single view.",
        },
      },
    },
    plans: {
      eyebrow: "Plans",
      title: "Clear pricing, tailored to how you work.",
      recommended: "Recommended",
      perMonth: "/ month",
      choose: "Choose {name}",
      solo: {
        name: "Solo",
        priceLabel: "Free",
        audience: "For planning on your own",
        features: [
          "Personal workspace",
          "Unlimited projects and tasks",
          "Statuses: to do, in progress, done",
          "Due dates",
        ],
      },
      team: {
        name: "Team",
        audience: "For running an organization",
        trial: "1 month free trial",
        features: [
          "Everything in Solo",
          "Organization and invites",
          "Task assignment",
          "Team dashboard",
          "Per-member tracking",
        ],
      },
    },
    board: {
      project: "Nord Studio · Site redesign",
      progress: "Progress",
      doneCount: "2 / 6 done",
      tomorrow: "Tomorrow",
      dueDec2: "Dec 2",
      dueDec5: "Dec 5",
      dueDec1: "Dec 1",
      tasks: {
        brief: "Write the client brief",
        mockups: "Onboarding mockups",
        payment: "Payment integration",
        review: "Content review",
        kickoff: "Project kick-off",
        stack: "Choose the stack",
      },
    },
    cta: {
      titleBefore: "Ready to go ",
      titleItalic: "turbo",
      titleAfter: "?",
      subtitle: "Create your account and organize your first project in minutes.",
      button: "Create an account",
    },
    footer: {
      tagline: "Plan, ship, deliver.",
    },
    language: "Language",
  },
  theme: {
    label: "Theme",
    light: "Light",
    dark: "Dark",
    system: "System",
  },
  auth: {
    login: {
      title: "Sign in",
      subtitle: "Access your personal or company workspace.",
      submit: "Sign in",
      loading: "Signing in…",
      noAccount: "No account yet?",
      createAccount: "Create an account",
    },
    signup: {
      title: "Create an account",
      subtitle:
        "Start in personal mode, then create your company whenever you’re ready.",
      submit: "Sign up",
      loading: "Creating…",
      hasAccount: "Already have an account?",
      login: "Sign in",
    },
  },
  shell: {
    workspace: "Workspace",
    personal: "Personal",
    myProjects: "My projects",
    dashboard: "Dashboard",
    projects: "Projects",
    team: "Team",
    organizations: "Organizations",
    signOut: "Sign out",
    loading: "Loading workspace…",
  },
  personal: {
    title: "Personal workspace",
    subtitle: "Create projects and track tasks to do, in progress, or done.",
    noProjects: "No projects yet.",
  },
  org: {
    title: "Organizations",
    subtitle: "Create your company group or accept an invitation.",
    createCompany: "Create a company",
    myOrgs: "My organizations",
    noOrgs: "No organizations yet.",
    activate: "Activate",
    invitations: "Invitations received",
    noInvitations: "No pending invitations.",
    roleLabel: "Role: {role}",
    accept: "Accept",
  },
  dashboard: {
    title: "Team dashboard",
    subtitleManager: "Task tracking for {name} (manager view).",
    subtitleMember: "Task tracking for {name} (your tasks).",
    unassigned: "Unassigned",
    byEmployee: "By teammate",
  },
  orgProjects: {
    title: "Company projects",
    subtitle: "Assign tasks to members of {name}.",
    noProjects: "No projects yet.",
  },
  members: {
    title: "Team",
    subtitle: "{name} — members and invitations.",
    inviteTitle: "Invite a teammate",
    membersTitle: "Members",
    pendingTitle: "Pending invitations",
    noInvitations: "No invitations.",
    pendingMeta: "Role {role} · expires {date}",
  },
  forms: {
    project: {
      title: "New project",
      placeholder: "e.g. Product launch",
      submit: "Create project",
    },
    task: {
      title: "New task",
      placeholder: "e.g. Prepare the brief",
      noProject: "No project",
      assignTo: "Assign to",
      myself: "Myself",
      submit: "Add task",
    },
    org: {
      name: "Company name",
      placeholder: "e.g. Acme Inc.",
      submit: "Create organization",
    },
    invite: {
      submit: "Invite",
      success: "Invitation created. They’ll see it under Organizations.",
    },
  },
  tasks: {
    empty: "No tasks yet.",
    projectLabel: "Project: {title}",
    assigneeLabel: "Assignee: {name}",
    dueLabel: "Due: {date}",
  },
};

export default en;
