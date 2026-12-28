import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Newsreader } from "next/font/google";
import BackToTop from "@/components/BackToTop";
import ScrollReveal from "@/components/ScrollReveal";
import Sidebar from "@/components/Sidebar";
import "./globals.css";

// The opsz axis is what makes the big serif headings sit right: without it every
// line of serif text shifts.
const newsreader = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kingsley Okpo",
  description:
    "Kingsley Okpo — automation engineer. I build and run n8n, Make and Zapier automation, LLM pipelines and agent-driven systems, plus the backend infrastructure behind them.",
};

// Runs before first paint so a stored dark theme never flashes light.
// It also switches on the scroll-reveal styles (unless the visitor prefers reduced motion),
// and switches them off again if ScrollReveal hasn't started within 2.5s, so content can't stay hidden.
const themeScript =
  "try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'light'}catch(e){}" +
  "try{var r=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){r.classList.add('reveal-on');" +
  "setTimeout(function(){if(!window.__reveal)r.classList.remove('reveal-on')},2500)}}catch(e){}";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${newsreader.variable} ${inter.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <div className="shell">
          <Sidebar />
          {children}
        </div>
        <BackToTop />
        <ScrollReveal />
      </body>
    </html>
  );
}
