"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const links = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Clients", href: "/clients" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed left-0 top-0 z-50 w-full px-4 py-4 md:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-[#1E293B]/10 bg-white/90 px-5 py-3 shadow-sm backdrop-blur-xl md:px-7">

        <Link href="/" className="text-2xl font-bold tracking-[-0.08em] text-[#1E293B]">
          ARFA<span className="text-[#64748B]">.</span>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group relative whitespace-nowrap text-sm font-medium text-[#64748B] transition-colors hover:text-[#1E293B]"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-[#1E293B] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <a
          href="/contact"
          className="hidden rounded-full bg-[#1E293B] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#334155] md:block"
        >
          Let&apos;s Talk ↗
        </a>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1E293B] text-xl text-white lg:hidden"
        >
          {open ? "×" : "☰"}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-3 max-w-7xl rounded-[2rem] border border-[#1E293B]/10 bg-white p-6 shadow-xl"
        >
          <div className="flex flex-col">
            {links.map((link, index) => (
              <motion.a
                key={link.label}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-[#1E293B]/10 py-4 text-xl font-semibold text-[#1E293B]"
              >
                {link.label}
              </motion.a>
            ))}
          </div>

          <a
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-6 flex justify-between rounded-full bg-[#1E293B] px-6 py-4 text-white"
          >
            Let&apos;s Talk <span>↗</span>
          </a>
        </motion.div>
      )}
    </nav>
  );
}
