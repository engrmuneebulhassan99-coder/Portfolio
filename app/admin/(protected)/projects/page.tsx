import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { deleteProject } from "@/lib/actions";
import { getAllProjectsAdmin } from "@/lib/queries";
import { categoryLabel } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin Projects", robots: { index: false } };

export default async function AdminProjectsPage() {
  const projects = await getAllProjectsAdmin();
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Projects</h1>
          <p className="mt-1 text-[var(--body)]">Add real projects here. Published projects appear on the website.</p>
        </div>
        <Link href="/admin/projects/new" className="btn-primary">+ Add Project</Link>
      </div>

      {projects.length === 0 ? (
        <div className="card mt-8 p-10 text-center">
          <p className="text-lg font-bold">No projects yet</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--body)]">
            The website is showing honest "in preparation" placeholders. Add the first
            real project with photos, tools and a short case study.
          </p>
          <Link href="/admin/projects/new" className="btn-primary mt-6">Add First Project</Link>
        </div>
      ) : (
        <div className="card mt-8 divide-y divide-[var(--line-soft)]">
          {projects.map((p) => (
            <div key={p.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
              <div className="blueprint relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border border-[var(--line)]">
                {p.images?.[0] && <Image src={p.images[0]} alt={p.title} fill className="object-cover" sizes="96px" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold">{p.title}</p>
                <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {categoryLabel(p.category)}
                  {p.featured && " · Featured"}
                  {!p.published && " · Draft"}
                </p>
                <p className="mt-0.5 truncate text-sm text-[var(--body)]">/projects/{p.slug}</p>
              </div>
              <div className="flex items-center gap-2">
                {p.published && (
                  <Link href={`/projects/${p.slug}`} className="btn-outline !px-4 !py-2 text-xs">View</Link>
                )}
                <Link href={`/admin/projects/${p.id}`} className="btn-outline !px-4 !py-2 text-xs">Edit</Link>
                <form action={deleteProject.bind(null, p.id)}>
                  <button type="submit" className="rounded-full border border-red-200 bg-[var(--surface)] px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50">
                    Delete
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
