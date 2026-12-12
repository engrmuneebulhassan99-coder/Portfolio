import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { admins } from "@/lib/db/schema";

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  session: { strategy: "jwt", maxAge: 60 * 60 * 24 * 7 },
  pages: { signIn: "/admin/login" },
  providers: [
    Credentials({
      name: "Admin",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(raw) {
        const parsed = credentialsSchema.safeParse(raw);
        if (!parsed.success) return null;
        const db = getDb();
        if (!db) return null;
        try {
          const rows = await db
            .select()
            .from(admins)
            .where(eq(admins.email, parsed.data.email.toLowerCase()))
            .limit(1);
          const admin = rows[0];
          if (!admin) return null;
          const ok = await bcrypt.compare(parsed.data.password, admin.passwordHash);
          if (!ok) return null;
          return { id: String(admin.id), email: admin.email, name: "Admin" };
        } catch {
          return null;
        }
      },
    }),
  ],
  callbacks: {
    authorized({ auth: session, request }) {
      const isAdminArea = request.nextUrl.pathname.startsWith("/admin");
      const isLogin = request.nextUrl.pathname === "/admin/login";
      if (isAdminArea && !isLogin) return !!session?.user;
      return true;
    },
  },
});

/** Throws/redirect helper for server actions: returns session or null. */
export async function requireAdmin() {
  const session = await auth();
  return session?.user ? session : null;
}
