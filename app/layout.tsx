import type { Metadata, Viewport } from "next";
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

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f9fc" },
    { media: "(prefers-color-scheme: dark)", color: "#08090d" },
  ],
};

// Runs before first paint so there is no flash of the wrong theme:
// saved choice (localStorage "theme") > system preference > light.
const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark");}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body style={{ fontFamily: "'Plus Jakarta Sans Variable', system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
