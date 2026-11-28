import Link from "next/link";
import { Button } from "@/components/ui";

export default function HomePage() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_oklch(0.94_0_0),_transparent_55%),linear-gradient(180deg,_oklch(0.99_0_0),_oklch(0.96_0_0))]"
      />
      <header className="relative z-10 flex items-center justify-between px-6 py-5 md:px-10">
        <p className="font-serif text-xl tracking-tight">Turbo Planner</p>
        <div className="flex items-center gap-2">
          <Link href="/login">
            <Button variant="ghost">Connexion</Button>
          </Link>
          <Link href="/signup">
            <Button>Commencer</Button>
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-6 py-16 md:px-10">
        <p className="font-serif text-5xl leading-tight tracking-tight md:text-7xl">
          Turbo Planner
        </p>
        <h1 className="mt-6 max-w-2xl text-xl text-muted-foreground md:text-2xl">
          Planifiez en solo, puis pilotez votre équipe entreprise — tâches à
          faire, en cours et terminées, au même endroit.
        </h1>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/signup">
            <Button className="px-5 py-2.5">Créer un compte</Button>
          </Link>
          <Link href="/login">
            <Button variant="secondary" className="px-5 py-2.5">
              Se connecter
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
