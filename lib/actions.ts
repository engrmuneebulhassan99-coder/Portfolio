"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq, ne, and } from "drizzle-orm";
import { put, del } from "@vercel/blob";
import { z } from "zod";
import { requireAdmin, signIn, signOut } from "@/auth";
import { getDb } from "./db";
import { messages, projects, settings } from "./db/schema";
import { getSettings } from "./queries";
import { slugify } from "./site";

export type FormState = { ok: boolean; message: string };

const ok = (message: string): FormState => ({ ok: true, message });
const fail = (message: string): FormState => ({ ok: false, message });

/* ------------------------------ Auth ------------------------------ */

export async function loginAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  if (!getDb()) {
    return fail("Database is not connected yet. Add Neon Postgres and DATABASE_URL, then seed the admin account (see README).");
  }
  try {
    await signIn("credentials", { email, password, redirectTo: "/admin" });
    return ok("Signed in.");
  } catch (error) {
    // NextAuth throws a redirect on success; rethrow it.
    if (error instanceof Error && error.message.includes("NEXT_REDIRECT")) throw error;
    return fail("Wrong email or password.");
  }
}

export async function logoutAction() {
  await signOut({ redirectTo: "/admin/login" });
}

/* --------------------------- Contact form -------------------------- */

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email.").max(255),
  phone: z.string().trim().max(60).optional().default(""),
  subject: z.string().trim().max(200).optional().default(""),
  message: z.string().trim().min(10, "Please write a little more detail.").max(4000),
});

// Best-effort in-memory rate limit (per serverless instance).
const contactHits = new Map<string, number[]>();

export async function submitContact(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  // Honeypot: bots fill the hidden "company" field.
  if (String(formData.get("company") ?? "").trim() !== "") {
    return ok("Thank you. Your message has been received.");
  }
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") ?? "",
    subject: formData.get("subject") ?? "",
    message: formData.get("message"),
  });
  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message ?? "Please check the form.");
  }

  const key = parsed.data.email.toLowerCase();
  const now = Date.now();
  const hits = (contactHits.get(key) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  if (hits.length >= 5) return fail("Too many messages. Please try again later or use WhatsApp.");
  hits.push(now);
  contactHits.set(key, hits);

  const db = getDb();
  if (!db) {
    return fail("The contact form is not connected to a database yet. Please use WhatsApp or email instead.");
  }
  try {
    await db.insert(messages).values(parsed.data);
  } catch {
    return fail("Could not save your message. Please use WhatsApp or email instead.");
  }

  // Optional email notification via Resend; never blocks the submission.
  const resendKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.CONTACT_NOTIFY_EMAIL;
  if (resendKey && notifyEmail) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: [notifyEmail],
          reply_to: parsed.data.email,
          subject: `New portfolio message: ${parsed.data.subject || "No subject"}`,
          text: `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\nPhone: ${parsed.data.phone}\n\n${parsed.data.message}`,
        }),
      });
    } catch {
      // Saved in DB already; notification failure is not user-facing.
    }
  }

  revalidatePath("/admin");
  revalidatePath("/admin/messages");
  return ok("Thank you. Your message has been received. Muneeb will reply soon.");
}

/* ----------------------------- Settings ---------------------------- */

async function upsertSetting(key: string, value: unknown) {
  const db = getDb();
  if (!db) throw new Error("Database not configured");
  await db
    .insert(settings)
    .values({ key, value, updatedAt: new Date() })
    .onConflictDoUpdate({ target: settings.key, set: { value, updatedAt: new Date() } });
}

function revalidatePublic() {
  for (const p of ["/", "/about", "/projects", "/what-i-do", "/contact"]) revalidatePath(p);
}

