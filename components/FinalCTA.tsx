import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { contactDetails } from "@/lib/contact";

export default function FinalCTA() {
  return <section className="final-cta-section" aria-labelledby="final-cta-heading">
    <Image className="final-cta-background" src="/images/site-redesign/studio-hero-warm.jpg" alt="A camera and laptop on a creative studio desk; illustrative photography" fill sizes="100vw" />
    <div className="final-cta-inner">
      <div className="final-cta-copy"><p className="eyebrow">A good place to begin</p><h2 id="final-cta-heading">Your business dream.<br /><span>Our next conversation.</span></h2><p>Let&apos;s explore what we can create together.</p></div>
      <div className="final-cta-actions"><Link className="final-cta-button" href="/contact">Let&apos;s Talk <ArrowUpRight size={19} aria-hidden="true" /></Link><a href={contactDetails.whatsappEnquiryUrl} target="_blank" rel="noopener noreferrer" className="final-cta-whatsapp"><MessageCircle size={17} /> WhatsApp Us</a></div>
    </div>
    <p className="final-cta-signoff" aria-hidden="true">ARFA / CREATIVE &amp; DIGITAL</p>
  </section>;
}
