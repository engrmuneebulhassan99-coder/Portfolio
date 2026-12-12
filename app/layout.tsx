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
  // Default theme is white/light for every new visitor.
  themeColor: "#f7f9fc",
};

// Runs before first paint so there is no flash of the wrong theme:
// default is white/light; dark applies only if the visitor previously
// chose it with the toggle (saved in localStorage "theme").
const THEME_INIT_SCRIPT = `(function(){try{if(localStorage.getItem("theme")==="dark"){document.documentElement.classList.add("dark");var m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute("content","#08090d");}}}catch(e){}})();`;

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
