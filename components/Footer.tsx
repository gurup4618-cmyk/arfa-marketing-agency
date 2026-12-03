"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { contactDetails } from "@/lib/contact";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[#1E293B] px-5 pb-8 pt-20 text-white md:px-12 md:pt-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border-b border-white/15 pb-16 md:pb-24"
        >
          <p className="mb-6 text-xs tracking-[0.35em] text-white/40">
            / YOUR BRAND. YOUR NEXT CHAPTER.
          </p>

          <h2 className="text-6xl font-bold leading-[0.9] tracking-[-0.08em] md:text-8xl lg:text-[140px]">
            THINK
            <br />
            <span className="text-white/40">BIGGER.</span>
          </h2>

          <a
              href="/contact"
            className="group mt-10 inline-flex items-center gap-6 rounded-full border border-white/25 px-7 py-5 transition-all duration-300 hover:bg-white hover:text-[#1E293B]"
          >
            <span>Start a conversation</span>
            <span className="text-xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
              ↗
            </span>
          </a>
        </motion.div>

        <div className="grid gap-12 py-14 md:grid-cols-3">
          <div>
            <Link href="/" className="text-4xl font-bold tracking-[-0.08em]">
              ARFA<span className="text-white/40">.</span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/50">
              An independent creative and digital agency helping businesses
              build brands, create experiences and grow.
            </p>
          </div>

          <div>
            <p className="mb-6 text-xs tracking-[0.3em] text-white/40">
              NAVIGATION
            </p>

            <div className="flex flex-col gap-4">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="w-fit text-sm text-white/70 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-6 text-xs tracking-[0.3em] text-white/40">
              CONNECT
            </p>

            <div className="flex flex-col gap-4">
              <a
                href={contactDetails.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit text-sm text-white/70 transition-colors hover:text-white"
              >
                Instagram ↗
              </a>

              <a href={contactDetails.phoneHref} className="w-fit text-sm text-white/70">Call {contactDetails.phoneDisplay}</a>
              <a href={contactDetails.whatsappEnquiryUrl} target="_blank" rel="noopener noreferrer" className="w-fit text-sm text-white/70">WhatsApp ↗</a>
              

              
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-white/15 pt-7 text-xs text-white/40 md:flex-row md:items-center">
          <p>© 2026 ARFA. ALL RIGHTS RESERVED.</p>

          <p>CREATIVE THINKING. DIGITAL GROWTH.</p>

          <Link href="/" className="transition-colors hover:text-white">
            BACK TO TOP ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
