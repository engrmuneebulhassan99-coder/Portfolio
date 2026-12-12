import Link from "next/link";

export default function NotFound() {
  return (
    <main className="glow-bg flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Page not found</h1>
      <p className="mt-3 text-[var(--body)]">This page does not exist or the project is not published yet.</p>
      <Link href="/" className="btn-primary mt-7">Back to Home</Link>
    </main>
  );
}
