import type { Metadata } from "next";
import Link from "next/link";
import { getMessages } from "@/lib/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin Messages", robots: { index: false } };

export default async function AdminMessagesPage() {
  const messages = await getMessages();
  const unread = messages.filter((m) => !m.isRead).length;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Contact Messages</h1>
          <p className="mt-1 text-[var(--body)]">{unread} unread · {messages.length} total</p>
        </div>
        {messages.length > 0 && (
          <a href="/admin/messages/export" className="btn-outline">Export CSV ↓</a>
        )}
      </div>

      {messages.length === 0 ? (
        <div className="card mt-8 p-10 text-center">
          <p className="text-lg font-bold">No messages yet</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--body)]">
            When someone submits the contact form, their message will appear here.
          </p>
        </div>
      ) : (
        <div className="card mt-8 divide-y divide-[var(--line-soft)]">
          {messages.map((m) => (
            <Link key={m.id} href={`/admin/messages/${m.id}`} className="flex flex-wrap items-center justify-between gap-2 px-6 py-4 hover:bg-[var(--bg)]">
              <span className="min-w-0">
                <strong>{m.name}</strong>{" "}
                <span className="text-sm text-[var(--body)]">({m.email})</span>
                <span className="block truncate text-sm text-[var(--body)]">{m.subject || "No subject"} — {m.message}</span>
              </span>
              <span className="flex items-center gap-3">
                {!m.isRead && (
                  <span className="rounded-full bg-[var(--accent-bg)] px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">New</span>
                )}
                <span className="text-xs text-[var(--body)]">{new Date(m.createdAt).toLocaleString()}</span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
