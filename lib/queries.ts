import { asc, desc, eq } from "drizzle-orm";
import { getDb } from "./db";
import { messages, projects, settings, type Project } from "./db/schema";
import { DEFAULT_SETTINGS, type SiteSettings } from "./site";

/** All queries fail soft: if Neon is not connected yet (or a query errors),
 *  public pages render with defaults/placeholders instead of crashing. */

export async function getSettings(): Promise<SiteSettings> {
  const db = getDb();
  if (!db) return DEFAULT_SETTINGS;
  try {
    const rows = await db.select().from(settings);
    const merged: Record<string, unknown> = { ...DEFAULT_SETTINGS };
    for (const row of rows) merged[row.key] = row.value;
    return merged as SiteSettings;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function getPublishedProjects(): Promise<Project[]> {
  const db = getDb();
  if (!db) return [];
  try {
    return await db
      .select()
      .from(projects)
      .where(eq(projects.published, true))
      .orderBy(asc(projects.sortOrder), desc(projects.createdAt));
  } catch {
    return [];
  }
}

export async function getFeaturedProjects(limit = 3): Promise<Project[]> {
  const all = await getPublishedProjects();
  const featured = all.filter((p) => p.featured);
  return (featured.length ? featured : all).slice(0, limit);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const db = getDb();
  if (!db) return null;
  try {
    const rows = await db
      .select()
      .from(projects)
      .where(eq(projects.slug, slug))
      .limit(1);
    const project = rows[0];
    return project && project.published ? project : null;
  } catch {
    return null;
  }
}

export async function getAllProjectsAdmin(): Promise<Project[]> {
  const db = getDb();
  if (!db) return [];
  try {
    return await db
      .select()
      .from(projects)
      .orderBy(asc(projects.sortOrder), desc(projects.createdAt));
  } catch {
    return [];
  }
}

export async function getProjectById(id: number): Promise<Project | null> {
  const db = getDb();
  if (!db) return null;
  try {
    const rows = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
    return rows[0] ?? null;
  } catch {
    return null;
  }
}

export async function getMessages() {
  const db = getDb();
  if (!db) return [];
  try {
    return await db.select().from(messages).orderBy(desc(messages.createdAt));
  } catch {
    return [];
  }
}

export async function getMessageById(id: number) {
  const db = getDb();
  if (!db) return null;
  try {
    const rows = await db.select().from(messages).where(eq(messages.id, id)).limit(1);
    return rows[0] ?? null;
  } catch {
    return null;
  }
}
