import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Solo",
    price: "5",
    audience: "Pour planifier en solo",
    features: [
      "Espace personnel",
      "Projets et tâches illimités",
      "Statuts : à faire, en cours, terminé",
      "Dates d’échéance",
    ],
    highlighted: false,
  },
  {
    name: "Équipe",
    price: "20",
    audience: "Pour piloter une organisation",
    features: [
      "Tout le plan Solo",
      "Organisation et invitations",
      "Assignation des tâches",
      "Tableau de bord d’équipe",
      "Suivi par membre",
    ],
    highlighted: true,
  },
] as const;

export default function HomePage() {
  return (
    <div className="relative flex flex-1 flex-col">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_oklch(0.94_0_0),_transparent_55%),linear-gradient(180deg,_oklch(0.99_0_0),_oklch(0.96_0_0))]"
      />

      <header className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-4 px-6 py-6 sm:flex-row sm:items-center sm:justify-between md:px-10">
        <a href="#welcome" className="flex shrink-0 items-center gap-3">
          <Image
            src="/logo-mark.svg"
            alt=""
            width={48}
            height={40}
            className="h-8 w-auto"
            priority
          />
          <span className="font-[family-name:var(--font-archivo)] text-xl tracking-tight whitespace-nowrap">
            <span className="font-extrabold italic">Turbo</span>{" "}
            <span className="font-normal">Planner</span>
          </span>
        </a>
        <nav className="flex items-center gap-5 text-sm">
          <a href="#about" className="text-muted-foreground hover:text-foreground">
            À propos
          </a>
          <a href="#plans" className="text-muted-foreground hover:text-foreground">
            Plans
          </a>
          <Link href="/login" className="text-muted-foreground hover:text-foreground">
            Se connecter
          </Link>
        </nav>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 pb-20 md:px-10">
        <section
          id="welcome"
          className="flex min-h-[70vh] scroll-mt-8 flex-col justify-center py-10"
        >
          <div className="flex items-center gap-4 md:gap-5">
            <Image
              src="/logo-mark.svg"
              alt=""
              width={72}
              height={60}
              className="h-12 w-auto shrink-0 md:h-16"
              priority
            />
            <p className="font-[family-name:var(--font-archivo)] text-5xl leading-none tracking-tight md:text-7xl">
              <span className="font-extrabold italic">Turbo</span>{" "}
              <span className="font-normal">Planner</span>
            </p>
          </div>
          <h1 className="mt-6 max-w-2xl text-xl text-muted-foreground md:text-2xl">
            Planifiez en solo, puis pilotez votre équipe entreprise — tâches à
            faire, en cours et terminées, au même endroit.
          </h1>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
            >
              Créer un compte
            </Link>
            <a
              href="#plans"
              className="inline-flex items-center justify-center rounded-md bg-secondary px-5 py-2.5 text-sm font-medium text-secondary-foreground transition-colors hover:bg-accent"
            >
              Voir les plans
            </a>
          </div>
        </section>

        <section id="about" className="scroll-mt-8 max-w-2xl border-t border-border py-16">
          <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
            À propos
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-archivo)] text-4xl leading-tight tracking-tight md:text-5xl">
            Planifiez seul.
            <br />
            Pilotez l’équipe.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Turbo Planner réunit vos projets et vos tâches — à faire, en cours,
            terminées — dans un espace personnel, puis dans une organisation
            quand l’équipe grandit. Deux plans, un prix clair.
          </p>
        </section>

        <section
          id="plans"
          className="scroll-mt-8 border-t border-border py-16"
          aria-labelledby="plans-heading"
        >
          <h2 id="plans-heading" className="text-2xl font-medium tracking-tight">
            Les plans
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className={
                  plan.highlighted
                    ? "flex flex-col rounded-xl bg-primary p-6 text-primary-foreground shadow-md md:p-8"
                    : "flex flex-col rounded-xl border border-border bg-card p-6 text-card-foreground shadow-sm md:p-8"
                }
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-[family-name:var(--font-archivo)] text-2xl font-extrabold italic">
                    {plan.name}
                  </h3>
                  {plan.highlighted && (
                    <span className="rounded-md bg-primary-foreground/15 px-2 py-0.5 text-xs font-medium">
                      Recommandé
                    </span>
                  )}
                </div>
                <p
                  className={
                    plan.highlighted
                      ? "mt-2 text-sm text-primary-foreground/70"
                      : "mt-2 text-sm text-muted-foreground"
                  }
                >
                  {plan.audience}
                </p>
                <p className="mt-6 flex items-end gap-1">
                  <span className="font-[family-name:var(--font-archivo)] text-5xl leading-none font-extrabold">
                    {plan.price} €
                  </span>
                  <span
                    className={
                      plan.highlighted
                        ? "mb-1 text-sm text-primary-foreground/70"
                        : "mb-1 text-sm text-muted-foreground"
                    }
                  >
                    / mois
                  </span>
                </p>
                <ul className="mt-6 flex flex-1 flex-col gap-2.5 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <span aria-hidden className="mt-0.5">
                        ✓
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/signup"
                  className={cn(
                    "mt-8 inline-flex w-full items-center justify-center rounded-md px-3.5 py-2.5 text-sm font-medium transition-colors",
                    plan.highlighted
                      ? "bg-secondary text-secondary-foreground hover:bg-accent"
                      : "bg-primary text-primary-foreground hover:opacity-90",
                  )}
                >
                  Choisir {plan.name}
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