export async function saveSettings(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!(await requireAdmin())) return fail("Not authorized.");
  const schema = z.object({
    whatsappNumber: z.string().trim().regex(/^\d{10,15}$/, "WhatsApp number must be digits only, international format."),
    email: z.string().trim().email(),
    phoneDisplay: z.string().trim().min(5).max(40),
    instagram: z.string().trim().url().or(z.literal("")),
    tiktok: z.string().trim().url().or(z.literal("")),
    youtube: z.string().trim().url().or(z.literal("")),
  });
  const parsed = schema.safeParse({
    whatsappNumber: formData.get("whatsappNumber"),
    email: formData.get("email"),
    phoneDisplay: formData.get("phoneDisplay"),
    instagram: formData.get("instagram") ?? "",
    tiktok: formData.get("tiktok") ?? "",
    youtube: formData.get("youtube") ?? "",
  });
  if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "Invalid settings.");
  try {
    for (const [key, value] of Object.entries(parsed.data)) await upsertSetting(key, value);
  } catch {
    return fail("Could not save settings. Is the database connected?");
  }
  revalidatePublic();
  revalidatePath("/admin/settings");
  return ok("Settings saved.");
}

/* -------------------------------- CV ------------------------------- */

export async function uploadCv(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!(await requireAdmin())) return fail("Not authorized.");
  const file = formData.get("cv");
  if (!(file instanceof File) || file.size === 0) return fail("Please choose a PDF file.");
  if (file.type !== "application/pdf" || !file.name.toLowerCase().endsWith(".pdf")) {
    return fail("CV must be a PDF file.");
  }
  if (file.size > 10 * 1024 * 1024) return fail("CV PDF must be 10 MB or smaller.");
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return fail("Vercel Blob is not connected yet. Add a Blob store and BLOB_READ_WRITE_TOKEN (see README).");
  }
  try {
    const current = await getSettings();
    const blob = await put(`cv/${file.name}`, file, { access: "public", addRandomSuffix: true });
    await upsertSetting("cvUrl", blob.url);
    await upsertSetting("cvName", file.name);
    if (current.cvUrl && current.cvUrl !== blob.url) {
      try { await del(current.cvUrl); } catch { /* old file cleanup is best-effort */ }
    }
  } catch {
    return fail("CV upload failed. Check Blob storage and database connection.");
  }
  revalidatePublic();
  revalidatePath("/admin/cv");
  return ok("CV uploaded. The Download CV button is now visible on the website.");
}

export async function deleteCv(): Promise<void> {
  if (!(await requireAdmin())) return;
  const current = await getSettings();
  if (current.cvUrl && process.env.BLOB_READ_WRITE_TOKEN) {
    try { await del(current.cvUrl); } catch { /* best-effort */ }
  }
  try {
    await upsertSetting("cvUrl", "");
    await upsertSetting("cvName", "");
  } catch { /* ignore */ }
  revalidatePublic();
  revalidatePath("/admin/cv");
  redirect("/admin/cv");
}

/* ----------------------------- Projects ---------------------------- */

const projectSchema = z.object({
  title: z.string().trim().min(3).max(200),
  category: z.enum(["cad", "robotics", "drawing"]),
  shortDescription: z.string().trim().max(500).default(""),
  longDescription: z.string().trim().max(8000).default(""),
  problem: z.string().trim().max(4000).default(""),
  role: z.string().trim().max(200).default(""),
  tools: z.string().trim().max(300).default(""),
  process: z.string().trim().max(8000).default(""),
  result: z.string().trim().max(4000).default(""),
  projectDate: z.string().trim().max(40).default(""),
  externalLink: z.string().trim().url().or(z.literal("")).default(""),
  videoUrl: z.string().trim().url().or(z.literal("")).default(""),
});

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

async function uploadProjectImages(formData: FormData): Promise<string[]> {
  const files = formData.getAll("images").filter(
    (f): f is File => f instanceof File && f.size > 0,
  );
  if (!files.length) return [];
  if (files.length > 8) throw new Error("Maximum 8 images per project.");
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    throw new Error("Vercel Blob is not connected yet. Add a Blob store and BLOB_READ_WRITE_TOKEN (see README).");
  }
  const urls: string[] = [];
  for (const file of files) {
    if (!IMAGE_TYPES.includes(file.type)) throw new Error(`"${file.name}" is not a JPG, PNG, WebP or GIF image.`);
    if (file.size > 5 * 1024 * 1024) throw new Error(`"${file.name}" is larger than 5 MB.`);
    const blob = await put(`projects/${file.name}`, file, { access: "public", addRandomSuffix: true });
    urls.push(blob.url);
  }
  return urls;
}

