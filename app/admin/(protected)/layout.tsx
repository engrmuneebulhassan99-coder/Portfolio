import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { logoutAction } from "@/lib/actions";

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
    <div className="min-h-screen bg-[#f7f9fc]">
      <header className="border-b border-[#d6e4f5] bg-white">
        <div className="mx-auto flex w-[94%] max-w-6xl flex-wrap items-center justify-between gap-3 py-4">
          <Link href="/admin" className="font-bold">
            <span className="text-[#0b5fd7]">✦</span> Muneeb
            <span className="text-[#0b5fd7]">.</span>
            <span className="ml-2 text-xs font-bold uppercase tracking-wider text-[#4b5565]">Admin</span>
          </Link>
          <nav aria-label="Admin navigation" className="flex flex-wrap items-center gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-1.5 text-[13px] font-bold text-[#24344d] hover:bg-[#eef5fd] hover:text-[#0b5fd7]"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/" className="rounded-full px-3.5 py-1.5 text-[13px] font-bold text-[#24344d] hover:bg-[#eef5fd] hover:text-[#0b5fd7]">
              View Site ↗
            </Link>
            <form action={logoutAction}>
              <button type="submit" className="rounded-full bg-[#0b5fd7] px-4 py-1.5 text-[13px] font-bold text-white hover:bg-[#094eae]">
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
