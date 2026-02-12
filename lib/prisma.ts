
import { PrismaClient } from "@prisma/client";
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

const connectionString = `${process.env.DATABASE_URL}`;

const globalForPrisma = globalThis as unknown as { prismaGlobal: PrismaClient };

const createPrismaClient = () => {
    const pool = new Pool({ connectionString });
    const adapter = new PrismaPg(pool);
    return new PrismaClient({ adapter, log: ['query', 'error', 'warn'] });
};

export const prisma = globalForPrisma.prismaGlobal || createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prismaGlobal = prisma;