async function uniqueSlug(base: string, excludeId?: number): Promise<string> {
  const db = getDb();
  if (!db) return base;
  let slug = base;
  let n = 2;
  for (;;) {
    const rows = await db
      .select({ id: projects.id })
      .from(projects)
      .where(excludeId ? and(eq(projects.slug, slug), ne(projects.id, excludeId)) : eq(projects.slug, slug))
      .limit(1);
    if (!rows.length) return slug;
    slug = `${base}-${n++}`;
  }
}

function parseProject(formData: FormData) {
  return projectSchema.safeParse({
    title: formData.get("title"),
    category: formData.get("category"),
    shortDescription: formData.get("shortDescription") ?? "",
    longDescription: formData.get("longDescription") ?? "",
    problem: formData.get("problem") ?? "",
    role: formData.get("role") ?? "",
    tools: formData.get("tools") ?? "",
    process: formData.get("process") ?? "",
    result: formData.get("result") ?? "",
    projectDate: formData.get("projectDate") ?? "",
    externalLink: formData.get("externalLink") ?? "",
    videoUrl: formData.get("videoUrl") ?? "",
  });
}

export async function createProject(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!(await requireAdmin())) return fail("Not authorized.");
  const db = getDb();
  if (!db) return fail("Database is not connected yet.");
  const parsed = parseProject(formData);
  if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "Please check the project form.");
  try {
    const images = await uploadProjectImages(formData);
    const slug = await uniqueSlug(slugify(parsed.data.title));
    await db.insert(projects).values({
      ...parsed.data,
      slug,
      images,
      featured: formData.get("featured") === "on",
      published: formData.get("published") === "on",
      sortOrder: Number(formData.get("sortOrder") ?? 0) || 0,
    });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Could not create project.");
  }
  revalidatePublic();
  revalidatePath("/admin/projects");
  redirect("/admin/projects");
}

export async function updateProject(id: number, _prev: FormState, formData: FormData): Promise<FormState> {
  if (!(await requireAdmin())) return fail("Not authorized.");
  const db = getDb();
  if (!db) return fail("Database is not connected yet.");
  const parsed = parseProject(formData);
  if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "Please check the project form.");
  try {
    const existing = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
    if (!existing.length) return fail("Project not found.");
    const keepImages = formData.getAll("keepImages").map(String).filter(Boolean);
    const newImages = await uploadProjectImages(formData);
    const images = [...keepImages, ...newImages].slice(0, 8);
    const slug = await uniqueSlug(slugify(parsed.data.title), id);
    await db
      .update(projects)
      .set({
        ...parsed.data,
        slug,
        images,
        featured: formData.get("featured") === "on",
        published: formData.get("published") === "on",
        sortOrder: Number(formData.get("sortOrder") ?? 0) || 0,
        updatedAt: new Date(),
      })
      .where(eq(projects.id, id));
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Could not update project.");
  }
  revalidatePublic();
  revalidatePath("/admin/projects");
  redirect("/admin/projects");
}

export async function deleteProject(id: number): Promise<void> {
  if (!(await requireAdmin())) return;
  const db = getDb();
  if (db) {
    try {
      const rows = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
      const images = rows[0]?.images ?? [];
      if (images.length && process.env.BLOB_READ_WRITE_TOKEN) {
        try { await del(images); } catch { /* best-effort */ }
      }
      await db.delete(projects).where(eq(projects.id, id));
    } catch { /* ignore */ }
  }
  revalidatePublic();
  revalidatePath("/admin/projects");
  redirect("/admin/projects");
}

/* ----------------------------- Messages ---------------------------- */

export async function toggleMessageRead(id: number, isRead: boolean): Promise<void> {
  if (!(await requireAdmin())) return;
  const db = getDb();
  if (db) {
    try { await db.update(messages).set({ isRead }).where(eq(messages.id, id)); } catch { /* ignore */ }
  }
  revalidatePath("/admin");
  revalidatePath("/admin/messages");
  revalidatePath(`/admin/messages/${id}`);
}

export async function deleteMessage(id: number): Promise<void> {
  if (!(await requireAdmin())) return;
  const db = getDb();
  if (db) {
    try { await db.delete(messages).where(eq(messages.id, id)); } catch { /* ignore */ }
  }
  revalidatePath("/admin");
  revalidatePath("/admin/messages");
  redirect("/admin/messages");
}
