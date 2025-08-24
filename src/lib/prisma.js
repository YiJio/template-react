// libraries
import { PrismaClient } from '@/generated/prisma/client'; // or some path

const globalForPrisma = globalThis;

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query'], // optional
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;