import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: { default: "ARFA | Digital Marketing Agency", template: "%s | ARFA" },
  description: "ARFA Marketing Agency helps businesses grow through social media, paid advertising, SEO, creative campaigns and content.",
  openGraph: { title: "ARFA | Digital Marketing Agency", description: "Strategic digital marketing, creative campaigns and content for business growth.", siteName: "ARFA Marketing Agency", type: "website" },
  twitter: { card: "summary_large_image", title: "ARFA | Digital Marketing Agency", description: "Strategic digital marketing, creative campaigns and content for business growth." },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body id="top"><a className="skip-link" href="#main">Skip to content</a><SiteHeader />{children}<SiteFooter /></body></html>;
}
