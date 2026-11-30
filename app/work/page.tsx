import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import ClientShowcase from "@/components/ClientShowcase";
import { contactDetails } from "@/lib/contact";

export const metadata: Metadata = { title: "Work", description: "A selection of approved client collaborations connected with ARFA." };

export default function WorkPage() {
  return <main id="main" className="page work-page"><div className="wrap">
    <PageBanner variant="work" eyebrow="Selected collaborations / Brand · Digital · Growth" title={<>Good ideas <span className="serif">in good company.</span></>} description="A selection of businesses and teams connected with ARFA. Every collaboration begins with a different ambition." image="/images/site-redesign/brand-artwork-warm.jpg" imageAlt="Art materials and paper on a warm desk; illustrative photography, not client work" imagePosition="center 45%" meta="A growing body of work" />
    <Reveal><section className="content-band work-gallery"><div className="work-gallery-heading"><p className="eyebrow">Approved client collaborations</p><span className="eyebrow">05 / Clients</span></div><ClientShowcase /><p className="project-disclaimer">This page presents the supplied client logos only; it does not imply project photography, case studies or results.</p></section></Reveal>
    <Reveal><section className="content-band work-cta"><div><p className="eyebrow">Let&apos;s make something worth sharing</p><h2>Have a project<br /><span className="serif">for us?</span></h2></div><a href={contactDetails.whatsappEnquiryUrl} target="_blank" rel="noopener noreferrer" className="button">Chat about your project <ArrowUpRight size={16} /></a></section></Reveal>
  </div></main>;
}


