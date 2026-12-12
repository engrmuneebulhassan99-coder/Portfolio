import type { Metadata } from "next";
import Link from "next/link";
import { isDbConfigured } from "@/lib/db";
import { getAllProjectsAdmin, getMessages, getSettings } from "@/lib/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin Dashboard", robots: { index: false } };

export default async function AdminDashboard() {
  const [projects, messages, settings] = await Promise.all([
    getAllProjectsAdmin(),
    getMessages(),
    getSettings(),
  ]);
  const unread = messages.filter((m) => !m.isRead).length;
  const published = projects.filter((p) => p.published).length;

  const cards = [
    { label: "Projects", value: String(projects.length), sub: `${published} published`, href: "/admin/projects" },
    { label: "Unread messages", value: String(unread), sub: `${messages.length} total messages`, href: "/admin/messages" },
    { label: "CV", value: settings.cvUrl ? "Uploaded" : "Not uploaded", sub: settings.cvName || "Download button hidden until uploaded", href: "/admin/cv" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-extrabold tracking-tight">Dashboard</h1>
      <p className="mt-2 text-[var(--body)]">Manage Muneeb&apos;s portfolio: projects, CV and contact messages.</p>

      {!isDbConfigured() && (
        <p className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Database is not connected yet, so counts below are empty. Follow the README
          to add Neon Postgres on Vercel and seed the admin account.
        </p>
      )}

      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        {cards.map((card) => (
          <Link key={card.label} href={card.href} className="card block p-6 transition hover:-translate-y-0.5 hover:!border-[var(--line-accent)]">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">{card.label}</p>
            <p className="mt-2 text-3xl font-extrabold tracking-tight">{card.value}</p>
            <p className="mt-1 text-sm text-[var(--body)]">{card.sub}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/admin/projects/new" className="btn-primary">+ Add Project</Link>
        <Link href="/admin/cv" className="btn-outline">Upload CV</Link>
        <Link href="/admin/messages" className="btn-outline">View Messages</Link>
      </div>

      {messages.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold">Latest messages</h2>
          <div className="card mt-4 divide-y divide-[var(--line-soft)]">
            {messages.slice(0, 5).map((m) => (
              <Link key={m.id} href={`/admin/messages/${m.id}`} className="flex flex-wrap items-center justify-between gap-2 px-6 py-4 hover:bg-[var(--bg)]">
                <span>
                  <strong>{m.name}</strong>{" "}
                  <span className="text-sm text-[var(--body)]">— {m.subject || "No subject"}</span>
                  {!m.isRead && (
                    <span className="ml-2 rounded-full bg-[var(--accent-bg)] px-2 py-0.5 text-[10px] font-bold uppercase text-white">New</span>
                  )}
                </span>
                <span className="text-xs text-[var(--body)]">{new Date(m.createdAt).toLocaleString()}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
