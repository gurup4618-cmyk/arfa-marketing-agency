import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: { default: "ARFA | Impossible to ignore", template: "%s | ARFA" },
  description: "ARFA is an independent creative and digital agency building brands, digital experiences and meaningful growth.",
  openGraph: { title: "ARFA | Impossible to ignore", description: "Creative thinking. Digital growth.", siteName: "ARFA Marketing Agency", type: "website" },
  twitter: { card: "summary_large_image", title: "ARFA | Impossible to ignore", description: "Creative thinking. Digital growth." },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body id="top"><a className="skip-link" href="#main">Skip to content</a><SiteHeader />{children}<SiteFooter /></body></html>;
}
