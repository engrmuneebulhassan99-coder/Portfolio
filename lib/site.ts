export const SITE = {
  name: "Muneeb Ul Hassan",
  brand: "SKY COM",
  role: "Mechatronics Student",
  location: "Swabi, Pakistan",
  university: "UET Peshawar",
  email: "engrmuneebulhassan99@gmail.com",
  phoneDisplay: "+92 370 3357333",
  phoneHref: "tel:+923703357333",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923449211845",
  socials: {
    instagram: "https://www.instagram.com/skycom_07",
    tiktok: "https://www.tiktok.com/@skycom_sc",
    youtube: "https://youtube.com/@skycom-sc",
  },
};

export type SiteSettings = {
  whatsappNumber: string;
  email: string;
  phoneDisplay: string;
  instagram: string;
  tiktok: string;
  youtube: string;
  cvUrl: string;
  cvName: string;
};

export const DEFAULT_SETTINGS: SiteSettings = {
  whatsappNumber: SITE.whatsappNumber,
  email: SITE.email,
  phoneDisplay: SITE.phoneDisplay,
  instagram: SITE.socials.instagram,
  tiktok: SITE.socials.tiktok,
  youtube: SITE.socials.youtube,
  cvUrl: "",
  cvName: "",
};

export function whatsappLink(number: string, text?: string): string {
  const digits = number.replace(/\D/g, "");
  const msg =
    text ??
    "Assalamualaikum Muneeb, I saw your portfolio and I want to discuss a project/opportunity.";
  return `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`;
}

export const CATEGORIES = [
  { value: "cad", label: "CAD / 3D" },
  { value: "robotics", label: "Robotics" },
  { value: "drawing", label: "Technical Drawing" },
] as const;

export function categoryLabel(value: string): string {
  return CATEGORIES.find((c) => c.value === value)?.label ?? value;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 200) || "project";
}
