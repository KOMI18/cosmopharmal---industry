// lib/prisma.ts
import path from 'node:path';
import { PrismaClient } from '@/generated/prisma/client.js';
import { PrismaLibSql } from '@prisma/adapter-libsql';

declare global {
  var prisma: PrismaClient | undefined;
}

// Avant Prisma 7, un chemin SQLite relatif (« file:./dev.db ») était résolu depuis le
// dossier prisma/. Avec l'adaptateur libsql, il est résolu depuis le dossier courant,
// ce qui pointait vers un dev.db vide à la racine. On garde l'ancien comportement.
function resolveDatabaseUrl(): string {
  const url = process.env.DATABASE_URL ?? 'file:./dev.db';
  if (!url.startsWith('file:')) return url;
  const filePath = url.slice('file:'.length);
  if (path.isAbsolute(filePath)) return url;
  return `file:${path.join(process.cwd(), 'prisma', filePath)}`;
}

const adapter = new PrismaLibSql({ url: resolveDatabaseUrl() });

const prisma: PrismaClient = (() => {
  if (process.env.NODE_ENV === 'production') {
    return new PrismaClient({ adapter });
  }
  if (!global.prisma) {
    global.prisma = new PrismaClient({ adapter });
  }
  return global.prisma;
})();

export default prisma;
