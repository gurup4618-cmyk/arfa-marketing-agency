import type { Metadata } from "next";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import EnquiryForm from "@/components/EnquiryForm";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { contactDetails } from "@/lib/contact";

export const metadata: Metadata = { title: "Contact", description: "Call, WhatsApp or message ARFA Marketing Agency about your next project." };
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

export default function ContactPage() {
  return <main id="main" className="page contact-page"><div className="wrap">
    <PageBanner variant="contact" eyebrow="Contact / Start a conversation" title={<>Have a good <span className="serif">thing in mind?</span></>} description="A new brand, a digital challenge or a big idea taking shape: we&apos;d like to hear about it." image="/images/site-redesign/camera-editorial-warm.jpg" imageAlt="Camera, printed photographs and stationery arranged on a warm creative desk" imagePosition="center 48%" disclosure="Illustrative photography" meta="Bellary, Karnataka / India" />
    <Reveal><section className="content-band form-layout">
      <aside className="contact-details"><p className="eyebrow light">Start with a hello</p><h2>Tell us a little.<br />We&apos;ll take it from there.</h2><p>Choose the easiest way to reach ARFA, or send a project enquiry with the form.</p>
        <div className="contact-methods">
          <a className="contact-method" href={contactDetails.phoneHref}><Phone size={18} /><span><small>Call ARFA</small><strong>{contactDetails.phoneDisplay}</strong></span></a>
          <a className="contact-method" href={contactDetails.whatsappEnquiryUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /><span><small>WhatsApp</small><strong>Chat about your project</strong></span><ArrowUpRight size={16} /></a>
          <a className="contact-method" href={contactDetails.instagramUrl} target="_blank" rel="noopener noreferrer"><InstagramIcon size={18} /><span><small>Instagram</small><strong>@arfa_marketing_agency</strong></span><ArrowUpRight size={16} /></a>
          {email && <a className="contact-method" href={`mailto:${email}`}><span><small>Email</small><strong>{email}</strong></span></a>}
        </div><p className="contact-location">Bellary, Karnataka / India</p>
      </aside>
      <div><EnquiryForm /></div>
    </section></Reveal>
    <Reveal><section className="contact-form-note"><p className="eyebrow">Your enquiry, your choice</p><p>The form prepares a message in your email app when an inbox is configured, or in WhatsApp otherwise. Review and send it yourself; ARFA does not receive or store unsent form data.</p></section></Reveal>
  </div></main>;
}



