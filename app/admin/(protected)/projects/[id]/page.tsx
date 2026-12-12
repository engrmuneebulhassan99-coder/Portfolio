import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectForm } from "@/components/admin-forms";
import { updateProject } from "@/lib/actions";
import { getProjectById } from "@/lib/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Edit Project", robots: { index: false } };

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = await getProjectById(Number(id));
  if (!project) notFound();
  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/admin/projects" className="text-sm font-bold text-[var(--accent)] hover:underline">← All projects</Link>
      <h1 className="mb-8 mt-4 text-3xl font-extrabold tracking-tight">Edit Project</h1>
      <ProjectForm action={updateProject.bind(null, project.id)} project={project} submitLabel="Save Changes" />
    </div>
  );
}
