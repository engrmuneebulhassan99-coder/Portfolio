import Link from "next/link";
import Image from "next/image";
import {
  EducationList,
  FocusCards,
  PLACEHOLDER_PROJECTS,
  PlaceholderCard,
  ProjectCard,
  SectionHead,
  SocialCards,
} from "@/components/site";
import { getFeaturedProjects, getSettings } from "@/lib/queries";
import { whatsappLink } from "@/lib/site";

export const dynamic = "force-dynamic";

const SKILLS_STRIP = ["SolidWorks", "AutoCAD", "Robotics", "Technical Drawing", "Automation"];

export default async function HomePage() {
  const [settings, featured] = await Promise.all([getSettings(), getFeaturedProjects(3)]);

  return (
    <>
      {/* ------------------------------- Hero ------------------------------- */}
      <section className="glow-bg overflow-hidden pb-16 pt-32 sm:pt-36">
        <div className="mx-auto grid w-[92%] max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-1.5 text-xs font-semibold text-[var(--heading-soft)]">
              <span className="text-[var(--accent)]" aria-hidden="true">✦</span>
              Available for learning opportunities
            </span>
            <h1 className="mt-6 text-[42px] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Hey, I&apos;m Muneeb,
              <span className="block text-[var(--accent)]">Mechatronics Student</span>
              Based in Pakistan.
            </h1>
            <p className="mt-6 max-w-md leading-relaxed text-[var(--body)]">
              I study Mechatronics Engineering at UET Peshawar. I model parts and
              assemblies in SolidWorks, draft technical drawings in AutoCAD, and I&apos;m
              learning how robotics and automation bring machines to life.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">Let&apos;s Talk</Link>
              <Link href="/projects" className="btn-outline">My Work</Link>
              {settings.cvUrl && (
                <a href={settings.cvUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  Download CV ↓
                </a>
              )}
            </div>
            <p className="mt-8 text-sm text-[var(--body)]">
              Swabi, Pakistan · English, Urdu, Pashto ·{" "}
              <a className="font-semibold text-[var(--accent)] hover:underline" href={whatsappLink(settings.whatsappNumber)} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[420px]">
            {/* Blue contour arcs behind the portrait */}
            <svg viewBox="0 0 440 520" className="absolute inset-0 h-full w-full text-[var(--accent)]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M20 430 Q-30 220 90 90" opacity=".55" />
              <path d="M48 450 Q-6 230 112 104" opacity=".4" />
              <path d="M76 468 Q20 240 134 118" opacity=".28" />
              <path d="M420 430 Q470 220 350 90" opacity=".55" />
              <path d="M392 450 Q446 230 328 104" opacity=".4" />
              <path d="M364 468 Q420 240 306 118" opacity=".28" />
            </svg>
            <svg viewBox="0 0 400 500" className="relative mx-auto w-[86%]" role="img" aria-label="Portrait of Muneeb Ul Hassan">
              <defs>
                <clipPath id="shieldClip">
                  <path d="M36 6 L364 6 Q394 6 394 42 L394 322 Q394 404 200 494 Q6 404 6 322 L6 42 Q6 6 36 6 Z" />
                </clipPath>
              </defs>
              <path d="M36 6 L364 6 Q394 6 394 42 L394 322 Q394 404 200 494 Q6 404 6 322 L6 42 Q6 6 36 6 Z" className="fill-[var(--surface-soft)]" />
              <image
                href="/portrait.jpg"
                x="0"
                y="0"
                width="400"
                height="500"
                preserveAspectRatio="xMidYMin slice"
                clipPath="url(#shieldClip)"
              />
            </svg>
            <Link
              href="/contact"
              aria-label="Go to contact section"
              className="absolute -bottom-2 left-1/2 flex h-24 w-24 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[var(--surface)] bg-[var(--accent-bg)] text-center text-[10px] font-bold uppercase leading-tight tracking-wider text-white shadow-lg shadow-blue-200 transition hover:bg-[var(--accent-bg-hover)]"
            >
              Let&apos;s
              <br />
              Talk ↗
            </Link>
          </div>
        </div>
      </section>

      {/* --------------------------- Skills strip --------------------------- */}
      <div className="border-y border-[var(--line)] bg-[var(--surface)]">
        <div className="mx-auto flex w-[92%] max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5">
          {SKILLS_STRIP.map((skill) => (
            <span key={skill} className="flex items-center gap-2 text-sm font-bold">
              <span className="text-[var(--accent)]" aria-hidden="true">✦</span> {skill}
            </span>
          ))}
        </div>
      </div>

      {/* ------------------------------- About ------------------------------ */}
      <section className="glow-soft py-24">
        <div className="mx-auto grid w-[92%] max-w-6xl items-center gap-14 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-[380px]">
            <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full text-[var(--accent)]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M30 330 Q-16 180 84 70" opacity=".5" />
              <path d="M58 348 Q8 190 106 84" opacity=".35" />
              <path d="M370 330 Q416 180 316 70" opacity=".5" />
              <path d="M342 348 Q392 190 294 84" opacity=".35" />
            </svg>
            <div className="relative mx-auto aspect-square w-[84%] overflow-hidden rounded-full bg-[var(--surface-soft)]">
              <Image src="/portrait.jpg" alt="Muneeb Ul Hassan" fill className="object-cover object-top" sizes="380px" />
            </div>
          </div>
          <div>
            <p className="eyebrow">About Me</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Engineering student learning by designing and building.
            </h2>
            <p className="mt-5 leading-relaxed text-[var(--body)]">
              I&apos;m Muneeb Ul Hassan from Swabi, currently studying Mechatronics
              Engineering at the University of Engineering and Technology, Peshawar.
              I enjoy the point where mechanical design, electronics and code meet —
              a mechanism is not finished when it only looks good in CAD; it has to
              move correctly and solve a real problem.
            </p>
            <p className="mt-4 leading-relaxed text-[var(--body)]">
              Under the name <strong className="text-[var(--ink)]">SKY COM</strong> I share
              project updates and creative videos while building strong foundations in
              SolidWorks, AutoCAD, robotics and automation.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/about" className="btn-primary">More About Me</Link>
              {settings.cvUrl && (
                <a href={settings.cvUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  Download CV ↓
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-16 grid w-[92%] max-w-6xl gap-5 sm:grid-cols-3">
          {[
            { big: "UET Peshawar", small: "BSc Mechatronics Engineering, 2025 — present" },
            { big: "1035 / 1200", small: "FSc marks, Islamia College Peshawar" },
            { big: "3 Languages", small: "English, Urdu and Pashto" },
          ].map((fact) => (
            <div key={fact.big} className="card p-6 text-center">
              <p className="text-2xl font-extrabold tracking-tight">{fact.big}</p>
              <p className="mt-1.5 text-sm text-[var(--body)]">{fact.small}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------ Focus ------------------------------- */}
      <section className="py-24">
        <div className="mx-auto w-[92%] max-w-6xl">
          <SectionHead eyebrow="What I Do" title="My Focus Areas" />
          <FocusCards />
          <div className="mt-10 text-center">
            <Link href="/what-i-do" className="btn-outline">See What I Do</Link>
          </div>
        </div>
      </section>

      {/* ----------------------------- Portfolio ---------------------------- */}
      <section className="bg-[var(--surface)] py-24">
        <div className="mx-auto w-[92%] max-w-6xl">
          <SectionHead eyebrow="Portfolio" title="Projects that show my design work" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.length
              ? featured.map((p) => <ProjectCard key={p.id} project={p} />)
              : PLACEHOLDER_PROJECTS.map((p) => <PlaceholderCard key={p.title} {...p} />)}
          </div>
          <div className="mt-10 text-center">
            <Link href="/projects" className="btn-primary">View All Projects</Link>
          </div>
        </div>
      </section>

      {/* ----------------------------- Education ---------------------------- */}
      <section className="py-24">
        <div className="mx-auto w-[92%] max-w-4xl">
          <SectionHead eyebrow="Education" title="My education journey" />
          <EducationList />
        </div>
      </section>

      {/* ------------------------------ Social ------------------------------ */}
      <section className="bg-[var(--surface)] py-24">
        <div className="mx-auto w-[92%] max-w-6xl">
          <SectionHead eyebrow="Social & Video" title="Follow SKY COM" />
          <SocialCards settings={settings} />
        </div>
      </section>

      {/* ------------------------------ Contact ----------------------------- */}
      <section className="glow-bg py-24">
        <div className="mx-auto w-[92%] max-w-4xl text-center">
          <p className="eyebrow">Let&apos;s Connect</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Have an idea to design or build?
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-[var(--body)]">
            I&apos;m open to learning opportunities, engineering collaborations and
            design discussions. Message me on WhatsApp or send the contact form.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappLink(settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !bg-[#25d366] hover:!bg-[#1eb856]"
            >
              Chat on WhatsApp
            </a>
            <Link href="/contact" className="btn-outline">Contact Form</Link>
          </div>
        </div>
      </section>
    </>
  );
}
