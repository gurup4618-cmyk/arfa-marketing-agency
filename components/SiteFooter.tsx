import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import CurrentYear from "@/components/CurrentYear";
import { contactDetails } from "@/lib/contact";

const navigation = [["Home", "/"], ["About", "/about"], ["Services", "/services"], ["Work", "/work"], ["Clients", "/clients"], ["Pricing", "/pricing"], ["Journal", "/blog"], ["Contact", "/contact"]] as const;
const services = [["Digital Marketing", "digital-marketing"], ["Social Media Marketing", "social-media-marketing"], ["Performance Marketing", "performance-marketing"], ["Branding & Creative Design", "branding-creative-design"], ["Website Development", "website-development"]] as const;
const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
const configuredSocials = [["LinkedIn", process.env.NEXT_PUBLIC_LINKEDIN_URL], ["Facebook", process.env.NEXT_PUBLIC_FACEBOOK_URL]].filter((item): item is [string, string] => Boolean(item[1]));

export default function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-middle">
      <div className="footer-brand-column">
        <Link href="/" className="wordmark footer-mark" aria-label="ARFA Marketing Agency home"><span>ARFA</span></Link>
        <p>Strategy, creativity and technology for businesses ready to grow.</p>
        <span className="footer-city">Bellary, Karnataka · India</span>
      </div>
      <nav aria-label="Quick links"><p className="footer-heading">QUICK LINKS</p>{navigation.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}</nav>
      <nav aria-label="Services"><p className="footer-heading">SERVICES</p>{services.map(([name, id]) => <Link href={`/services#${id}`} key={id}>{name}</Link>)}</nav>
      <div className="footer-contact-column">
        <p className="footer-heading">CONTACT</p>
        <a href={contactDetails.phoneHref}><Phone size={14} /> {contactDetails.phoneDisplay}</a>
        <a href={contactDetails.whatsappEnquiryUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={14} /> WhatsApp</a>
        <a href={contactDetails.instagramUrl} target="_blank" rel="noopener noreferrer"><InstagramIcon size={14} /> Instagram <ArrowUpRight size={12} /></a>
        {contactEmail && <a href={`mailto:${contactEmail}`}><Mail size={14} /> {contactEmail}</a>}
        {configuredSocials.map(([label, url]) => <a href={url} key={label} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight size={12} /></a>)}
      </div>
    </div>
    <div className="footer-bottom"><span>© <CurrentYear /> ARFA Marketing Agency</span><span>Creative thinking · Digital growth</span><a href="#top">Back to top <ArrowUpRight size={13} /></a></div>
  </footer>;
}
