# Muneeb Ul Hassan — Portfolio (SKY COM)

Complete portfolio website + admin panel, built to deploy on **Vercel**
(frontend, backend and database all on Vercel).

## Tech stack (selected for Vercel)

| Part | Technology |
|---|---|
| Frontend + backend | **Next.js (App Router) + TypeScript** — pages, API routes and server actions in one Vercel project |
| Styling | **Tailwind CSS** (white / pale-blue, royal blue `#0B5FD7`) |
| Database | **Neon Postgres** (Vercel Marketplace) + **Drizzle ORM** |
| File uploads | **Vercel Blob** (CV PDF + project images) |
| Admin login | **Auth.js (NextAuth) credentials** — single admin, bcrypt-hashed password in DB |
| Validation | **Zod** on every form |
| Email notification | **Resend** (optional — site works without it) |

## What is included

**Public pages**

- `/` Home — hero, skills strip, about, focus areas, featured projects, education, social, contact
- `/about` — story, toolkit table, education, social links, CV download (when uploaded)
- `/projects` — all published projects with category filters + search
- `/projects/[slug]` — project case study (problem, role, tools, process, images, video, result)
- `/what-i-do` — focus areas + design process
- `/contact` — working contact form (saved to database) + WhatsApp/email/phone
- Floating **WhatsApp button** on every public page (number `03449211845` → `wa.me/923449211845`, pre-filled message)
- **Download CV** button appears only after a CV is uploaded in admin
- **Light / dark theme** toggle (sun/moon button in header, admin and login):
  light is the approved white/blue design; dark uses the original portfolio's
  near-black (`#08090d`) + orange (`#ff6b2b`) palette. Choice is saved in
  `localStorage`; default for every new visitor is the white/light theme.
- If the database is empty/not connected, pages still render with honest
  "in preparation" project placeholders — no fake projects, stats or testimonials

**Admin panel** (`/admin`, login required)

- Dashboard: project count, unread messages, CV status
- Projects: add / edit / delete, category, case-study fields, multiple image
  uploads, featured toggle, publish/draft, sort order
- CV: upload / replace / delete PDF (validated: PDF only, max 10 MB)
- Messages: inbox, read/unread, detail, reply by email or WhatsApp, delete, CSV export
- Settings: WhatsApp number, email, phone, Instagram/TikTok/YouTube links

---

## Deploy on Vercel (step by step)

### 1. Push the code to GitHub

```bash
git init
git add .
git commit -m "Muneeb portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/muneeb-portfolio.git
git push -u origin main
```

(Or upload this folder through the GitHub website: New repository → uploading an existing file.)

### 2. Import the project in Vercel

