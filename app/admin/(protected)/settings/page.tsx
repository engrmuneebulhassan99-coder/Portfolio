import type { Metadata } from "next";
import { SettingsForm } from "@/components/admin-forms";
import { getSettings } from "@/lib/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin Settings", robots: { index: false } };

export default async function AdminSettingsPage() {
  const settings = await getSettings();
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-extrabold tracking-tight">Settings</h1>
      <p className="mb-8 mt-2 text-[var(--body)]">
        Contact details and social links shown on the website, including the
        floating WhatsApp button number.
      </p>
      <SettingsForm settings={settings} />
    </div>
  );
}
