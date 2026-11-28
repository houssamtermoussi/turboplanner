# Turbo Planner

Application web Next.js + Prisma (MySQL).

## Stack

- **Next.js 16** (App Router, TypeScript, Tailwind CSS)
- **Prisma 7** (ORM + migrations)
- **MySQL**

## Démarrage

### 1. Installer les dépendances

```bash
npm install
```

### 2. Configurer la base de données

Copie `.env.example` vers `.env` si besoin, puis adapte les variables :

```env
DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/turbo_planner"
MYSQL_USER="USER"
MYSQL_PASSWORD="PASSWORD"
MYSQL_DATABASE="turbo_planner"
```

Crée la base locale :

```bash
mysql -u USER -p -e "CREATE DATABASE IF NOT EXISTS turbo_planner;"
```

### 3. Générer le client et appliquer le schéma

```bash
npm run db:generate
npm run db:migrate
```

### 4. Lancer l’app

```bash
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000).

## Scripts utiles

| Commande | Description |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run db:generate` | Génère le client Prisma |
| `npm run db:migrate` | Crée / applique une migration |
| `npm run db:push` | Pousse le schéma sans migration |
| `npm run db:studio` | Ouvre Prisma Studio |

## Structure

```
src/
  app/           # pages et routes Next.js
  lib/prisma.ts  # client Prisma singleton
  generated/     # client généré (gitignored)
prisma/
  schema.prisma  # modèles User, Project, Task
```
