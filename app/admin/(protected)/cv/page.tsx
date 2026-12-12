import type { Metadata } from "next";
import { CvForm } from "@/components/admin-forms";
import { deleteCv } from "@/lib/actions";
import { getSettings } from "@/lib/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin CV", robots: { index: false } };

export default async function AdminCvPage() {
  const settings = await getSettings();
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-extrabold tracking-tight">CV</h1>
      <p className="mt-2 text-[#4b5565]">
        Upload Muneeb&apos;s CV as a PDF. The Download CV button appears on the
        website only while a CV is uploaded.
      </p>

      <div className="card mt-8 p-6 sm:p-8">
        {settings.cvUrl ? (
          <div className="mb-7 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
            Current CV: <strong>{settings.cvName || "cv.pdf"}</strong>{" "}
            <a href={settings.cvUrl} target="_blank" rel="noopener noreferrer" className="font-bold underline">View PDF ↗</a>
          </div>
        ) : (
          <div className="mb-7 rounded-xl border border-[#d6e4f5] bg-[#f7f9fc] px-4 py-3 text-sm text-[#4b5565]">
            No CV uploaded yet — the Download CV button is hidden on the website.
          </div>
        )}
        <CvForm />
        {settings.cvUrl && (
          <form action={deleteCv} className="mt-6 border-t border-[#e3eef9] pt-6">
            <button type="submit" className="rounded-full border border-red-200 bg-white px-5 py-2.5 text-sm font-bold text-red-600 hover:bg-red-50">
              Delete CV
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
