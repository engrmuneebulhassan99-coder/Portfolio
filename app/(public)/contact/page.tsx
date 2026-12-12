import type { Metadata } from "next";
import { ContactForm } from "@/components/forms";
import { getSettings } from "@/lib/queries";
import { whatsappLink } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage() {
  const settings = await getSettings();
  const details = [
    { label: "Email", value: settings.email, href: `mailto:${settings.email}` },
    { label: "Phone", value: settings.phoneDisplay, href: `tel:${settings.phoneDisplay.replace(/\s/g, "")}` },
    { label: "Location", value: "Swabi, Pakistan", href: undefined },
  ];

  return (
    <section className="glow-bg min-h-screen pb-24 pt-32 sm:pt-36">
      <div className="mx-auto w-[92%] max-w-6xl">
        <div className="mb-12 text-center">
          <p className="eyebrow">Let&apos;s Connect</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Have an idea to <span className="text-[var(--accent)]">design or build?</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-[var(--body)]">
            I&apos;m open to learning opportunities, engineering collaborations and
            design discussions. Send the form, or message me directly on WhatsApp.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="grid gap-4">
            <a
              href={whatsappLink(settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="card block !border-green-200 bg-green-50 p-6 transition hover:-translate-y-0.5"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-green-700">Fastest reply</p>
              <p className="mt-1.5 text-lg font-bold">Chat on WhatsApp ↗</p>
              <p className="mt-1 text-sm text-[var(--body)]">Tap to start a conversation with a ready message.</p>
            </a>
            {details.map((item) => {
              const inner = (
                <>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">{item.label}</p>
                  <p className="mt-1.5 break-words font-bold">{item.value}</p>
                </>
              );
              return item.href ? (
                <a key={item.label} href={item.href} className="card block p-6 transition hover:-translate-y-0.5 hover:!border-[var(--line-accent)]">
                  {inner}
                </a>
              ) : (
                <div key={item.label} className="card p-6">{inner}</div>
              );
            })}
            {settings.cvUrl && (
              <a href={settings.cvUrl} target="_blank" rel="noopener noreferrer" className="btn-outline justify-self-start">
                Download CV ↓
              </a>
            )}
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
