import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arfa Marketing Agency | Digital Marketing in Ballari",
  description:
    "Arfa Marketing Agency helps businesses grow with digital marketing, social media management, Meta Ads, SEO, branding and website development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
