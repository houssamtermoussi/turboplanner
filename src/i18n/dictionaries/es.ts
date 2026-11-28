import type { Dictionary } from "@/i18n/types";

const es: Dictionary = {
  meta: {
    title: "Turbo Planner",
    description:
      "Planifica tus tareas en modo personal o gestiona tu equipo en la empresa.",
  },
  common: {
    delete: "Eliminar",
    loading: "Cargando…",
    creating: "Creando…",
    email: "Email",
    password: "Contraseña",
    name: "Nombre",
    role: "Rol",
    description: "Descripción",
    project: "Proyecto",
    projects: "Proyectos",
    tasks: "Tareas",
    dueDate: "Fecha límite",
    assignee: "Asignado",
  },
  statuses: {
    TODO: "Por hacer",
    IN_PROGRESS: "En curso",
    DONE: "Terminado",
  },
  roles: {
    member: "Empleado",
    admin: "Admin",
    owner: "Propietario",
  },
  errors: {
    titleRequired: "El título es obligatorio.",
    companyNameRequired: "El nombre de la empresa es obligatorio.",
    emailRequired: "El email es obligatorio.",
    projectNotFound: "Proyecto no encontrado.",
    taskNotFound: "Tarea no encontrada.",
    permissionDenied: "Permiso denegado.",
    assigneeMustBeMember: "El asignado debe ser miembro de la organización.",
    acceptInviteFailed: "No se pudo aceptar la invitación.",
    createFailed: "No se pudo crear.",
    inviteFailed: "No se pudo invitar.",
    loginFailed: "No se pudo iniciar sesión.",
    signupFailed: "No se pudo registrar.",
  },
  landing: {
    nav: {
      features: "Funciones",
      plans: "Planes",
      login: "Iniciar sesión",
      start: "Empezar",
    },
    hero: {
      eyebrow: "Del modo solo al equipo, sin cambiar de herramienta",
      titleBefore: "Tus proyectos, de la idea a ",
      titleItalic: "terminado",
      titleAfter: ".",
      subtitle:
        "Turbo Planner organiza tus tareas cuando trabajas solo y acompaña a tu equipo cuando crece: estados claros, plazos, asignaciones y seguimiento por miembro.",
      ctaCreate: "Crear una cuenta",
      ctaPlans: "Ver planes",
      pricingLine:
        "Solo {free} · Equipo a {price} · 1 mes de prueba gratis.",
      free: "gratis",
      price: "5 € / mes",
    },
    features: {
      eyebrow: "Funciones",
      titlePlan: "Planifica",
      titleAlone: "solo.",
      titleSteer: "Dirige",
      titleTeam: "al equipo.",
      intro:
        "Lo esencial para avanzar, sin extras. Empieza en tu espacio personal y abre una organización el día que ya no estés solo.",
      soloLabel: "En solitario",
      teamLabel: "En equipo",
      items: {
        projects: {
          title: "Proyectos y tareas",
          description:
            "Agrupa tus tareas por proyecto, sin límite, en un espacio que solo te pertenece a ti.",
        },
        statuses: {
          title: "Tres estados, cero ambigüedad",
          description:
            "Por hacer, en curso, terminado: ves de un vistazo cómo va cada cosa.",
        },
        deadlines: {
          title: "Plazos visibles",
          description:
            "Añade una fecha a cada tarea para mantener el ritmo y no dejar nada atrás.",
        },
        org: {
          title: "Organización e invitaciones",
          description:
            "Crea tu organización e invita a tus compañeros por email en segundos.",
        },
        assign: {
          title: "Asignación clara",
          description:
            "Cada tarea tiene un responsable. Se acabó el « pensé que te ocupabas tú ».",
        },
        dashboard: {
          title: "Panel del equipo",
          description:
            "Sigue el avance global y la carga de cada miembro desde una sola vista.",
        },
      },
    },
    plans: {
      eyebrow: "Planes",
      title: "Un precio claro, adaptado a tu forma de trabajar.",
      recommended: "Recomendado",
      perMonth: "/ mes",
      choose: "Elegir {name}",
      solo: {
        name: "Solo",
        priceLabel: "Gratis",
        audience: "Para planificar en solitario",
        features: [
          "Espacio personal",
          "Proyectos y tareas ilimitados",
          "Estados: por hacer, en curso, terminado",
          "Fechas límite",
        ],
      },
      team: {
        name: "Equipo",
        audience: "Para dirigir una organización",
        trial: "1 mes de prueba gratis",
        features: [
          "Todo el plan Solo",
          "Organización e invitaciones",
          "Asignación de tareas",
          "Panel del equipo",
          "Seguimiento por miembro",
        ],
      },
    },
    board: {
      project: "Studio Nord · Rediseño del sitio",
      progress: "Avance",
      doneCount: "2 / 6 terminadas",
      tomorrow: "Mañana",
      dueDec2: "2 dic.",
      dueDec5: "5 dic.",
      dueDec1: "1 dic.",
      tasks: {
        brief: "Redactar el brief del cliente",
        mockups: "Maquetas del onboarding",
        payment: "Integración del pago",
        review: "Revisión de contenidos",
        kickoff: "Kick-off del proyecto",
        stack: "Elección del stack",
      },
    },
    cta: {
      titleBefore: "¿Listo para pasar a ",
      titleItalic: "modo turbo",
      titleAfter: "?",
      subtitle:
        "Crea tu cuenta y organiza tu primer proyecto en unos minutos.",
      button: "Crear una cuenta",
    },
    footer: {
      tagline: "Planifica, avanza, entrega.",
    },
    language: "Idioma",
  },
  theme: {
    label: "Tema",
    light: "Claro",
    dark: "Oscuro",
    system: "Sistema",
  },
  auth: {
    login: {
      title: "Iniciar sesión",
      subtitle: "Accede a tu espacio personal o de empresa.",
      submit: "Iniciar sesión",
      loading: "Conectando…",
      noAccount: "¿Aún no tienes cuenta?",
      createAccount: "Crear una cuenta",
    },
    signup: {
      title: "Crear una cuenta",
      subtitle:
        "Empieza en modo personal y crea tu empresa cuando quieras.",
      submit: "Registrarse",
      loading: "Creando…",
      hasAccount: "¿Ya tienes una cuenta?",
      login: "Iniciar sesión",
    },
  },
  shell: {
    workspace: "Espacio de trabajo",
    personal: "Personal",
    myProjects: "Mis proyectos",
    dashboard: "Dashboard",
    projects: "Proyectos",
    team: "Equipo",
    organizations: "Organizaciones",
    signOut: "Cerrar sesión",
    loading: "Cargando el espacio…",
  },
  personal: {
    title: "Espacio personal",
    subtitle:
      "Crea tus proyectos y sigue tus tareas por hacer, en curso o terminadas.",
    noProjects: "Ningún proyecto.",
  },
  org: {
    title: "Organizaciones",
    subtitle: "Crea el grupo de tu empresa o acepta una invitación.",
    createCompany: "Crear una empresa",
    myOrgs: "Mis organizaciones",
    noOrgs: "Ninguna organización.",
    activate: "Activar",
    invitations: "Invitaciones recibidas",
    noInvitations: "Ninguna invitación pendiente.",
    roleLabel: "Rol: {role}",
    accept: "Aceptar",
  },
  dashboard: {
    title: "Dashboard del equipo",
    subtitleManager: "Seguimiento de tareas de {name} (vista manager).",
    subtitleMember: "Seguimiento de tareas de {name} (tus tareas).",
    unassigned: "Sin asignar",
    byEmployee: "Por empleado",
  },
  orgProjects: {
    title: "Proyectos de empresa",
    subtitle: "Asigna tareas a los miembros de {name}.",
    noProjects: "Ningún proyecto.",
  },
  members: {
    title: "Equipo",
    subtitle: "{name} — miembros e invitaciones.",
    inviteTitle: "Invitar a un empleado",
    membersTitle: "Miembros",
    pendingTitle: "Invitaciones pendientes",
    noInvitations: "Ninguna invitación.",
    pendingMeta: "Rol {role} · caduca el {date}",
  },
  forms: {
    project: {
      title: "Nuevo proyecto",
      placeholder: "Ej. Lanzamiento de producto",
      submit: "Crear el proyecto",
    },
    task: {
      title: "Nueva tarea",
      placeholder: "Ej. Preparar el brief",
      noProject: "Sin proyecto",
      assignTo: "Asignado a",
      myself: "Yo mismo",
      submit: "Añadir la tarea",
    },
    org: {
      name: "Nombre de la empresa",
      placeholder: "Ej. Acme SL",
      submit: "Crear la organización",
    },
    invite: {
      submit: "Invitar",
      success:
        "Invitación creada. El empleado la verá en Organizaciones.",
    },
  },
  tasks: {
    empty: "Ninguna tarea por ahora.",
    projectLabel: "Proyecto: {title}",
    assigneeLabel: "Asignado: {name}",
    dueLabel: "Fecha límite: {date}",
  },
};

export default es;
