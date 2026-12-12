import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteMessage, toggleMessageRead } from "@/lib/actions";
import { getMessageById } from "@/lib/queries";
import { whatsappLink } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Message", robots: { index: false } };

export default async function AdminMessageDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const message = await getMessageById(Number(id));
  if (!message) notFound();

  const phoneDigits = message.phone.replace(/\D/g, "");
  const replyText = `Assalamualaikum ${message.name}, thank you for contacting me through my portfolio.`;

  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/admin/messages" className="text-sm font-bold text-[var(--accent)] hover:underline">← All messages</Link>
      <div className="card mt-5 p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">{message.subject || "No subject"}</h1>
            <p className="mt-1 text-sm text-[var(--body)]">{new Date(message.createdAt).toLocaleString()}</p>
          </div>
          {!message.isRead && (
            <span className="rounded-full bg-[var(--accent-bg)] px-3 py-1 text-[10px] font-bold uppercase text-white">New</span>
          )}
        </div>

        <dl className="mt-7 grid gap-4 border-t border-[var(--line-soft)] pt-6 sm:grid-cols-3">
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">Name</dt>
            <dd className="mt-1 font-semibold">{message.name}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">Email</dt>
            <dd className="mt-1 break-words font-semibold">{message.email}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">Phone / WhatsApp</dt>
            <dd className="mt-1 font-semibold">{message.phone || "—"}</dd>
          </div>
        </dl>

        <div className="mt-7 whitespace-pre-wrap rounded-xl bg-[var(--bg)] p-5 leading-relaxed text-[var(--heading-soft)]">
          {message.message}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${message.email}?subject=${encodeURIComponent("Re: " + (message.subject || "Your message"))}`} className="btn-primary">
            Reply by Email
          </a>
          {phoneDigits.length >= 10 && (
            <a href={whatsappLink(phoneDigits, replyText)} target="_blank" rel="noopener noreferrer" className="btn-primary !bg-[#25d366] hover:!bg-[#1eb856]">
              Reply on WhatsApp
            </a>
          )}
          <form action={toggleMessageRead.bind(null, message.id, !message.isRead)}>
            <button type="submit" className="btn-outline">
              Mark as {message.isRead ? "Unread" : "Read"}
            </button>
          </form>
          <form action={deleteMessage.bind(null, message.id)}>
            <button type="submit" className="rounded-full border border-red-200 bg-[var(--surface)] px-5 py-2.5 text-sm font-bold text-red-600 hover:bg-red-50">
              Delete
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
