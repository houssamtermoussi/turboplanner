# Turbo Planner

SaaS multi-tenant : espace **personnel** (projets / tâches) et **entreprise** (organisation, employés, suivi des statuts).

## Stack

- **Next.js 16** (App Router, TypeScript, Tailwind CSS)
- **Better Auth** (email/password + plugin Organization)
- **Prisma 7** + **MySQL**

## Démarrage

### 1. Installer les dépendances

```bash
npm install
```

### 2. Configurer l’environnement

Copie `.env.example` vers `.env` et adapte :

```env
DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/turbo_planner"
MYSQL_USER="USER"
MYSQL_PASSWORD="PASSWORD"
MYSQL_DATABASE="turbo_planner"
BETTER_AUTH_SECRET="change-me-to-a-long-random-string"
BETTER_AUTH_URL="http://localhost:3000"
```

Crée la base locale :

```bash
mysql -u USER -p -e "CREATE DATABASE IF NOT EXISTS turbo_planner;"
```

### 3. Migrer et générer le client

```bash
npm run db:generate
npm run db:migrate
```

### 4. Lancer l’app

```bash
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000).

## Parcours MVP

1. Créer un compte (`/signup`)
2. Mode **personnel** : projets + tâches (`/app/personal`)
3. Créer une **organisation** (`/app/org`)
4. Inviter des employés (`/app/org/members`) — l’invité accepte depuis `/app/org`
5. Assigner des tâches (`/app/org/projects`)
6. Suivre l’équipe (`/app/org/dashboard`) : À faire / En cours / Terminé

## Scripts utiles

| Commande | Description |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run db:generate` | Génère le client Prisma |
| `npm run db:migrate` | Crée / applique une migration |
| `npm run db:studio` | Ouvre Prisma Studio |

## Structure

```
src/
  app/                 # routes (landing, auth, /app/*)
  app/actions/         # server actions (org, projects, tasks)
  components/          # UI shell + formulaires
  lib/auth.ts          # Better Auth + Organization
  lib/workspace.ts     # contexte perso / org
  lib/prisma.ts        # client Prisma
prisma/
  schema.prisma        # auth + Project/Task multi-tenant
```
