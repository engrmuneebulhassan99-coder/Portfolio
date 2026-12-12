import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/admin-forms";
import ThemeToggle from "@/components/ThemeToggle";
import { isDbConfigured } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin Login", robots: { index: false } };

export default function AdminLoginPage() {
  const dbReady = isDbConfigured();
  return (
    <main className="glow-bg relative flex min-h-screen items-center justify-center px-4 py-16">
      <ThemeToggle className="absolute right-5 top-5" />
      <div className="card w-full max-w-md p-8 shadow-xl shadow-blue-100">
        <p className="text-center text-xl font-bold">
          <span className="text-[var(--accent)]">✦</span> Muneeb<span className="text-[var(--accent)]">.</span>
        </p>
        <h1 className="mt-2 text-center text-2xl font-extrabold tracking-tight">Admin Login</h1>
        <p className="mb-7 mt-2 text-center text-sm text-[var(--body)]">
          Manage projects, CV and contact messages.
        </p>
        {!dbReady && (
          <p className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            Database is not connected yet. Add Neon Postgres on Vercel, set
            DATABASE_URL, run migrations and seed the admin account — steps are in
            the README.
          </p>
        )}
        <LoginForm />
        <p className="mt-6 text-center text-sm">
          <Link href="/" className="font-semibold text-[var(--accent)] hover:underline">
            ← Back to website
          </Link>
        </p>
      </div>
    </main>
  );
}
