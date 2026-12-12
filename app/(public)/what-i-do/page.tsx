import type { Metadata } from "next";
import Link from "next/link";
import { FocusCards, SectionHead } from "@/components/site";
import { getSettings } from "@/lib/queries";
import { whatsappLink } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "What I Do" };

const PROCESS = [
  ["01", "Understand", "Define the problem, the constraints, and what a good result should look like."],
  ["02", "Model", "Build the idea in CAD and check fit, movement and structure."],
  ["03", "Draw", "Document dimensions and details clearly so the design can be reviewed or made."],
  ["04", "Improve", "Test, find weaknesses, and refine the design step by step."],
];

export default async function WhatIDoPage() {
  const settings = await getSettings();
  return (
    <>
      <section className="glow-bg pb-16 pt-32 text-center sm:pt-36">
        <div className="mx-auto w-[92%] max-w-3xl">
          <p className="eyebrow">What I Do</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Design skills with a <span className="text-[var(--accent)]">practical purpose</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-[var(--body)]">
            These are the areas I am actively developing as a Mechatronics
            Engineering student. If you have a CAD, drawing or robotics idea to
            discuss, message me — I&apos;m always interested in real problems.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto w-[92%] max-w-6xl">
          <FocusCards />
        </div>
      </section>

      <section className="bg-[var(--surface)] py-24">
        <div className="mx-auto w-[92%] max-w-6xl">
          <SectionHead eyebrow="Process" title="How I approach a design" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map(([num, title, text]) => (
              <div key={num} className="border-t-[3px] border-[var(--line-strong)] pt-5">
                <p className="font-extrabold text-[var(--accent)]">{num}</p>
                <h3 className="mt-2 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--body)]">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappLink(settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !bg-[#25d366] hover:!bg-[#1eb856]"
            >
              Discuss on WhatsApp
            </a>
            <Link href="/projects" className="btn-outline">See Projects</Link>
          </div>
        </div>
      </section>
    </>
  );
}
