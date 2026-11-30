import Link from "next/link";
import { ArrowUp, ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import CurrentYear from "@/components/CurrentYear";
import { contactDetails } from "@/lib/contact";

const navigation = [["Home", "/"], ["About", "/about"], ["Services", "/services"], ["Work", "/work"], ["Clients", "/clients"], ["Pricing", "/pricing"], ["Journal", "/blog"], ["Contact", "/contact"]];
const services = ["Brand Identity", "Digital Marketing", "Social Media Marketing", "Performance Marketing", "Website Development", "Ecommerce", "SEO", "Graphic Design", "Content Creation"];
const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
const configuredSocials = [["LinkedIn", process.env.NEXT_PUBLIC_LINKEDIN_URL], ["Facebook", process.env.NEXT_PUBLIC_FACEBOOK_URL]].filter((item): item is [string, string] => Boolean(item[1]));

export default function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-callout">
      <div><p className="eyebrow">A good place to begin</p><h2>Let&apos;s create<br/><em>something meaningful.</em></h2><p className="footer-intro">Creative ideas, digital innovation and strategic thinking to help businesses build stronger brands and grow online.</p></div>
      <a href={contactDetails.whatsappEnquiryUrl} className="button" target="_blank" rel="noopener noreferrer">Chat with ARFA <ArrowUpRight size={16}/></a>
    </div>
    <div className="footer-middle">
      <div className="footer-brand-column">
        <Link href="/" className="wordmark footer-mark" aria-label="ARFA Marketing Agency home"><span>ARFA</span></Link>
        <p>ARFA Marketing Agency brings strategy, creativity and technology together to help ambitious businesses move forward.</p>
        <span className="footer-city">Bellary, Karnataka · India</span>
      </div>
      <div><p className="footer-heading">EXPLORE</p>{navigation.map(([label,href])=><Link href={href} key={href}>{label}</Link>)}</div>
      <div><p className="footer-heading">SERVICES</p>{services.map(name=><Link href="/services" key={name}>{name}</Link>)}</div>
      <div className="footer-contact-column">
        <p className="footer-heading">CONTACT</p>
        <a href={contactDetails.phoneHref}><Phone size={14}/> Phone: {contactDetails.phoneDisplay}</a>
        <a href={contactDetails.whatsappEnquiryUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={14}/> WhatsApp ARFA</a>
        <a href={contactDetails.instagramUrl} target="_blank" rel="noopener noreferrer"><InstagramIcon size={14}/> Instagram</a>
        {contactEmail && <a href={`mailto:${contactEmail}`}>{contactEmail}</a>}
        {configuredSocials.map(([label,url])=><a href={url} key={label} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight size={13}/></a>)}
      </div>
    </div>
    <div className="footer-signature-wrap" aria-label="ARFA Marketing Agency">
      <div className="footer-signature-meta"><span>Creative &amp; digital agency</span><span className="footer-signature-line" aria-hidden="true"/><span>Bellary / India</span></div>
      <div className="footer-signature-lockup"><span className="footer-signature">ARFA</span><span className="footer-signature-label">Marketing<br/>Agency</span></div>
      <div className="footer-signature-foot"><span>Strategy / Design / Growth</span><span>Ideas with intention</span></div>
    </div>
    <div className="footer-bottom"><span>© <CurrentYear/> ARFA Marketing Agency</span><span>Creative thinking · Digital growth</span><a href="#top">Back to top <ArrowUp size={14}/></a></div>
  </footer>;
}
