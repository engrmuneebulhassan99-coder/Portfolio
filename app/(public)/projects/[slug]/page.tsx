import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlueprintMotif } from "@/components/site";
import { getProjectBySlug } from "@/lib/queries";
import { categoryLabel } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project" };
  return {
    title: project.title,
    description: project.shortDescription || undefined,
  };
}

function videoEmbed(url: string): string | null {
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}`;
  return null;
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const embed = project.videoUrl ? videoEmbed(project.videoUrl) : null;
  const facts: Array<[string, string]> = [
    ["Category", categoryLabel(project.category)],
    ["My role", project.role],
    ["Tools", project.tools],
    ["Date", project.projectDate],
  ].filter(([, v]) => v) as Array<[string, string]>;

  const sections: Array<[string, string]> = [
    ["The problem", project.problem],
    ["About this project", project.longDescription],
    ["Design process", project.process],
    ["Result", project.result],
  ].filter(([, v]) => v) as Array<[string, string]>;

  return (
    <section className="glow-bg pb-24 pt-32 sm:pt-36">
      <div className="mx-auto w-[92%] max-w-4xl">
        <Link href="/projects" className="text-sm font-bold text-[var(--accent)] hover:underline">
          ← All projects
        </Link>
        <p className="eyebrow mt-8">{categoryLabel(project.category)}</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{project.title}</h1>
        {project.shortDescription && (
          <p className="mt-4 text-lg leading-relaxed text-[var(--body)]">{project.shortDescription}</p>
        )}

        <div className="blueprint relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-[var(--line)]">
          {project.images?.[0] ? (
            <Image src={project.images[0]} alt={project.title} fill className="object-cover" sizes="896px" priority />
          ) : (
            <div className="flex h-full items-center justify-center">
              <BlueprintMotif category={project.category} />
            </div>
          )}
        </div>

        {project.images && project.images.length > 1 && (
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {project.images.slice(1).map((src, i) => (
              <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[var(--line)]">
                <Image src={src} alt={`${project.title} image ${i + 2}`} fill className="object-cover" sizes="300px" />
              </div>
            ))}
          </div>
        )}

        {facts.length > 0 && (
          <div className="card mt-10 grid gap-5 p-6 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(([label, value]) => (
              <div key={label}>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">{label}</p>
                <p className="mt-1.5 font-semibold">{value}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 grid gap-10">
          {sections.map(([title, body]) => (
            <div key={title}>
              <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
              {body.split(/\n{2,}/).map((para, i) => (
                <p key={i} className="mt-3 leading-relaxed text-[var(--body)]">{para}</p>
              ))}
            </div>
          ))}
        </div>

        {embed && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold tracking-tight">Project video</h2>
            <div className="mt-4 aspect-video overflow-hidden rounded-2xl border border-[var(--line)]">
              <iframe
                src={embed}
                title={`${project.title} video`}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}

        <div className="mt-12 flex flex-wrap gap-3">
          {project.externalLink && (
            <a href={project.externalLink} target="_blank" rel="noopener noreferrer" className="btn-primary">
              View Project Link ↗
            </a>
          )}
          {project.videoUrl && !embed && (
            <a href={project.videoUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
              Watch Video ↗
            </a>
          )}
          <Link href="/contact" className="btn-outline">Discuss a Similar Idea</Link>
        </div>
      </div>
    </section>
  );
}
