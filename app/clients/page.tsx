import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import ClientShowcase from "@/components/ClientShowcase";

export const metadata: Metadata = { title: "Clients", description: "Meet five of the businesses collaborating with ARFA." };

export default function ClientsPage() {
  return <main id="main" className="page clients-page"><div className="wrap">
    <PageBanner variant="clients" eyebrow="People behind the brands" title={<>Better work is <span className="serif">shared work.</span></>} description="We&apos;re grateful to collaborate with teams who invite us into their ambitions, their questions and their next chapter." image="/images/site-redesign/brand-card-warm.jpg" imageAlt="A blank card on soft neutral fabric; a quiet background for the supplied client logos" imagePosition="center" meta="A growing list of good company" />
    <Reveal><ClientShowcase /></Reveal>
    <Reveal><section className="content-band client-cta"><div><p className="eyebrow">Every partnership is personal</p><h2>Good work grows from <span className="serif">good conversation.</span></h2></div><div><p>Thoughtful creative and digital work starts with listening to each business, its people and its ambitions.</p><Link href="/contact" className="text-link">Let&apos;s talk about your brand <ArrowUpRight size={16} /></Link></div></section></Reveal>
  </div></main>;
}


