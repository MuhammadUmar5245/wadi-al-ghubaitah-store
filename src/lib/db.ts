import "server-only";
import { copyFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { PrismaClient } from "@prisma/client";

/**
 * Vercel demo deployment: the serverless filesystem is read-only except /tmp.
 * The build creates and seeds prisma/demo.db (see the "vercel-build" script);
 * at runtime it is copied to /tmp so the app can write to it. Data therefore
 * resets whenever a new serverless instance starts — acceptable for a demo.
 */
function prepareVercelDatabase() {
  if (!process.env.VERCEL) return;
  const target = "/tmp/wadi.db";
  if (!existsSync(target)) {
    copyFileSync(join(process.cwd(), "prisma", "demo.db"), target);
  }
  process.env.DATABASE_URL = `file:${target}`;
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createClient() {
  prepareVercelDatabase();
  return new PrismaClient({ log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"] });
}

export const db = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
