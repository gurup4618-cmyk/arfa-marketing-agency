import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Compass, Layers3, Lightbulb, TrendingUp } from "lucide-react";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/services";
import { contactDetails } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Services",
  description: "ARFA is a digital marketing agency for social media, paid advertising, SEO, creative campaigns, content and digital experiences.",
};

const features = [
  { title: "Creative Strategy", text: "We approach every project with thoughtful planning and a clear understanding of your brand.", Icon: Compass },
  { title: "Technology", text: "We use modern tools and technology to build reliable, scalable digital solutions.", Icon: Layers3 },
  { title: "Design", text: "We create engaging and intuitive experiences that make your brand stand out.", Icon: Lightbulb },
  { title: "Growth", text: "We focus on solutions that support your business goals and long-term growth.", Icon: TrendingUp },
] as const;

const process = [
  ["01", "Discover", "Understand your business, audience and objectives."],
  ["02", "Plan", "Build a strategy around your requirements."],
  ["03", "Create", "Design and develop the right solution."],
  ["04", "Launch", "Test, deliver and bring your project to life."],
  ["05", "Grow", "Support, improve and evolve your digital presence."],
] as const;

const faqs = [
  ["What services does ARFA Marketing Agency offer?", "ARFA leads with digital marketing, including social media, Meta and Google Ads, performance marketing, SEO, content marketing and lead generation. We also provide branding and creative design, video and content creation, website development, and software and technology solutions."],
  ["Can I choose multiple services?", "Yes. We can combine services around your goals, audience and priorities, then shape a clear scope for the work."],
  ["Do you work with small businesses?", "Yes. We work with businesses at different stages and can discuss a scope that fits your needs."],
  ["Can you develop a website according to my requirements?", "Absolutely. We discuss your requirements, customers and goals, then plan a website around them."],
  ["Do you offer ongoing support and maintenance?", "Yes. Website care can include agreed updates, routine checks and technical support."],
  ["How do I start a project with ARFA?", "Tell us a little about your business, what you need and any timing you have in mind through our contact form or WhatsApp."],
] as const;

