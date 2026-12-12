"use client";

import { useActionState, useMemo, useState } from "react";
import { submitContact, type FormState } from "@/lib/actions";
import type { Project } from "@/lib/db/schema";
import { CATEGORIES } from "@/lib/site";
import { PLACEHOLDER_PROJECTS, PlaceholderCard, ProjectCard } from "./site";

const initial: FormState = { ok: false, message: "" };

export function FormMessage({ state }: { state: FormState }) {
  if (!state.message) return null;
  return (
    <p
      role="status"
      className={`rounded-xl border px-4 py-3 text-sm font-medium ${
        state.ok
          ? "border-green-200 bg-green-50 text-green-800"
          : "border-red-200 bg-red-50 text-red-700"
      }`}
    >
      {state.message}
    </p>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initial);
  return (
    <form action={action} className="card grid gap-4 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="name">Your name *</label>
          <input id="name" name="name" required className="input" placeholder="Full name" autoComplete="name" />
        </div>
        <div>
          <label className="label" htmlFor="email">Email *</label>
          <input id="email" name="email" type="email" required className="input" placeholder="you@example.com" autoComplete="email" />
        </div>
        <div>
          <label className="label" htmlFor="phone">Phone / WhatsApp</label>
          <input id="phone" name="phone" className="input" placeholder="+92 ..." autoComplete="tel" />
        </div>
        <div>
          <label className="label" htmlFor="subject">Subject</label>
          <input id="subject" name="subject" className="input" placeholder="Project, internship, collaboration..." />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="message">Message *</label>
        <textarea id="message" name="message" required rows={6} className="input" placeholder="Write your message..." />
      </div>
      {/* Honeypot: hidden from people, bots fill it in */}
      <div className="hidden" aria-hidden="true">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <FormMessage state={state} />
      <button type="submit" disabled={pending} className="btn-primary justify-self-start disabled:opacity-60">
        {pending ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (filter !== "all" && p.category !== filter) return false;
      if (!q) return true;
      return [p.title, p.shortDescription, p.tools]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [projects, filter, query]);

  const placeholders = PLACEHOLDER_PROJECTS.filter(
    (p) => filter === "all" || p.category === filter,
  );

  return (
    <div>
      <div className="mb-8 flex flex-col items-center gap-4">
        <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter projects">
          {[{ value: "all", label: "All" }, ...CATEGORIES].map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setFilter(cat.value)}
              className={
                filter === cat.value
                  ? "rounded-full bg-[var(--accent-bg)] px-5 py-2 text-[13px] font-bold text-white"
                  : "rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-5 py-2 text-[13px] font-bold text-[var(--heading-soft)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              }
            >
              {cat.label}
            </button>
          ))}
        </div>
        {projects.length > 0 && (
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects"
            className="input max-w-sm !rounded-full"
          />
        )}
      </div>

      {projects.length === 0 ? (
        <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {placeholders.map((p) => (
              <PlaceholderCard key={p.title} {...p} />
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-xl text-center text-sm text-[var(--body)]">
            Real project case studies are being prepared. They will appear here with photos,
            design process and results as each project is documented.
          </p>
        </>
      ) : visible.length === 0 ? (
        <p className="py-10 text-center text-[var(--body)]">No projects match your search.</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      )}
    </div>
  );
}
