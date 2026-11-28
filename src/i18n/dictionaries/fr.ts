const fr = {
  meta: {
    title: "Turbo Planner",
    description:
      "Planifiez vos tâches en mode personnel ou gérez votre équipe en entreprise.",
  },
  common: {
    delete: "Supprimer",
    loading: "Chargement…",
    creating: "Création…",
    email: "Email",
    password: "Mot de passe",
    name: "Nom",
    role: "Rôle",
    description: "Description",
    project: "Projet",
    projects: "Projets",
    tasks: "Tâches",
    dueDate: "Échéance",
    assignee: "Assigné",
  },
  statuses: {
    TODO: "À faire",
    IN_PROGRESS: "En cours",
    DONE: "Terminé",
  },
  roles: {
    member: "Employé",
    admin: "Admin",
    owner: "Propriétaire",
  },
  errors: {
    titleRequired: "Le titre est requis.",
    companyNameRequired: "Le nom de l'entreprise est requis.",
    emailRequired: "L'email est requis.",
    projectNotFound: "Projet introuvable.",
    taskNotFound: "Tâche introuvable.",
    permissionDenied: "Permission refusée.",
    assigneeMustBeMember: "L'assigné doit être membre de l'organisation.",
    acceptInviteFailed: "Impossible d'accepter l'invitation.",
    createFailed: "Création impossible.",
    inviteFailed: "Invitation impossible.",
    loginFailed: "Connexion impossible.",
    signupFailed: "Inscription impossible.",
  },
  landing: {
    nav: {
      features: "Fonctionnalités",
      plans: "Plans",
      login: "Se connecter",
      start: "Commencer",
    },
    hero: {
      eyebrow: "Du solo à l’équipe, sans changer d’outil",
      titleBefore: "Vos projets, de l’idée à ",
      titleItalic: "terminé",
      titleAfter: ".",
      subtitle:
        "Turbo Planner organise vos tâches quand vous travaillez seul, puis accompagne votre équipe quand elle grandit : statuts clairs, échéances, assignations et suivi par membre.",
      ctaCreate: "Créer un compte",
      ctaPlans: "Voir les plans",
      pricingLine:
        "Solo {free} · Équipe à {price} · 1 mois d’essai offert.",
      free: "gratuit",
      price: "5 € / mois",
    },
    features: {
      eyebrow: "Fonctionnalités",
      titlePlan: "Planifiez",
      titleAlone: "seul.",
      titleSteer: "Pilotez",
      titleTeam: "l’équipe.",
      intro:
        "L’essentiel pour avancer, rien de superflu. Commencez dans votre espace personnel, puis ouvrez une organisation le jour où vous n’êtes plus seul.",
      soloLabel: "En solo",
      teamLabel: "En équipe",
      items: {
        projects: {
          title: "Projets et tâches",
          description:
            "Regroupez vos tâches par projet, sans limite, dans un espace qui n’appartient qu’à vous.",
        },
        statuses: {
          title: "Trois statuts, zéro ambiguïté",
          description:
            "À faire, en cours, terminé : vous savez en un coup d’œil où en est chaque chose.",
        },
        deadlines: {
          title: "Échéances visibles",
          description:
            "Ajoutez une date à chaque tâche pour garder le rythme et ne rien laisser glisser.",
        },
        org: {
          title: "Organisation et invitations",
          description:
            "Créez votre organisation et invitez vos collègues par e-mail en quelques secondes.",
        },
        assign: {
          title: "Assignation claire",
          description:
            "Chaque tâche a un responsable. Fini les « je pensais que tu t’en occupais ».",
        },
        dashboard: {
          title: "Tableau de bord d’équipe",
          description:
            "Suivez l’avancement global et la charge de chaque membre depuis une seule vue.",
        },
      },
    },
    plans: {
      eyebrow: "Plans",
      title: "Un prix clair, adapté à votre façon de travailler.",
      recommended: "Recommandé",
      perMonth: "/ mois",
      choose: "Choisir {name}",
      solo: {
        name: "Solo",
        priceLabel: "Gratuit",
        audience: "Pour planifier en solo",
        features: [
          "Espace personnel",
          "Projets et tâches illimités",
          "Statuts : à faire, en cours, terminé",
          "Dates d’échéance",
        ],
      },
      team: {
        name: "Équipe",
        audience: "Pour piloter une organisation",
        trial: "1 mois d’essai gratuit",
        features: [
          "Tout le plan Solo",
          "Organisation et invitations",
          "Assignation des tâches",
          "Tableau de bord d’équipe",
          "Suivi par membre",
        ],
      },
    },
    board: {
      project: "Studio Nord · Refonte du site",
      progress: "Avancement",
      doneCount: "2 / 6 terminées",
      tomorrow: "Demain",
      dueDec2: "2 déc.",
      dueDec5: "5 déc.",
      dueDec1: "1 déc.",
      tasks: {
        brief: "Rédiger le brief client",
        mockups: "Maquettes de l’onboarding",
        payment: "Intégration du paiement",
        review: "Revue des contenus",
        kickoff: "Kick-off du projet",
        stack: "Choix de la stack",
      },
    },
    cta: {
      titleBefore: "Prêt à passer en ",
      titleItalic: "mode turbo",
      titleAfter: " ?",
      subtitle:
        "Créez votre compte et organisez votre premier projet en quelques minutes.",
      button: "Créer un compte",
    },
    footer: {
      tagline: "Planifiez, avancez, livrez.",
    },
    language: "Langue",
  },
  theme: {
    label: "Thème",
    light: "Clair",
    dark: "Sombre",
    system: "Système",
  },
  auth: {
    login: {
      title: "Connexion",
      subtitle: "Accédez à votre espace personnel ou entreprise.",
      submit: "Se connecter",
      loading: "Connexion…",
      noAccount: "Pas encore de compte ?",
      createAccount: "Créer un compte",
    },
    signup: {
      title: "Créer un compte",
      subtitle:
        "Commencez en mode personnel, puis créez votre entreprise quand vous voulez.",
      submit: "S'inscrire",
      loading: "Création…",
      hasAccount: "Déjà un compte ?",
      login: "Se connecter",
    },
  },
  shell: {
    workspace: "Espace de travail",
    personal: "Personnel",
    myProjects: "Mes projets",
    dashboard: "Dashboard",
    projects: "Projets",
    team: "Équipe",
    organizations: "Organisations",
    signOut: "Déconnexion",
    loading: "Chargement de l'espace…",
  },
  personal: {
    title: "Espace personnel",
    subtitle:
      "Créez vos projets et suivez vos tâches à faire, en cours ou terminées.",
    noProjects: "Aucun projet.",
  },
  org: {
    title: "Organisations",
    subtitle: "Créez le groupe de votre entreprise ou acceptez une invitation.",
    createCompany: "Créer une entreprise",
    myOrgs: "Mes organisations",
    noOrgs: "Aucune organisation.",
    activate: "Activer",
    invitations: "Invitations reçues",
    noInvitations: "Aucune invitation en attente.",
    roleLabel: "Rôle : {role}",
    accept: "Accepter",
  },
  dashboard: {
    title: "Dashboard équipe",
    subtitleManager: "Suivi des tâches de {name} (vue manager).",
    subtitleMember: "Suivi des tâches de {name} (vos tâches).",
    unassigned: "Non assigné",
    byEmployee: "Par employé",
  },
  orgProjects: {
    title: "Projets entreprise",
    subtitle: "Assignez des tâches aux membres de {name}.",
    noProjects: "Aucun projet.",
  },
  members: {
    title: "Équipe",
    subtitle: "{name} — membres et invitations.",
    inviteTitle: "Inviter un employé",
    membersTitle: "Membres",
    pendingTitle: "Invitations en attente",
    noInvitations: "Aucune invitation.",
    pendingMeta: "Rôle {role} · expire le {date}",
  },
  forms: {
    project: {
      title: "Nouveau projet",
      placeholder: "Ex. Lancement produit",
      submit: "Créer le projet",
    },
    task: {
      title: "Nouvelle tâche",
      placeholder: "Ex. Préparer le brief",
      noProject: "Sans projet",
      assignTo: "Assigné à",
      myself: "Moi-même",
      submit: "Ajouter la tâche",
    },
    org: {
      name: "Nom de l'entreprise",
      placeholder: "Ex. Acme SAS",
      submit: "Créer l'organisation",
    },
    invite: {
      submit: "Inviter",
      success:
        "Invitation créée. L'employé la verra dans Organisations.",
    },
  },
  tasks: {
    empty: "Aucune tâche pour le moment.",
    projectLabel: "Projet : {title}",
    assigneeLabel: "Assigné : {name}",
    dueLabel: "Échéance : {date}",
  },
};

export default fr;
