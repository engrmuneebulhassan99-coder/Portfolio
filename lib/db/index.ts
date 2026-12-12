import { neon } from "@neondatabase/serverless";
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import * as schema from "./schema";

let cached: NeonHttpDatabase<typeof schema> | null | undefined;

/** Returns the Drizzle client, or null when DATABASE_URL is not configured.
 *  Public pages use this to render honest placeholders before Neon is connected. */
export function getDb(): NeonHttpDatabase<typeof schema> | null {
  if (cached !== undefined) return cached;
  const url = process.env.DATABASE_URL;
  if (!url || url.includes("user:password@host")) {
    cached = null;
    return cached;
  }
  cached = drizzle(neon(url), { schema });
  return cached;
}

export function isDbConfigured(): boolean {
  return getDb() !== null;
}