export default function ServicesPage() {
  return (
    <main id="main" className="service-experience">
      <section className="sx-hero" aria-labelledby="sx-hero-title">
        <div className="sx-hero-copy">
          <Reveal>
            <p className="sx-eyebrow"><span>ARFA</span> / OUR SERVICES</p>
            <h1 id="sx-hero-title">Digital marketing that moves your business <em>forward.</em></h1>
            <p className="sx-hero-description">We help ambitious businesses get seen, earn attention and grow through strategic digital marketing, distinctive creative and purposeful content.</p>
            <div className="sx-hero-actions"><a className="sx-button sx-button-dark" href="#sx-services">Explore Our Services <ArrowDown size={16} /></a><Link className="sx-button sx-button-outline" href="/contact">Let&apos;s Talk <ArrowUpRight size={16} /></Link></div>
          </Reveal>
        </div>
        <Reveal className="sx-hero-visual"><Image src="/images/site-redesign/camera-editorial-warm.jpg" alt="A camera, printed photographs and stationery arranged on a sunlit creative desk" fill priority sizes="(max-width: 760px) 100vw, 52vw" /><span className="sx-photo-tag">Ideas / Made tangible</span><span className="sx-visual-index">01 — 05</span></Reveal>
      </section>

      <section id="sx-services" className="sx-services sx-container" aria-labelledby="sx-services-title">
        <Reveal className="sx-section-heading"><div><p className="sx-eyebrow">What we do / 01—05</p><h2 id="sx-services-title">Marketing-led.<br /><em>Made to move you forward.</em></h2></div><p>Start with strategy, campaigns and creative, then bring every digital touchpoint together.</p></Reveal>
        <div className="sx-card-grid">
          {services.map((service) => <Reveal key={service.id} id={service.id} className="sx-card-wrap">
            {service.id === "branding-creative-design" && <span id="branding-graphic-design" className="service-anchor-alias" aria-hidden="true" />}
            <Link className={`sx-service-card${service.number === "01" ? " sx-service-card-featured" : ""}`} href={`/contact?service=${encodeURIComponent(service.title)}`} aria-label={`Discuss ${service.title}`}>
              <div className="sx-card-image"><Image src={service.image} alt={service.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 33vw" loading="lazy" /><span className="sx-card-number">{service.number} / ARFA</span><span className="sx-card-arrow" aria-hidden="true"><ArrowUpRight size={20} /></span></div>
              <div className="sx-card-copy"><div><h3>{service.title}</h3><p>{service.description}</p><ul className="sx-offering-list">{service.offerings.map((offering) => <li key={offering.id} id={offering.id}><strong>{offering.title}</strong><span>{offering.description}</span></li>)}</ul></div><span className="sx-card-cta">Discuss this service <ArrowRight size={15} /></span></div>
            </Link>
          </Reveal>)}
        </div>
      </section>

      <section className="sx-partner sx-container" aria-labelledby="sx-partner-title">
        <Reveal className="sx-partner-intro"><p className="sx-eyebrow">The ARFA approach</p><h2 id="sx-partner-title">More than a service.<br /><em>A partner in your growth.</em></h2><p>We combine creative thinking, technical expertise and business understanding to build digital solutions that work together.</p></Reveal>
        <div className="sx-feature-grid">{features.map(({ title, text, Icon }, index) => <Reveal key={title} delay={index * .06}><article className="sx-feature"><span className="sx-feature-icon"><Icon size={21} strokeWidth={1.6} /></span><span className="sx-feature-index">0{index + 1}</span><h3>{title}</h3><p>{text}</p></article></Reveal>)}</div>
      </section>

      <section className="sx-process" aria-labelledby="sx-process-title"><div className="sx-container"><Reveal className="sx-section-heading sx-process-heading"><div><p className="sx-eyebrow">A clear path forward</p><h2 id="sx-process-title">From first thought<br />to <em>what&apos;s next.</em></h2></div><p>Good work comes from a thoughtful process, shared decisions and room to keep improving.</p></Reveal><div className="sx-timeline">{process.map(([number, title, description], index) => <Reveal key={number} delay={index * .05}><article className="sx-step"><span className="sx-step-number">{number}</span><span className="sx-step-dot" aria-hidden="true" /><h3>{title}</h3><p>{description}</p></article></Reveal>)}</div></div></section>

      <section className="sx-faq sx-container" aria-labelledby="sx-faq-title"><Reveal className="sx-faq-intro"><p className="sx-eyebrow">Frequently asked questions</p><h2 id="sx-faq-title">A few things<br /><em>you may be wondering.</em></h2><p>Still have a question? We&apos;re happy to talk through your plans.</p><Link href="/contact" className="sx-inline-link">Talk to our team <ArrowUpRight size={16} /></Link></Reveal><div className="sx-faq-list">{faqs.map(([question, answer], index) => <details key={question}><summary><span>{String(index + 1).padStart(2, "0")}</span><strong>{question}</strong><b aria-hidden="true">+</b></summary><p>{answer}</p></details>)}</div></section>

      <section className="sx-cta"><div className="sx-cta-image"><Image src="/images/site-redesign/camera-editorial-warm.jpg" alt="Camera and creative materials arranged on a studio desk" fill sizes="100vw" /></div><div className="sx-container sx-cta-inner"><Reveal><p className="sx-eyebrow">Your next chapter starts here</p><h2>Ready to take your<br />business <em>further?</em></h2><p>Let&apos;s create something meaningful for your business. Tell us what you have in mind, and let&apos;s start building.</p><div className="sx-hero-actions"><Link href="/contact" className="sx-button sx-button-light">Start a Project <ArrowUpRight size={16} /></Link><a href={contactDetails.whatsappEnquiryUrl} target="_blank" rel="noopener noreferrer" className="sx-button sx-button-ghost">WhatsApp Us <ArrowUpRight size={16} /></a></div></Reveal></div></section>
    </main>
  );
}


