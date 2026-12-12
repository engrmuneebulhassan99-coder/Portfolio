// Creates (or resets the password of) the single admin account.
// Usage:
//   DATABASE_URL=... ADMIN_EMAIL=... ADMIN_PASSWORD=... npm run db:seed-admin
// Locally you can put those values in .env.local and run:
//   node --env-file=.env.local scripts/seed-admin.mjs
import { neon } from "@neondatabase/serverless";
import bcrypt from "bcryptjs";

const url = process.env.DATABASE_URL;
const email = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD || "";

if (!url) {
  console.error("DATABASE_URL is not set.");
  process.exit(1);
}
if (!email || !email.includes("@")) {
  console.error("ADMIN_EMAIL is not set to a valid email.");
  process.exit(1);
}
if (password.length < 12) {
  console.error("ADMIN_PASSWORD must be at least 12 characters.");
  process.exit(1);
}

const sql = neon(url);
const hash = await bcrypt.hash(password, 12);

await sql`
  INSERT INTO admins (email, password_hash)
  VALUES (${email}, ${hash})
  ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash
`;

console.log(`Admin account ready for ${email}. Sign in at /admin/login`);
