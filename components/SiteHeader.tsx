"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { contactDetails } from "@/lib/contact";

const links = [
  ["Home", "/"], ["Services", "/services"], ["Work", "/work"], ["About", "/about"],
  ["Clients", "/clients"], ["Pricing", "/pricing"], ["Journal", "/blog"], ["Contact", "/contact"],
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <header className={`site-header${pathname === "/" ? " site-header-home" : ""}`}><div className="nav-shell">
    <Link href="/" className="wordmark" aria-label="ARFA Marketing Agency home"><Image src="/arfa-logo.png" alt="ARFA Marketing Agency" width={935} height={435} priority /></Link>
    <nav className="desktop-nav" aria-label="Main navigation">{links.map(([label, href]) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className={pathname === href ? "nav-link active" : "nav-link"}>{label}</Link>)}</nav>
    <a href={contactDetails.whatsappEnquiryUrl} className="nav-cta" target="_blank" rel="noopener noreferrer">Let&apos;s talk <ArrowUpRight size={16}/></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-controls="mobile-navigation" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
  </div>{open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={pathname === href ? "page" : undefined} className={pathname === href ? "mobile-link active" : "mobile-link"}>{label}<ArrowUpRight size={18}/></Link>)}<a href={contactDetails.whatsappEnquiryUrl} target="_blank" rel="noopener noreferrer" className="mobile-link">Chat on WhatsApp<ArrowUpRight size={18}/></a></nav>}</header>;
}
