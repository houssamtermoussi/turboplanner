import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui";

export default function HomePage() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_oklch(0.94_0_0),_transparent_55%),linear-gradient(180deg,_oklch(0.99_0_0),_oklch(0.96_0_0))]"
      />
      <main className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-6 py-16 md:px-10">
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
