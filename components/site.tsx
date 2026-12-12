import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/db/schema";
import { categoryLabel, whatsappLink, type SiteSettings } from "@/lib/site";

/* ------------------------- WhatsApp float ------------------------- */

export function WhatsAppButton({ number }: { number: string }) {
  return (
    <a
      href={whatsappLink(number)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Muneeb on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-[#25d366] py-3 pl-4 pr-5 font-semibold text-white shadow-lg shadow-green-600/30 transition hover:-translate-y-0.5 hover:bg-[#1eb856]"
    >
      <svg viewBox="0 0 32 32" className="h-6 w-6 fill-current" aria-hidden="true">
        <path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.3 7.1L4 29l7.2-2.3c1.5.8 3.1 1.2 4.8 1.2 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.8c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.2 1 1-3.1-.2-.3c-.9-1.4-1.3-3-1.3-4.7C7.7 10.6 11.4 6.9 16 6.9s8.3 3.7 8.3 8.3-3.7 9.6-8.3 9.6zm4.6-6.9c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a10.4 10.4 0 0 1-5.1-4.4c-.4-.7.4-.6 1-2.1.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 3.9a16.7 16.7 0 0 0 6.3 5.6c1.6.8 2.2.9 3 .7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.5-.3z" />
      </svg>
      <span className="hidden text-sm sm:inline">WhatsApp us</span>
    </a>
  );
}

/* ------------------------------ Footer ----------------------------- */

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surface)]">
      <div className="mx-auto flex w-[92%] max-w-6xl flex-wrap items-center justify-between gap-4 py-8 text-sm text-[var(--body)]">
        <p>
          <span className="font-bold text-[var(--ink)]">Muneeb Ul Hassan</span> · SKY COM
        </p>
        <p>Mechatronics · CAD · Robotics — Swabi, Pakistan</p>
        <div className="flex gap-5 font-semibold">
          {settings.instagram && <a className="hover:text-[var(--accent)]" href={settings.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>}
          {settings.tiktok && <a className="hover:text-[var(--accent)]" href={settings.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>}
          {settings.youtube && <a className="hover:text-[var(--accent)]" href={settings.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>}
        </div>
        <p>© {new Date().getFullYear()} Muneeb Ul Hassan</p>
      </div>
    </footer>
  );
}

/* --------------------------- Project card -------------------------- */

export function ProjectCard({ project }: { project: Project }) {
  const cover = project.images?.[0];
  return (
    <article className="card overflow-hidden">
      <Link href={`/projects/${project.slug}`} className="block">
        <div className="blueprint relative aspect-[16/10] overflow-hidden">
          {cover ? (
            <Image src={cover} alt={project.title} fill className="object-cover" sizes="(max-width:768px) 100vw, 33vw" />
          ) : (
            <div className="flex h-full items-center justify-center">
              <BlueprintMotif category={project.category} />
            </div>
          )}
        </div>
        <div className="relative p-5 pr-16">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
            {categoryLabel(project.category)}
          </p>
          <h3 className="mt-1.5 text-lg font-bold leading-snug">{project.title}</h3>
          {project.shortDescription && (
            <p className="mt-2 line-clamp-2 text-sm text-[var(--body)]">{project.shortDescription}</p>
          )}
          <span className="absolute bottom-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent-bg)] text-white" aria-hidden="true">
            ↗
          </span>
        </div>
      </Link>
    </article>
  );
}

export function BlueprintMotif({ category }: { category: string }) {
  const stroke = "currentColor";
  if (category === "robotics") {
    return (
      <svg viewBox="0 0 120 90" className="h-24 w-32 text-[var(--accent)]" fill="none" stroke={stroke} strokeWidth="2" aria-hidden="true">
        <circle cx="28" cy="72" r="10" /><path d="M28 72 L58 38 L92 48" /><circle cx="58" cy="38" r="7" />
        <circle cx="92" cy="48" r="6" /><path d="M92 48 L104 34 M92 48 L106 54" /><path d="M12 84 H108" strokeDasharray="4 5" />
      </svg>
    );
  }
  if (category === "drawing") {
    return (
      <svg viewBox="0 0 120 90" className="h-24 w-32 text-[var(--accent)]" fill="none" stroke={stroke} strokeWidth="2" aria-hidden="true">
        <rect x="24" y="14" width="72" height="56" /><circle cx="60" cy="42" r="16" /><circle cx="60" cy="42" r="5" />
        <path d="M24 80 H96 M24 76 v8 M96 76 v8" /><path d="M60 14 V70 M24 42 H96" strokeDasharray="4 5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 90" className="h-24 w-32 text-[var(--accent)]" fill="none" stroke={stroke} strokeWidth="2" aria-hidden="true">
      <circle cx="60" cy="45" r="24" /><circle cx="60" cy="45" r="9" />
      <path d="M60 12v12M60 66v12M27 45h12M81 45h12M37 22l8 8M75 60l8 8M83 22l-8 8M45 60l-8 8" />
    </svg>
  );
}

/** Honest placeholder cards shown until real projects are added in admin. */
export const PLACEHOLDER_PROJECTS = [
  {
    category: "cad",
    title: "SolidWorks project — in preparation",
    text: "Model images, assembly details and design decisions will be shown here once the project is documented.",
  },
  {
    category: "robotics",
    title: "Robotics project — in preparation",
    text: "Mechanism, electronics, control approach and a working video will be shown here.",
  },
  {
    category: "drawing",
    title: "AutoCAD drawing — in preparation",
    text: "Drawing sheets, dimensions and the purpose of the design will be shown here.",
  },
];

export function PlaceholderCard({ category, title, text }: (typeof PLACEHOLDER_PROJECTS)[number]) {
  return (
    <article className="card overflow-hidden">
      <div className="blueprint flex aspect-[16/10] items-center justify-center">
        <BlueprintMotif category={category} />
      </div>
      <div className="relative p-5 pr-16">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
          {categoryLabel(category)}
        </p>
        <h3 className="mt-1.5 text-lg font-bold leading-snug">{title}</h3>
        <p className="mt-2 text-sm text-[var(--body)]">{text}</p>
        <span className="absolute bottom-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--chip)] text-[var(--accent)]" aria-hidden="true">
          ↗
        </span>
      </div>
    </article>
  );
}

/* ------------------------- Shared sections ------------------------- */

export const FOCUS_AREAS = [
  {
    title: "SolidWorks Modelling",
    text: "Creating 3D mechanical parts and checking how they fit and move before anything is built.",
    icon: "M12 3v3m0 12v3M3 12h3m12 0h3M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  },
  {
    title: "Assemblies & Mechanisms",
    text: "Joining parts into assemblies and studying mechanisms — linkages, joints and motion.",
    icon: "M7 7h4v4H7zM13 13h4v4h-4zM11 9h6M9 15h4",
  },
  {
    title: "AutoCAD Drafting",
    text: "Turning a design idea into clear 2D drawings that another person can understand and use.",
    icon: "M4 20L20 4M4 20h6M4 20v-6M14 4h6v6",
  },
  {
    title: "Technical Drawing",
    text: "Dimensions, views and details documented properly so a design can be reviewed or made.",
    icon: "M5 4h14v16H5zM5 9h14M9 9v11M9 14h6",
  },
  {
    title: "Robotics & Automation",
    text: "How sensors, motors and control systems combine with mechanics into machines that move.",
    icon: "M7 10h10v8H7zM12 10V6M9 6h6M10 14h.01M14 14h.01M5 21h14",
  },
  {
    title: "Website Design & Communication",
    text: "Presenting engineering work clearly online — layout, teamwork and presentation skills.",
    icon: "M4 5h16v11H4zM4 9h16M9 20h6M12 16v4",
  },
];

export function FocusCards() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {FOCUS_AREAS.map((area) => (
        <article key={area.title} className="card p-6">
          <svg viewBox="0 0 24 24" className="h-8 w-8 text-[var(--ink)]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={area.icon} />
          </svg>
          <h3 className="mt-4 text-[17px] font-bold">{area.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--body)]">{area.text}</p>
        </article>
      ))}
    </div>
  );
}