1. Go to [vercel.com](https://vercel.com) → **Add New → Project**
2. Import the GitHub repository
3. Framework preset: **Next.js** (auto-detected). Do not change build settings.
4. Click **Deploy** (it will deploy even before the database is connected —
   the site shows placeholder projects until then).

### 3. Add Neon Postgres (database)

1. In your Vercel project: **Storage → Create Database → Neon (Postgres)** —
   or **Marketplace → Neon** and connect it to this project.
2. Vercel automatically adds `DATABASE_URL` to the project environment variables.
   Check it under **Settings → Environment Variables**.

### 4. Add Vercel Blob (file uploads)

1. **Storage → Create → Blob** store, connect it to this project.
2. Vercel adds `BLOB_READ_WRITE_TOKEN` automatically.

### 5. Set the remaining environment variables

In **Settings → Environment Variables** add:

| Variable | Value |
|---|---|
| `AUTH_SECRET` | Long random secret. Generate: `openssl rand -base64 32` |
| `ADMIN_EMAIL` | `engrmuneebulhassan99@gmail.com` |
| `ADMIN_PASSWORD` | A strong password (12+ characters) — used once by the seed script |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `923449211845` |
| `NEXT_PUBLIC_SITE_URL` | Your final URL, e.g. `https://muneeb.vercel.app` (after first deploy) |
| `RESEND_API_KEY` | *(optional)* Resend API key for contact email notifications |
| `CONTACT_NOTIFY_EMAIL` | *(optional)* `engrmuneebulhassan99@gmail.com` |

`DATABASE_URL` and `BLOB_READ_WRITE_TOKEN` come from steps 3–4.
See `.env.example` for the full list. **Never commit real secrets to GitHub.**

### 6. Create the database tables + admin account

Run these once from your computer (Node.js 20+ required), using the
`DATABASE_URL` value copied from Vercel:

```bash
npm install
cp .env.example .env.local
# Edit .env.local: paste DATABASE_URL, set ADMIN_EMAIL and ADMIN_PASSWORD
node --env-file=.env.local node_modules/drizzle-kit/bin.cjs migrate
node --env-file=.env.local scripts/seed-admin.mjs
```

- `migrate` creates the tables (`admins`, `projects`, `messages`, `settings`)
  from the SQL in `drizzle/`.
- `seed-admin` creates the admin login from `ADMIN_EMAIL` / `ADMIN_PASSWORD`
  (password stored only as a bcrypt hash). Re-running it resets the password.
- Alternative: `npm run db:push` with `DATABASE_URL` set pushes the schema
  directly without migration files.
- After seeding, you can delete `ADMIN_PASSWORD` from Vercel env vars
  (keep it only if you plan to re-seed). `ADMIN_EMAIL`/`ADMIN_PASSWORD` are
  not used by the running website, only by the seed script.

### 7. Redeploy and test

1. **Deployments → Redeploy** (so new env vars take effect).
2. Open the site: home, about, projects, what-i-do, contact.
3. Tap the green **WhatsApp** button — it should open chat to `03449211845`
   with a ready message.
4. Submit the contact form with a test message.
5. Go to `/admin/login`, sign in, check the message in **Messages**.
6. **CV** → upload the CV PDF → confirm "Download CV" appears on the site.
7. **Projects → Add Project** → add a real project with photos, tick
   *Published* and *Featured* → confirm it appears on Home and `/projects`.
8. **Settings** → confirm WhatsApp number `923449211845` and social links.

### Custom domain (optional)

**Settings → Domains** in Vercel, add the domain, update DNS as shown, then
set `NEXT_PUBLIC_SITE_URL` to the domain and redeploy.

---

## Local development

```bash
npm install
cp .env.example .env.local   # fill in values (Neon + Blob from Vercel, or leave DB empty to preview design)
npm run dev                  # http://localhost:3000
```

Useful commands:

```bash
npm run build          # production build
npm run typecheck      # TypeScript check
npm run db:generate    # generate a new migration after schema changes
npm run db:migrate     # apply migrations (needs DATABASE_URL)
npm run db:seed-admin  # create/reset admin (needs DATABASE_URL, ADMIN_EMAIL, ADMIN_PASSWORD)
```

Without `DATABASE_URL`, public pages render with placeholder projects and the
admin login shows a setup notice — useful for design preview only. Contact
form, uploads and admin need Neon + Blob connected.

## Security notes

- No default admin password exists in the code; the account is created only by
  the seed script from environment variables.
- All admin mutations check the session server-side; uploads are validated by
  type and size (images ≤ 5 MB, CV PDF ≤ 10 MB).
- Contact form has a honeypot field and basic rate limiting.
- Security headers are set in `next.config.mjs`; `/admin` is excluded from
  search indexing (robots + page metadata).

## Project structure

```
app/(public)/        Home, About, Projects, Project detail, What I Do, Contact
app/admin/           Login + protected admin (dashboard, projects, CV, messages, settings)
app/api/auth/        Auth.js route handler
components/          Header, footer, WhatsApp button, cards, forms
lib/db/              Drizzle schema + Neon client
lib/actions.ts       Server actions (contact, projects, CV, messages, settings)
lib/queries.ts       Database reads with graceful fallback
drizzle/             Generated SQL migrations
scripts/seed-admin.mjs
public/portrait.jpg  Muneeb's portrait
```
