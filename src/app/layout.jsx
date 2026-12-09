import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import SiteNav from "@/components/nav/SiteNav";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteIntro from "@/components/layout/SiteIntro";

const DESCRIPTION =
  "We are Team Automatons, the robotics research and development team of Pimpri Chinchwad College of Engineering, Pune, India. Our team is run by undergraduate students who are passionate about robotics.";

export const metadata = {
  metadataBase: new URL("https://teamautomatons.in"),
  title: {
    default: "Team Automatons | PCCOE",
    template: "%s | Team Automatons",
  },
  description: DESCRIPTION,
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Team Automatons | PCCOE",
    description: "Rising to the challenge raised by dreams.",
    url: "https://teamautomatons.in",
    siteName: "Team Automatons",
    images: [{ url: "/logo.png", width: 800, height: 600, alt: "Team Automatons Logo" }],
    locale: "en_US",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#05070b",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ice focus:px-4 focus:py-2 focus:text-obsidian"
        >
          Skip to content
        </a>
        <div aria-hidden="true" className="ambient" />
        <div aria-hidden="true" className="grid-tech" />
        <SiteNav />
        <SiteIntro />
        <main id="main" tabIndex={-1} className="relative overflow-x-clip outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
