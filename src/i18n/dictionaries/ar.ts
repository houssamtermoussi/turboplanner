import type { Dictionary } from "@/i18n/types";

const ar: Dictionary = {
  meta: {
    title: "Turbo Planner",
    description:
      "خطّط لمهامك بمفردك أو أدِر فريقك في العمل.",
  },
  common: {
    delete: "حذف",
    loading: "جارٍ التحميل…",
    creating: "جارٍ الإنشاء…",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    name: "الاسم",
    role: "الدور",
    description: "الوصف",
    project: "مشروع",
    projects: "المشاريع",
    tasks: "المهام",
    dueDate: "تاريخ الاستحقاق",
    assignee: "المكلَّف",
  },
  statuses: {
    TODO: "للتنفيذ",
    IN_PROGRESS: "قيد التنفيذ",
    DONE: "مكتمل",
  },
  roles: {
    member: "عضو",
    admin: "مسؤول",
    owner: "مالك",
  },
  errors: {
    titleRequired: "العنوان مطلوب.",
    companyNameRequired: "اسم الشركة مطلوب.",
    emailRequired: "البريد الإلكتروني مطلوب.",
    projectNotFound: "المشروع غير موجود.",
    taskNotFound: "المهمة غير موجودة.",
    permissionDenied: "تم رفض الإذن.",
    assigneeMustBeMember: "يجب أن يكون المكلَّف عضواً في المؤسسة.",
    acceptInviteFailed: "تعذّر قبول الدعوة.",
    createFailed: "تعذّر الإنشاء.",
    inviteFailed: "تعذّرت الدعوة.",
    loginFailed: "تعذّر تسجيل الدخول.",
    signupFailed: "تعذّر إنشاء الحساب.",
  },
  landing: {
    nav: {
      features: "الميزات",
      plans: "الخطط",
      login: "تسجيل الدخول",
      start: "ابدأ",
    },
    hero: {
      eyebrow: "من العمل الفردي إلى الفريق، دون تغيير الأداة",
      titleBefore: "مشاريعك، من الفكرة إلى ",
      titleItalic: "الإنجاز",
      titleAfter: ".",
      subtitle:
        "ينظّم Turbo Planner مهامك عندما تعمل بمفردك، ثم يرافق فريقك مع نموّه: حالات واضحة، مواعيد نهائية، تعيينات ومتابعة لكل عضو.",
      ctaCreate: "إنشاء حساب",
      ctaPlans: "عرض الخطط",
      pricingLine: "فردي {free} · فريق بـ {price} · شهر تجريبي مجاني.",
      free: "مجاناً",
      price: "5 € / شهر",
    },
    features: {
      eyebrow: "الميزات",
      titlePlan: "خطّط",
      titleAlone: "وحدك.",
      titleSteer: "قُد",
      titleTeam: "الفريق.",
      intro:
        "كل ما تحتاجه للتقدّم — دون زيادة. ابدأ في مساحتك الشخصية، ثم افتح مؤسسة في اليوم الذي لم تعد فيه وحدك.",
      soloLabel: "فردي",
      teamLabel: "فريق",
      items: {
        projects: {
          title: "مشاريع ومهام",
          description:
            "اجمع مهامك حسب المشروع، بلا حدود، في مساحة تخصّك وحدك.",
        },
        statuses: {
          title: "ثلاث حالات، بلا غموض",
          description:
            "للتنفيذ، قيد التنفيذ، مكتمل: ترى أين يقف كل شيء بنظرة واحدة.",
        },
        deadlines: {
          title: "مواعيد نهائية ظاهرة",
          description:
            "أضف تاريخاً لكل مهمة للحفاظ على الإيقاع وعدم ترك شيء خلفك.",
        },
        org: {
          title: "مؤسسة ودعوات",
          description:
            "أنشئ مؤسستك وادعُ زملاءك عبر البريد في ثوانٍ.",
        },
        assign: {
          title: "مسؤولية واضحة",
          description:
            "لكل مهمة مسؤول. وداعاً لعبارة «ظننت أنك تتولّاها».",
        },
        dashboard: {
          title: "لوحة تحكم الفريق",
          description:
            "تابع التقدّم العام وحمل كل عضو من عرض واحد.",
        },
      },
    },
    plans: {
      eyebrow: "الخطط",
      title: "سعر واضح، يناسب طريقة عملك.",
      recommended: "موصى به",
      perMonth: "/ شهر",
      choose: "اختر {name}",
      solo: {
        name: "فردي",
        priceLabel: "مجاني",
        audience: "للتخطيط بمفردك",
        features: [
          "مساحة عمل شخصية",
          "مشاريع ومهام غير محدودة",
          "الحالات: للتنفيذ، قيد التنفيذ، مكتمل",
          "تواريخ الاستحقاق",
        ],
      },
      team: {
        name: "فريق",
        audience: "لإدارة مؤسسة",
        trial: "شهر تجريبي مجاني",
        features: [
          "كل ما في الخطة الفردية",
          "مؤسسة ودعوات",
          "تعيين المهام",
          "لوحة تحكم الفريق",
          "متابعة لكل عضو",
        ],
      },
    },
    board: {
      project: "استوديو نور · إعادة تصميم الموقع",
      progress: "التقدّم",
      doneCount: "2 / 6 مكتملة",
      tomorrow: "غداً",
      dueDec2: "2 ديسمبر",
      dueDec5: "5 ديسمبر",
      dueDec1: "1 ديسمبر",
      tasks: {
        brief: "كتابة ملخص العميل",
        mockups: "نماذج واجهة الإعداد",
        payment: "دمج الدفع",
        review: "مراجعة المحتوى",
        kickoff: "انطلاق المشروع",
        stack: "اختيار التقنيات",
      },
    },
    cta: {
      titleBefore: "هل أنت مستعد لوضع ",
      titleItalic: "التوربو",
      titleAfter: "؟",
      subtitle: "أنشئ حسابك ونظّم مشروعك الأول في دقائق.",
      button: "إنشاء حساب",
    },
    footer: {
      tagline: "خطّط، أنجز، سلّم.",
    },
    language: "اللغة",
  },
  theme: {
    label: "المظهر",
    light: "فاتح",
    dark: "داكن",
    system: "النظام",
  },
  auth: {
    login: {
      title: "تسجيل الدخول",
      subtitle: "ادخل إلى مساحتك الشخصية أو مساحة الشركة.",
      submit: "تسجيل الدخول",
      loading: "جارٍ تسجيل الدخول…",
      noAccount: "ليس لديك حساب بعد؟",
      createAccount: "إنشاء حساب",
    },
    signup: {
      title: "إنشاء حساب",
      subtitle:
        "ابدأ في الوضع الشخصي، ثم أنشئ شركتك متى شئت.",
      submit: "التسجيل",
      loading: "جارٍ الإنشاء…",
      hasAccount: "لديك حساب بالفعل؟",
      login: "تسجيل الدخول",
    },
  },
  shell: {
    workspace: "مساحة العمل",
    personal: "شخصي",
    myProjects: "مشاريعي",
    dashboard: "لوحة التحكم",
    projects: "المشاريع",
    team: "الفريق",
    organizations: "المؤسسات",
    signOut: "تسجيل الخروج",
    loading: "جارٍ تحميل المساحة…",
  },
  personal: {
    title: "المساحة الشخصية",
    subtitle: "أنشئ مشاريعك وتابع المهام للتنفيذ أو قيد التنفيذ أو المكتملة.",
    noProjects: "لا توجد مشاريع بعد.",
  },
  org: {
    title: "المؤسسات",
    subtitle: "أنشئ مجموعة شركتك أو اقبل دعوة.",
    createCompany: "إنشاء شركة",
    myOrgs: "مؤسساتي",
    noOrgs: "لا توجد مؤسسات بعد.",
    activate: "تفعيل",
    invitations: "الدعوات المستلمة",
    noInvitations: "لا توجد دعوات معلّقة.",
    roleLabel: "الدور: {role}",
    accept: "قبول",
  },
  dashboard: {
    title: "لوحة تحكم الفريق",
    subtitleManager: "متابعة مهام {name} (عرض المدير).",
    subtitleMember: "متابعة مهام {name} (مهامك).",
    unassigned: "غير معيّن",
    byEmployee: "حسب العضو",
  },
  orgProjects: {
    title: "مشاريع الشركة",
    subtitle: "عيّن المهام لأعضاء {name}.",
    noProjects: "لا توجد مشاريع بعد.",
  },
  members: {
    title: "الفريق",
    subtitle: "{name} — الأعضاء والدعوات.",
    inviteTitle: "دعوة عضو",
    membersTitle: "الأعضاء",
    pendingTitle: "دعوات معلّقة",
    noInvitations: "لا توجد دعوات.",
    pendingMeta: "الدور {role} · تنتهي في {date}",
  },
  forms: {
    project: {
      title: "مشروع جديد",
      placeholder: "مثال: إطلاق منتج",
      submit: "إنشاء المشروع",
    },
    task: {
      title: "مهمة جديدة",
      placeholder: "مثال: إعداد الملخص",
      noProject: "بدون مشروع",
      assignTo: "تعيين إلى",
      myself: "أنا",
      submit: "إضافة المهمة",
    },
    org: {
      name: "اسم الشركة",
      placeholder: "مثال: Acme",
      submit: "إنشاء المؤسسة",
    },
    invite: {
      submit: "دعوة",
      success: "تم إنشاء الدعوة. سيراها في المؤسسات.",
    },
  },
  tasks: {
    empty: "لا توجد مهام بعد.",
    projectLabel: "المشروع: {title}",
    assigneeLabel: "المكلَّف: {name}",
    dueLabel: "الاستحقاق: {date}",
  },
};

export default ar;
