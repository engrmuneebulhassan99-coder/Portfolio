import type { Metadata } from "next";
import { ProjectExplorer } from "@/components/forms";
import { getPublishedProjects } from "@/lib/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Projects" };

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();
  return (
    <section className="glow-bg min-h-screen pb-24 pt-32 sm:pt-36">
      <div className="mx-auto w-[92%] max-w-6xl">
        <div className="mb-10 text-center">
          <p className="eyebrow">Portfolio</p>
          <h1 className="mx-auto mt-3 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            Projects that show my <span className="text-[var(--accent)]">design work</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-[var(--body)]">
            Each project is documented as a case study: the problem, my role, the
            tools, the process and the result.
          </p>
        </div>
        <ProjectExplorer projects={projects} />
      </div>
    </section>
  );
}
