import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient() {
  const user = process.env.MYSQL_USER;
  const password = process.env.MYSQL_PASSWORD;
  const database = process.env.MYSQL_DATABASE;

  if (!user || !password || !database) {
    throw new Error(
      "MYSQL_USER, MYSQL_PASSWORD, and MYSQL_DATABASE must be set",
    );
  }

  const adapter = new PrismaMariaDb({
    host: "localhost",
    port: 3306,
    connectionLimit: 5,
    user,
    password,
    database,
  });

  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
