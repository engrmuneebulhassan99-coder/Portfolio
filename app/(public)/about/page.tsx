import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EducationList, SectionHead, SocialCards } from "@/components/site";
import { getSettings } from "@/lib/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "About" };

const SKILLS: Array<[string, string]> = [
  ["SolidWorks", "3D parts, assemblies and mechanical modelling"],
  ["AutoCAD", "CAD drafting and technical drawing"],
  ["Robotics & Automation", "Mechatronics concepts and control systems"],
  ["Website Design", "Visual layout and presenting work online"],
  ["Communication", "Teamwork and presentation"],
  ["Languages", "English, Urdu and Pashto"],
];

export default async function AboutPage() {
  const settings = await getSettings();
  return (
    <>
      <section className="glow-bg pb-20 pt-32 sm:pt-36">
        <div className="mx-auto grid w-[92%] max-w-6xl items-center gap-14 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-[380px]">
            <div className="relative mx-auto aspect-square w-[88%] overflow-hidden rounded-full bg-[var(--surface-soft)]">
              <Image src="/portrait.jpg" alt="Muneeb Ul Hassan" fill className="object-cover object-top" sizes="380px" priority />
            </div>
            <p className="mt-5 text-center text-sm text-[var(--body)]">
              Muneeb Ul Hassan · UET Peshawar
            </p>
          </div>
          <div>
            <p className="eyebrow">About Me</p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
              A curious mind, an <span className="text-[var(--accent)]">engineering mindset</span>.
            </h1>
            <p className="mt-6 leading-relaxed text-[var(--body)]">
              I&apos;m Muneeb Ul Hassan from Swabi, Pakistan, studying Mechatronics
              Engineering at the University of Engineering and Technology, Peshawar
              since 2025. Mechatronics sits between mechanical design, electronics
              and code — exactly the combination I want to master.
            </p>
            <p className="mt-4 leading-relaxed text-[var(--body)]">
              My current focus is practical: modelling parts and assemblies in
              SolidWorks, producing clear technical drawings in AutoCAD, and
              understanding how sensors, motors and control systems make machines
              move. Under the name <strong className="text-[var(--ink)]">SKY COM</strong> I
              also share project updates and creative videos on social media.
            </p>
            <p className="mt-4 leading-relaxed text-[var(--body)]">
              I&apos;m open to learning opportunities, internships, engineering
              collaborations and design discussions.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">Let&apos;s Talk</Link>
              {settings.cvUrl && (
                <a href={settings.cvUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  Download CV ↓
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--surface)] py-24">
        <div className="mx-auto w-[92%] max-w-4xl">
          <SectionHead eyebrow="Toolkit" title="Tools I use and skills I'm building" />
          <div className="card overflow-hidden">
            {SKILLS.map(([tool, use], i) => (
              <div
                key={tool}
                className={`grid gap-1 px-6 py-5 sm:grid-cols-[220px_1fr] sm:gap-6 ${i > 0 ? "border-t border-[var(--line-soft)]" : ""}`}
              >
                <p className="font-bold">{tool}</p>
                <p className="text-sm text-[var(--body)]">{use}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto w-[92%] max-w-4xl">
          <SectionHead eyebrow="Education" title="My education journey" />
          <EducationList />
        </div>
      </section>

      <section className="bg-[var(--surface)] py-24">
        <div className="mx-auto w-[92%] max-w-6xl">
          <SectionHead eyebrow="Social & Video" title="Follow SKY COM" />
          <SocialCards settings={settings} />
        </div>
      </section>
    </>
  );
}