export const EDUCATION = [
  {
    period: "2025 — Present",
    title: "BSc Mechatronics Engineering",
    place: "University of Engineering and Technology, Peshawar",
  },
  {
    period: "2023 — 2025",
    title: "FSc",
    place: "Islamia College, Peshawar · 1035 / 1200",
  },
  {
    period: "2021 — 2023",
    title: "Matric / SSC",
    place: "Quaid E Azam Group of School and College, Swabi · 1043 marks",
  },
];

export function EducationList() {
  return (
    <div className="grid gap-4">
      {EDUCATION.map((item, i) => (
        <article
          key={item.title}
          className={`card grid gap-2 p-6 sm:grid-cols-[150px_1fr] sm:gap-6 ${i === 0 ? "!border-[var(--line-accent)] bg-[var(--surface-soft)]" : ""}`}
        >
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">{item.period}</p>
          <div>
            <h3 className="font-bold">{item.title}</h3>
            <p className="mt-1 text-sm text-[var(--body)]">{item.place}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function SocialCards({ settings }: { settings: SiteSettings }) {
  const cards = [
    { name: "Instagram", handle: "@skycom_07", text: "Photos, reels and project updates.", href: settings.instagram },
    { name: "TikTok", handle: "@skycom_sc", text: "Short videos and project clips.", href: settings.tiktok },
    { name: "YouTube", handle: "@skycom-sc", text: "Videos and demonstrations.", href: settings.youtube },
  ].filter((c) => c.href);
  return (
    <div className="grid gap-5 sm:grid-cols-3">
      {cards.map((card) => (
        <article key={card.name} className="card p-6">
          <h3 className="text-lg font-bold">{card.name}</h3>
          <p className="mt-1 text-sm font-semibold text-[var(--accent)]">{card.handle}</p>
          <p className="mt-2 text-sm text-[var(--body)]">{card.text}</p>
          <a
            href={card.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm font-bold text-[var(--accent)] hover:underline"
          >
            Visit {card.name} ↗
          </a>
        </article>
      ))}
    </div>
  );
}

export function SectionHead({
  eyebrow,
  title,
  center = true,
}: {
  eyebrow: string;
  title: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mb-10 text-center" : "mb-10"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
    </div>
  );
}
