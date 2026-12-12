import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Muneeb Ul Hassan | Mechatronics & CAD Portfolio",
    template: "%s | Muneeb Ul Hassan",
  },
  description:
    "Muneeb Ul Hassan — Mechatronics Engineering student at UET Peshawar, focused on SolidWorks, AutoCAD, robotics and mechanical design.",
  openGraph: {
    title: "Muneeb Ul Hassan | Mechatronics & CAD Portfolio",
    description:
      "Mechatronics Engineering student at UET Peshawar. SolidWorks, AutoCAD, robotics and mechanical design.",
    type: "website",
    images: ["/portrait.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "'Plus Jakarta Sans Variable', system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
