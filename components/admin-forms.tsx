"use client";

import { useActionState } from "react";
import Image from "next/image";
import {
  loginAction,
  saveSettings,
  uploadCv,
  type FormState,
} from "@/lib/actions";
import type { Project } from "@/lib/db/schema";
import { CATEGORIES, type SiteSettings } from "@/lib/site";
import { FormMessage } from "./forms";

const initial: FormState = { ok: false, message: "" };

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, initial);
  return (
    <form action={action} className="grid gap-4">
      <div>
        <label className="label" htmlFor="email">Admin email</label>
        <input id="email" name="email" type="email" required className="input" autoComplete="username" />
      </div>
      <div>
        <label className="label" htmlFor="password">Password</label>
        <input id="password" name="password" type="password" required className="input" autoComplete="current-password" />
      </div>
      <FormMessage state={state} />
      <button type="submit" disabled={pending} className="btn-primary w-full disabled:opacity-60">
        {pending ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}

export function ProjectForm({
  action,
  project,
  submitLabel,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  project?: Project;
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState(action, initial);
  return (
    <form action={formAction} className="card grid gap-5 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="title">Project title *</label>
          <input id="title" name="title" required defaultValue={project?.title ?? ""} className="input" placeholder="e.g. Robotic Arm Assembly" />
        </div>
        <div>
          <label className="label" htmlFor="category">Category *</label>
          <select id="category" name="category" defaultValue={project?.category ?? "cad"} className="input">
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="role">My role</label>
          <input id="role" name="role" defaultValue={project?.role ?? ""} className="input" placeholder="e.g. Designed all parts and assembly" />
        </div>
        <div>
          <label className="label" htmlFor="tools">Tools used</label>
          <input id="tools" name="tools" defaultValue={project?.tools ?? ""} className="input" placeholder="SolidWorks, AutoCAD" />
        </div>
        <div>
          <label className="label" htmlFor="projectDate">Date / period</label>
          <input id="projectDate" name="projectDate" defaultValue={project?.projectDate ?? ""} className="input" placeholder="e.g. 2026" />
        </div>
        <div>
          <label className="label" htmlFor="sortOrder">Sort order (lower first)</label>
          <input id="sortOrder" name="sortOrder" type="number" defaultValue={project?.sortOrder ?? 0} className="input" />
        </div>
      </div>

      <div>
        <label className="label" htmlFor="shortDescription">Short description (shown on cards)</label>
        <textarea id="shortDescription" name="shortDescription" rows={2} defaultValue={project?.shortDescription ?? ""} className="input" />
      </div>
      <div>
        <label className="label" htmlFor="problem">The problem</label>
        <textarea id="problem" name="problem" rows={3} defaultValue={project?.problem ?? ""} className="input" />
      </div>
      <div>
        <label className="label" htmlFor="longDescription">About this project</label>
        <textarea id="longDescription" name="longDescription" rows={5} defaultValue={project?.longDescription ?? ""} className="input" />
      </div>
      <div>
        <label className="label" htmlFor="process">Design process</label>
        <textarea id="process" name="process" rows={5} defaultValue={project?.process ?? ""} className="input" />
      </div>
      <div>
        <label className="label" htmlFor="result">Result</label>
        <textarea id="result" name="result" rows={3} defaultValue={project?.result ?? ""} className="input" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="externalLink">Project link (optional)</label>
          <input id="externalLink" name="externalLink" type="url" defaultValue={project?.externalLink ?? ""} className="input" placeholder="https://..." />
        </div>
        <div>
          <label className="label" htmlFor="videoUrl">Video URL (YouTube or direct link)</label>
          <input id="videoUrl" name="videoUrl" type="url" defaultValue={project?.videoUrl ?? ""} className="input" placeholder="https://youtube.com/watch?v=..." />
        </div>
      </div>

      {project && project.images.length > 0 && (
        <fieldset>
          <legend className="label">Current images (uncheck to remove)</legend>
          <div className="flex flex-wrap gap-4">
            {project.images.map((src) => (
              <label key={src} className="grid justify-items-center gap-2 text-xs font-semibold">
                <span className="relative block h-24 w-32 overflow-hidden rounded-xl border border-[var(--line)]">
                  <Image src={src} alt="Project image" fill className="object-cover" sizes="128px" />
                </span>
                <span className="flex items-center gap-1.5">
                  <input type="checkbox" name="keepImages" value={src} defaultChecked className="h-4 w-4 accent-[var(--accent-bg)]" />
                  Keep
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div>
        <label className="label" htmlFor="images">Upload images (JPG/PNG/WebP/GIF, max 5 MB each, up to 8 total)</label>
        <input id="images" name="images" type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple className="input" />
      </div>

      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" name="published" defaultChecked={project ? project.published : true} className="h-4 w-4 accent-[var(--accent-bg)]" />
          Published (visible on website)
        </label>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" name="featured" defaultChecked={project?.featured ?? false} className="h-4 w-4 accent-[var(--accent-bg)]" />
          Featured on home page
        </label>
      </div>

      <FormMessage state={state} />
      <button type="submit" disabled={pending} className="btn-primary justify-self-start disabled:opacity-60">
        {pending ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}

export function CvForm() {
  const [state, action, pending] = useActionState(uploadCv, initial);
  return (
    <form action={action} className="grid gap-4">
      <div>
        <label className="label" htmlFor="cv">CV PDF (max 10 MB)</label>
        <input id="cv" name="cv" type="file" accept="application/pdf" required className="input" />
      </div>
      <FormMessage state={state} />
      <button type="submit" disabled={pending} className="btn-primary justify-self-start disabled:opacity-60">
        {pending ? "Uploading..." : "Upload CV"}
      </button>
    </form>
  );
}

export function SettingsForm({ settings }: { settings: SiteSettings }) {
  const [state, action, pending] = useActionState(saveSettings, initial);
  return (
    <form action={action} className="card grid gap-5 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="whatsappNumber">WhatsApp number (digits, international)</label>
          <input id="whatsappNumber" name="whatsappNumber" required defaultValue={settings.whatsappNumber} className="input" placeholder="923449211845" />
          <p className="mt-1.5 text-xs text-[var(--body)]">03449211845 becomes 923449211845.</p>
        </div>
        <div>
          <label className="label" htmlFor="phoneDisplay">Phone (display)</label>
          <input id="phoneDisplay" name="phoneDisplay" required defaultValue={settings.phoneDisplay} className="input" />
        </div>
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required defaultValue={settings.email} className="input" />
        </div>
        <div>
          <label className="label" htmlFor="instagram">Instagram URL</label>
          <input id="instagram" name="instagram" type="url" defaultValue={settings.instagram} className="input" />
        </div>
        <div>
          <label className="label" htmlFor="tiktok">TikTok URL</label>
          <input id="tiktok" name="tiktok" type="url" defaultValue={settings.tiktok} className="input" />
        </div>
        <div>
          <label className="label" htmlFor="youtube">YouTube URL</label>
          <input id="youtube" name="youtube" type="url" defaultValue={settings.youtube} className="input" />
        </div>
      </div>
      <FormMessage state={state} />
      <button type="submit" disabled={pending} className="btn-primary justify-self-start disabled:opacity-60">
        {pending ? "Saving..." : "Save Settings"}
      </button>
    </form>
  );
}
