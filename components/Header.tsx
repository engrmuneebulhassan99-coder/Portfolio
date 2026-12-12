"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/what-i-do", label: "What I Do" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex w-[92%] max-w-6xl items-center justify-between gap-4 py-5">
        <Link href="/" className="flex items-baseline gap-1.5" aria-label="Muneeb home">
          <span className="text-[var(--accent)]" aria-hidden="true">✦</span>
          <span className="text-xl font-bold tracking-tight text-[var(--ink)]">
            Muneeb<span className="text-[var(--accent)]">.</span>
          </span>
          <span className="ml-1 hidden text-[10px] font-bold tracking-[0.18em] text-[var(--body)] sm:inline">
            SKY COM
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)]/80 p-1.5 backdrop-blur md:flex"
        >
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                isActive(link.href)
                  ? "rounded-full bg-[var(--accent-bg)] px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white"
                  : "rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--heading-soft)] hover:text-[var(--accent)]"
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/contact" className="btn-primary hidden !px-5 !py-2.5 text-[13px] sm:inline-flex">
            Contact Me
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-lg leading-none md:hidden"
          >
            {open ? "×" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile navigation" className="mx-auto w-[92%] max-w-6xl pb-4 md:hidden">
          <div className="card flex flex-col p-3 shadow-lg shadow-blue-100">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={
                  isActive(link.href)
                    ? "rounded-xl bg-[var(--accent-bg)] px-4 py-3 text-sm font-bold uppercase tracking-wider text-white"
                    : "rounded-xl px-4 py-3 text-sm font-bold uppercase tracking-wider text-[var(--heading-soft)]"
                }
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
