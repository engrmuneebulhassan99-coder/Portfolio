import type { Metadata } from "next";
import Link from "next/link";
import { ProjectForm } from "@/components/admin-forms";
import { createProject } from "@/lib/actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Add Project", robots: { index: false } };

export default function NewProjectPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/admin/projects" className="text-sm font-bold text-[var(--accent)] hover:underline">← All projects</Link>
      <h1 className="mb-8 mt-4 text-3xl font-extrabold tracking-tight">Add Project</h1>
      <ProjectForm action={createProject} submitLabel="Create Project" />
    </div>
  );
}
