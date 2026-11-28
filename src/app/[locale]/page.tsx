import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { getDictionary, resolveLocale } from "@/i18n/get-dictionary";
import { interpolate } from "@/i18n/interpolate";
import { localizedPath } from "@/i18n/config";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeSwitcher } from "@/components/theme-switcher";

type IconName =
  | "folder"
  | "columns"
  | "calendar"
  | "users"
  | "user-check"
  | "chart"
  | "check"
  | "arrow";

const iconPaths: Record<IconName, React.ReactNode> = {
  folder: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />,
  columns: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M9 4v16M15 4v16" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5" />
    </>
  ),
  "user-check": (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 11l2 2 4-4" />
    </>
  ),
  chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  check: <path d="m5 12 5 5 9-10" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
};

function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("size-5 shrink-0", className)}
    >
      {iconPaths[name]}
    </svg>
  );
}

function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-[family-name:var(--font-archivo)] tracking-tight whitespace-nowrap",
        className,
      )}
    >
      <span className="font-extrabold italic">Turbo</span>{" "}
      <span className="font-normal">Planner</span>
    </span>
  );
}

const primaryLink =
  "inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90";
const secondaryLink =
  "inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium transition-colors hover:bg-accent";

export default async function HomePage() {
  const locale = await resolveLocale();
  const dict = await getDictionary(locale);
  const L = dict.landing;
  const signup = localizedPath(locale, "/signup");
  const login = localizedPath(locale, "/login");

  const featureGroups = [
    {
      label: L.features.soloLabel,
      features: [
        { icon: "folder" as const, ...L.features.items.projects },
        { icon: "columns" as const, ...L.features.items.statuses },
        { icon: "calendar" as const, ...L.features.items.deadlines },
      ],
    },
    {
      label: L.features.teamLabel,
      features: [
        { icon: "users" as const, ...L.features.items.org },
        { icon: "user-check" as const, ...L.features.items.assign },
        { icon: "chart" as const, ...L.features.items.dashboard },
      ],
    },
  ];

  const plans = [
    {
      name: L.plans.solo.name,
      price: null as string | null,
      priceLabel: L.plans.solo.priceLabel,
      audience: L.plans.solo.audience,
      trial: null as string | null,
      features: L.plans.solo.features,
      highlighted: false,
    },
    {
      name: L.plans.team.name,
      price: "5",
      priceLabel: null as string | null,
      audience: L.plans.team.audience,
      trial: L.plans.team.trial,
      features: L.plans.team.features,
      highlighted: true,
    },
  ];

  const boardColumns = [
    {
      status: dict.statuses.TODO,
      dot: "bg-muted-foreground/50",
      tasks: [
        { title: L.board.tasks.brief, due: L.board.dueDec2, owner: "SL" },
        { title: L.board.tasks.mockups, due: L.board.dueDec5, owner: "YB" },
      ],
    },
    {
      status: dict.statuses.IN_PROGRESS,
      dot: "bg-chart-2",
      tasks: [
        {
          title: L.board.tasks.payment,
          due: L.board.tomorrow,
          owner: "HM",
          urgent: true,
        },
        { title: L.board.tasks.review, due: L.board.dueDec1, owner: "NA" },
      ],
    },
    {
      status: dict.statuses.DONE,
      dot: "bg-foreground",
      tasks: [
        { title: L.board.tasks.kickoff, owner: "HM", done: true },
        { title: L.board.tasks.stack, owner: "YB", done: true },
      ],
    },
  ];

  return (
    <div className="relative flex flex-1 flex-col">
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-6 py-3.5 md:px-10">
          <a href="#welcome" className="flex shrink-0 items-center gap-2.5">
            <Image
              src="/logo-mark.svg"
              alt=""
              width={48}
              height={40}
              className="h-7 w-auto dark:invert"
              priority
            />
            <Wordmark className="text-lg" />
          </a>
          <nav className="flex items-center gap-1 text-sm sm:gap-2">
            <a
              href="#about"
              className="hidden rounded-md px-3 py-2 text-muted-foreground transition-colors hover:text-foreground sm:block"
            >
              {L.nav.features}
            </a>
            <a
              href="#plans"
              className="hidden rounded-md px-3 py-2 text-muted-foreground transition-colors hover:text-foreground sm:block"
            >
              {L.nav.plans}
            </a>
            <Link
              href={login}
              className="rounded-md px-3 py-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              {L.nav.login}
            </Link>
            <Link href={signup} className={cn(primaryLink, "px-3.5 py-2")}>
              {L.nav.start}
            </Link>
            <LanguageSwitcher className="hidden sm:inline-flex" variant="compact" />
            <ThemeSwitcher className="hidden sm:inline-flex" variant="compact" />
          </nav>
        </div>
      </header>

      <main className="flex flex-1 flex-col">
        <section id="welcome" className="relative scroll-mt-20 overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
          />
          <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 pt-16 pb-20 md:px-10 lg:grid-cols-[1fr_1.05fr] lg:pt-24 lg:pb-28">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-xs">
                <span className="size-1.5 rounded-full bg-chart-2" />
                {L.hero.eyebrow}
              </p>
              <h1 className="mt-6 font-[family-name:var(--font-archivo)] text-5xl leading-[1.02] font-extrabold tracking-tight text-balance md:text-6xl">
                {L.hero.titleBefore}
                <span className="italic">{L.hero.titleItalic}</span>
                {L.hero.titleAfter}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
                {L.hero.subtitle}
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href={signup} className={primaryLink}>
                  {L.hero.ctaCreate}
                  <Icon name="arrow" className="size-4" />
                </Link>
                <a href="#plans" className={secondaryLink}>
                  {L.hero.ctaPlans}
                </a>
              </div>
              <p className="mt-6 text-sm text-muted-foreground">
                {interpolate(L.hero.pricingLine, {
                  free: L.hero.free,
                  price: L.hero.price,
                })
                  .split(L.hero.free)
                  .flatMap((part, i) =>
                    i === 0
                      ? [part]
                      : [
                          <span
                            key={`free-${i}`}
                            className="font-medium text-foreground"
                          >
                            {L.hero.free}
                          </span>,
                          ...part.split(L.hero.price).flatMap((p2, j) =>
                            j === 0
                              ? [p2]
                              : [
                                  <span
                                    key={`price-${i}-${j}`}
                                    className="font-medium text-foreground"
                                  >
                                    {L.hero.price}
                                  </span>,
                                  p2,
                                ],
                          ),
                        ],
                  )}
              </p>
            </div>

            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(closest-side,_color-mix(in_oklch,var(--chart-2)_18%,transparent),_transparent)] blur-2xl"
              />
              <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xl ring-1 ring-black/5">
                <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3">
                  <div className="flex items-center gap-1.5" aria-hidden>
                    <span className="size-2.5 rounded-full bg-border" />
                    <span className="size-2.5 rounded-full bg-border" />
                    <span className="size-2.5 rounded-full bg-border" />
                  </div>
                  <p className="truncate text-xs text-muted-foreground">
                    {L.board.project.includes("·") ? (
                      <>
                        {L.board.project.split("·")[0]}·{" "}
                        <span className="font-medium text-foreground">
                          {L.board.project.split("·")[1]?.trim()}
                        </span>
                      </>
                    ) : (
                      L.board.project
                    )}
                  </p>
                  <div className="flex -space-x-1.5" aria-hidden>
                    {["HM", "YB", "SL"].map((initials) => (
                      <span
                        key={initials}
                        className="grid size-6 place-items-center rounded-full border-2 border-card bg-secondary text-[9px] font-semibold"
                      >
                        {initials}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-b border-border px-4 py-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium">{L.board.progress}</span>
                    <span className="text-muted-foreground">{L.board.doneCount}</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                    <div className="h-full w-1/3 rounded-full bg-foreground" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 bg-muted/60 p-3 sm:grid-cols-3">
                  {boardColumns.map((column, index) => (
                    <div
                      key={column.status}
                      className={cn("min-w-0", index === 2 && "hidden sm:block")}
                    >
                      <div className="flex items-center gap-2 px-1 pb-2 text-xs font-medium">
                        <span className={cn("size-2 rounded-full", column.dot)} />
                        {column.status}
                        <span className="text-muted-foreground">
                          {column.tasks.length}
                        </span>
                      </div>
                      <ul className="flex flex-col gap-2">
                        {column.tasks.map((task) => (
                          <li
                            key={task.title}
                            className="rounded-lg border border-border bg-card p-2.5 shadow-xs"
                          >
                            <p
                              className={cn(
                                "text-xs leading-snug font-medium",
                                "done" in task &&
                                  task.done &&
                                  "text-muted-foreground line-through",
                              )}
                            >
                              {task.title}
                            </p>
                            <div className="mt-2.5 flex items-center justify-between gap-2">
                              {"due" in task && task.due ? (
                                <span
                                  className={cn(
                                    "inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px]",
                                    "urgent" in task && task.urgent
                                      ? "bg-chart-2/15 text-chart-2"
                                      : "bg-muted text-muted-foreground",
                                  )}
                                >
                                  <Icon name="calendar" className="size-3" />
                                  {task.due}
                                </span>
                              ) : (
                                <Icon
                                  name="check"
                                  className="size-3.5 text-muted-foreground"
                                />
                              )}
                              <span className="grid size-5 place-items-center rounded-full bg-secondary text-[8px] font-semibold">
                                {task.owner}
                              </span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-20 border-t border-border bg-card">
          <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-24">
            <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-end">
              <div>
                <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
                  {L.features.eyebrow}
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-archivo)] text-4xl leading-tight tracking-tight md:text-5xl">
                  <span className="font-extrabold italic">{L.features.titlePlan}</span>{" "}
                  {L.features.titleAlone}
                  <br />
                  <span className="font-extrabold italic">{L.features.titleSteer}</span>{" "}
                  {L.features.titleTeam}
                </h2>
              </div>
              <p className="max-w-xl text-lg leading-relaxed text-muted-foreground lg:justify-self-end">
                {L.features.intro}
              </p>
            </div>

            <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-8">
              {featureGroups.map((group) => (
                <div key={group.label}>
                  <p className="flex items-center gap-3 text-sm font-medium">
                    {group.label}
                    <span className="h-px flex-1 bg-border" />
                  </p>
                  <ul className="mt-5 flex flex-col gap-3">
                    {group.features.map((feature) => (
                      <li
                        key={feature.title}
                        className="flex gap-4 rounded-xl border border-border bg-background p-5 transition-shadow hover:shadow-md"
                      >
                        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
                          <Icon name={feature.icon} />
                        </span>
                        <div>
                          <h3 className="font-medium">{feature.title}</h3>
                          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                            {feature.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="plans"
          className="scroll-mt-20 border-t border-border"
          aria-labelledby="plans-heading"
        >
          <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-24">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
                {L.plans.eyebrow}
              </p>
              <h2
                id="plans-heading"
                className="mt-3 font-[family-name:var(--font-archivo)] text-4xl leading-tight tracking-tight md:text-5xl"
              >
                {L.plans.title}
              </h2>
            </div>

            <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
              {plans.map((plan) => (
                <article
                  key={plan.name}
                  className={cn(
                    "relative flex flex-col rounded-2xl p-7 md:p-9",
                    plan.highlighted
                      ? "bg-primary text-primary-foreground shadow-xl"
                      : "border border-border bg-card text-card-foreground shadow-sm",
                  )}
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-[family-name:var(--font-archivo)] text-2xl font-extrabold italic">
                      {plan.name}
                    </h3>
                    {plan.highlighted && (
                      <span className="rounded-full bg-primary-foreground/15 px-2.5 py-1 text-xs font-medium">
                        {L.plans.recommended}
                      </span>
                    )}
                  </div>
                  <p
                    className={cn(
                      "mt-1.5 text-sm",
                      plan.highlighted
                        ? "text-primary-foreground/70"
                        : "text-muted-foreground",
                    )}
                  >
                    {plan.audience}
                  </p>
                  {plan.priceLabel ? (
                    <p className="mt-8 font-[family-name:var(--font-archivo)] text-5xl leading-none font-extrabold tracking-tight md:text-6xl">
                      {plan.priceLabel}
                    </p>
                  ) : (
                    <p className="mt-8 flex items-end gap-1.5">
                      <span className="font-[family-name:var(--font-archivo)] text-6xl leading-none font-extrabold tracking-tight">
                        {plan.price} €
                      </span>
                      <span
                        className={cn(
                          "mb-1.5 text-sm",
                          plan.highlighted
                            ? "text-primary-foreground/70"
                            : "text-muted-foreground",
                        )}
                      >
                        {L.plans.perMonth}
                      </span>
                    </p>
                  )}
                  {plan.trial && (
                    <p
                      className={cn(
                        "mt-3 text-sm font-medium",
                        plan.highlighted
                          ? "text-primary-foreground/85"
                          : "text-foreground",
                      )}
                    >
                      {plan.trial}
                    </p>
                  )}
                  <ul
                    className={cn(
                      "mt-8 flex flex-1 flex-col gap-3 border-t pt-8 text-sm",
                      plan.highlighted
                        ? "border-primary-foreground/15"
                        : "border-border",
                    )}
                  >
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Icon
                          name="check"
                          className={cn(
                            "mt-px size-4",
                            plan.highlighted
                              ? "text-primary-foreground"
                              : "text-foreground",
                          )}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={signup}
                    className={cn(
                      "mt-10 inline-flex w-full items-center justify-center rounded-md px-4 py-3 text-sm font-medium transition",
                      plan.highlighted
                        ? "bg-primary-foreground text-primary hover:opacity-90"
                        : "bg-primary text-primary-foreground hover:opacity-90",
                    )}
                  >
                    {interpolate(L.plans.choose, { name: plan.name })}
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pb-20 md:px-10">
          <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-8 overflow-hidden rounded-2xl bg-primary px-8 py-12 text-primary-foreground md:flex-row md:items-center md:justify-between md:px-14 md:py-14">
            <Image
              src="/logo-mark.svg"
              alt=""
              width={240}
              height={200}
              aria-hidden
              className="pointer-events-none absolute -right-8 -bottom-16 h-64 w-auto opacity-10 invert dark:invert-0"
            />
            <div className="relative">
              <h2 className="font-[family-name:var(--font-archivo)] text-3xl leading-tight tracking-tight md:text-4xl">
                {L.cta.titleBefore}
                <span className="font-extrabold italic">{L.cta.titleItalic}</span>
                {L.cta.titleAfter}
              </h2>
              <p className="mt-3 text-primary-foreground/70">{L.cta.subtitle}</p>
            </div>
            <Link
              href={signup}
              className="relative inline-flex shrink-0 items-center gap-2 rounded-md bg-primary-foreground px-5 py-3 text-sm font-medium text-primary transition hover:opacity-90"
            >
              {L.cta.button}
              <Icon name="arrow" className="size-4" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between md:px-10">
          <div className="flex flex-wrap items-center gap-2">
            <Image
              src="/logo-mark.svg"
              alt=""
              width={24}
              height={20}
              className="h-4 w-auto dark:invert"
            />
            <Wordmark className="text-foreground" />
            <span>· {L.footer.tagline}</span>
          </div>
          <nav className="flex flex-wrap items-center gap-5">
            <a href="#about" className="hover:text-foreground">
              {L.nav.features}
            </a>
            <a href="#plans" className="hover:text-foreground">
              {L.nav.plans}
            </a>
            <Link href={login} className="hover:text-foreground">
              {L.nav.login}
            </Link>
            <LanguageSwitcher variant="compact" menuPlacement="top" />
            <ThemeSwitcher variant="compact" />
          </nav>
        </div>
      </footer>
    </div>
  );
}
