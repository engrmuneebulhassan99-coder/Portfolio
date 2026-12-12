import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { logoutAction } from "@/lib/actions";
import ThemeToggle from "@/components/ThemeToggle";

export const dynamic = "force-dynamic";

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/cv", label: "CV" },
  { href: "/admin/messages", label: "Messages" },
  { href: "/admin/settings", label: "Settings" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <header className="border-b border-[var(--line)] bg-[var(--surface)]">
        <div className="mx-auto flex w-[94%] max-w-6xl flex-wrap items-center justify-between gap-3 py-4">
          <Link href="/admin" className="font-bold">
            <span className="text-[var(--accent)]">✦</span> Muneeb
            <span className="text-[var(--accent)]">.</span>
            <span className="ml-2 text-xs font-bold uppercase tracking-wider text-[var(--body)]">Admin</span>
          </Link>
          <nav aria-label="Admin navigation" className="flex flex-wrap items-center gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-1.5 text-[13px] font-bold text-[var(--heading-soft)] hover:bg-[var(--surface-soft)] hover:text-[var(--accent)]"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/" className="rounded-full px-3.5 py-1.5 text-[13px] font-bold text-[var(--heading-soft)] hover:bg-[var(--surface-soft)] hover:text-[var(--accent)]">
              View Site ↗
            </Link>
            <ThemeToggle className="ml-1" />
            <form action={logoutAction}>
              <button type="submit" className="rounded-full bg-[var(--accent-bg)] px-4 py-1.5 text-[13px] font-bold text-white hover:bg-[var(--accent-bg-hover)]">
                Logout
              </button>
            </form>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-[94%] max-w-6xl py-10">{children}</main>
    </div>
  );
}
