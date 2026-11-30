"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Code2, Layers3, Megaphone, Palette, PenTool, Search, Smartphone, Sparkles, Store, Wrench } from "lucide-react";
import { clients } from "@/lib/clients";
import { contactDetails } from "@/lib/contact";

const services = [
  ["Website Development", "Thoughtful, responsive websites built around your business and customers.", "website-development-photo.jpg", Code2],
  ["E-commerce Development", "Online stores designed to make browsing and buying feel effortless.", "phone-laptop-warm.jpg", Store],
  ["Custom Software Development", "Practical digital tools tailored to the way your business works.", "digital-marketing-desk.jpg", Layers3],
  ["Mobile App Development", "Mobile experiences that keep your services close at hand.", "device-mockups-warm.jpg", Smartphone],
  ["Digital Marketing", "A connected digital presence shaped around your goals.", "marketing-dashboard-warm.jpg", Megaphone],
  ["Social Media Marketing", "Consistent social storytelling that helps your brand connect.", "social-media-card.webp", Sparkles],
  ["SEO Optimization", "A stronger foundation for search visibility and discovery.", "seo-desk-warm.jpg", Search],
  ["Google Ads & Meta Ads", "Focused paid campaigns built to reach the right audiences.", "paid-advertising.jpg", ArrowUpRight],
  ["Branding & Graphic Design", "Distinctive visual identities and creative assets for every touchpoint.", "brand-artwork-warm.jpg", Palette],
  ["UI/UX Design", "Clear, considered interfaces that make digital products easier to use.", "ux-wireframes.jpg", PenTool],
  ["Website Maintenance", "Ongoing care to keep your website current and dependable.", "sunlight-workspace-warm.jpg", Wrench],
  ["Web Hosting & Technical Support", "Reliable hosting guidance and technical help when you need it.", "web-interface.jpg", Check],
] as const;

const reasons = ["Creative & innovative ideas", "Customized business solutions", "Results-oriented strategy", "Transparent communication", "Modern technology", "Dedicated support"];
const process = [
  ["01", "Discover", "Understand your business and goals."],
  ["02", "Strategize", "Build a roadmap for your success."],
  ["03", "Create", "Design and develop your digital solution."],
  ["04", "Launch", "Deliver and launch your project."],
  ["05", "Grow", "Optimize, support and improve continuously."],
];
const industries = ["Retail & Shopping", "Fashion & Clothing", "Healthcare", "Education", "Real Estate", "Restaurants & Hospitality", "Manufacturing", "Professional Services"];
const faqs = [
  ["What services does ARFA Marketing Agency provide?", "ARFA provides website development, e-commerce development, custom software, mobile application development, digital marketing, SEO, social media marketing, performance marketing, branding, graphic design, UI/UX design and website maintenance."],
  ["How can ARFA help my business grow online?", "We help businesses build a stronger digital presence through websites, branding, digital marketing strategies, advertising, SEO and creative solutions tailored to their business goals."],
  ["Do you develop custom websites?", "Yes. We develop websites tailored to your business, brand identity, functionality requirements and target audience."],
  ["How can I start a project with ARFA?", "You can contact us through our website, WhatsApp or social media. Tell us about your business and project, and we will discuss the next steps."],
] as const;

// Replace null values with verified totals when approved company figures are available.
const verifiedStats: { label: string; value: number | null }[] = [
  { label: "Projects delivered", value: null },
  { label: "Clients served", value: null },
  { label: "Digital solutions", value: null },
  { label: "Industries served", value: null },
];

const heroSlides = [
  { kicker: "Brand & growth", title: <>We Build Brands That<br/><em>Move Businesses Forward.</em></>, text: "Creative strategy, modern technology and digital marketing that help businesses stand out, connect and grow.", image: "marketing-dashboard-warm.jpg", primary: "Let's Start a Project", primaryHref: "/contact", secondary: "Explore Our Services", secondaryHref: "/services" },
  { kicker: "Web & digital experience", title: <>Your Business Deserves<br/><em>a Better Experience.</em></>, text: "We create modern, high-performance websites and digital experiences that turn ideas into impactful online brands.", image: "device-mockups-warm.jpg", primary: "Explore Our Work", primaryHref: "/work", secondary: "Let's Talk", secondaryHref: "/contact" },
  { kicker: "Digital marketing", title: <>Get Seen. Get Remembered.<br/><em>Get Growing.</em></>, text: "Smart digital marketing strategies designed to connect your brand with the right audience and create meaningful growth.", image: "digital-marketing-desk.jpg", primary: "Discover Marketing", primaryHref: "/services", secondary: "Start Growing", secondaryHref: "/contact" },
  { kicker: "Creative & branding", title: <>Creativity That Makes<br/><em>Your Brand Different.</em></>, text: "From identity and visual design to creative storytelling, we bring your brand to life.", image: "brand-artwork-warm.jpg", primary: "Discover Our Creativity", primaryHref: "/services", secondary: "Contact Us", secondaryHref: "/contact" },
];
const creativeSlides = [
  ["Web design", "web-interface.jpg", "Plan clear, useful digital experiences around your business and its audience."],
  ["Brand identity", "brand-identity.jpg", "Build a distinctive visual language that carries across the customer journey."],
  ["E-commerce", "phone-laptop-warm.jpg", "Make product discovery and online shopping feel straightforward."],
  ["Social media creative", "social-media-card.webp", "Give your brand a considered, consistent voice across social channels."],
  ["Advertising", "paid-advertising.jpg", "Pair focused campaign planning with creative designed for its audience."],
  ["UI/UX", "ux-wireframes.jpg", "Make digital products easier to navigate, understand and use."],
] as const;

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return <motion.div className={className} initial={reduceMotion ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

export default function HomeRedesign() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeQuote, setActiveQuote] = useState(0);
  const [activeCreative, setActiveCreative] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [sliderPaused, setSliderPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (sliderPaused || reduceMotion) return;
    const timer = window.setInterval(() => setActiveSlide((index) => (index + 1) % heroSlides.length), 6200);
    return () => window.clearInterval(timer);
  }, [sliderPaused, reduceMotion]);
  const slide = heroSlides[activeSlide];

  return <main id="main" className="home-redesign">
    <section className="rd-hero" aria-label="ARFA agency highlights" aria-roledescription="carousel" onMouseEnter={() => setSliderPaused(true)} onMouseLeave={() => setSliderPaused(false)} onFocus={() => setSliderPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setSliderPaused(false); }} onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null; }} onTouchEnd={(event) => { const start = touchStartX.current; const end = event.changedTouches[0]?.clientX; if (start !== null && end !== undefined && Math.abs(end - start) > 48) setActiveSlide((index) => (index + (end < start ? 1 : -1) + heroSlides.length) % heroSlides.length); touchStartX.current = null; }}>
      <AnimatePresence initial={false}><motion.div key={slide.image} className="rd-hero-image-wrap" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduceMotion ? undefined : { opacity: 0 }} transition={{ duration: reduceMotion ? 0 : .8 }}><Image className="rd-hero-image" src={`/images/site-redesign/${slide.image}`} alt="" fill priority={activeSlide === 0} sizes="100vw" /></motion.div></AnimatePresence>
      <div className="rd-hero-shade" />
      <div className="rd-hero-top"><span>Independent creative &amp; digital agency</span><span>Bellary, India <i /></span></div>
      <motion.div key={activeSlide} className="rd-hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : .8 }}>
        <p className="eyebrow">Strategy Â· Creativity Â· Technology</p>
        <h1>{slide.title}</h1>
        <p className="rd-hero-description">{slide.text}</p>
        <div className="rd-actions"><Link className="rd-button rd-button-light" href={slide.primaryHref}>{slide.primary} <ArrowUpRight size={17} /></Link><Link className="rd-button rd-button-outline" href={slide.secondaryHref}>{slide.secondary} <ArrowDown size={15} /></Link></div>
      </motion.div>
      <div className="rd-hero-note"><span>{slide.kicker}</span><b>0{activeSlide + 1} / 0{heroSlides.length}</b></div>
      <div className="rd-hero-controls" role="group" aria-label="Choose hero slide"><button type="button" aria-label="Previous slide" onClick={() => setActiveSlide((activeSlide - 1 + heroSlides.length) % heroSlides.length)}><ArrowLeft size={16}/></button>{heroSlides.map((item,index)=><button type="button" key={item.kicker} aria-label={`Show slide ${index+1}: ${item.kicker}`} aria-current={activeSlide===index ? "true" : undefined} onClick={()=>setActiveSlide(index)}><span/></button>)}<button type="button" aria-label="Next slide" onClick={() => setActiveSlide((activeSlide + 1) % heroSlides.length)}><ArrowRight size={16}/></button><span className="rd-hero-progress" aria-hidden="true"><i key={activeSlide} /></span></div>
      <div className="rd-hero-orbit" aria-hidden="true"><span>ARFA</span><Sparkles size={20} /></div>
    </section>

    <div className="rd-brand-strip"><p className="eyebrow">Trusted by brands</p><div>{clients.map((client) => <Link href="/clients" key={client.name} aria-label={client.name}><Image src={client.logo} alt={client.name} width={160} height={78} sizes="(max-width: 700px) 24vw, 12vw" /></Link>)}</div></div>

    <div className="rd-container">
      <Reveal><section className="rd-about rd-section" id="about"><div className="rd-about-image"><Image src="/images/site-redesign/studio-collaboration-warm.jpg" alt="Creative collaborators sharing ideas around a studio table" fill sizes="(max-width: 760px) 92vw, 48vw" /><span>Thoughtful work starts with listening.</span></div><div className="rd-about-copy"><p className="eyebrow">A little about ARFA</p><h2>Creative Thinking.<br /><em>Smart Strategy. Real Results.</em></h2><p>ARFA Marketing Agency helps businesses grow in the digital world through creative branding, digital marketing, web development and strategic solutions.</p><p>We combine creativity, technology and marketing expertise to create meaningful digital experiences that help brands stand out, connect with customers and achieve sustainable growth.</p><Link className="rd-text-link" href="/about">Meet ARFA <ArrowUpRight size={16} /></Link></div></section></Reveal>

      <Reveal><section className="rd-section rd-services" id="services"><div className="rd-section-heading"><div><p className="eyebrow">What we do</p><h2>Good ideas,<br /><em>made useful.</em></h2></div><p>From first impression to lasting connection, we bring your digital presence together with care and intention.</p></div><div className="rd-service-grid">{services.map(([title, description, image, Icon], index) => <motion.article className="rd-service-card" key={title} initial={reduceMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: reduceMotion ? 0 : .45, delay: reduceMotion ? 0 : (index % 4) * .06 }}><Link href="/services" className="rd-service-image"><Image src={`/images/site-redesign/${image}`} alt={`${title} visual`} fill sizes="(max-width: 700px) 92vw, (max-width: 1000px) 45vw, 23vw" /><span className="rd-service-icon"><Icon size={18} /></span></Link><div className="rd-service-copy"><h3>{title}</h3><p>{description}</p><Link href="/services">Learn more <ArrowUpRight size={14} /></Link></div></motion.article>)}</div><div className="rd-centered"><Link className="rd-button rd-button-dark" href="/services">Explore All Services <ArrowUpRight size={16} /></Link></div></section></Reveal>

      <Reveal><section className="rd-why rd-section"><div className="rd-why-heading"><p className="eyebrow">Why choose ARFA</p><h2>Partnership with<br /><em>purpose.</em></h2><p>Good work comes from clear thinking, honest collaboration and a shared sense of what success looks like.</p></div><div className="rd-reason-grid">{reasons.map((reason, index) => <div className="rd-reason" key={reason}><span>0{index + 1}</span><Sparkles size={19} /><h3>{reason}</h3><ArrowUpRight size={15} /></div>)}</div></section></Reveal>

      <Reveal><section className="rd-section rd-work" id="work"><div className="rd-section-heading"><div><p className="eyebrow">Selected collaborations</p><h2>Good work is<br /><em>shared work.</em></h2></div><Link href="/work" className="rd-text-link">View All Work <ArrowUpRight size={16} /></Link></div><div className="rd-project-grid">{clients.map((client, index) => <Link href="/work" key={client.name} className={`rd-project rd-project-${index + 1}`}><div className="rd-project-logo"><Image src={client.logo} alt={client.name} fill sizes="(max-width: 700px) 92vw, 44vw" /></div><div className="rd-project-caption"><div><h3>{client.name}</h3><p>Client collaboration</p></div><small>0{index + 1}</small></div></Link>)}</div><p className="rd-disclosure">Client names and supplied logos are shown as a collaboration index. Project imagery, case studies and results have not been supplied for publication.</p></section></Reveal>

      <Reveal><section className="rd-process rd-section"><div className="rd-section-heading"><div><p className="eyebrow">A shared process</p><h2>From first thought<br /><em>to forward motion.</em></h2></div><p>Five considered steps. One close collaboration from the first conversation to what comes next.</p></div><div className="rd-process-grid">{process.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section></Reveal>

      <Reveal><section className="rd-section rd-industries"><div className="rd-section-heading"><div><p className="eyebrow">Industries we serve</p><h2>Different worlds.<br /><em>Thoughtful solutions.</em></h2></div><p>We shape each approach around a business, its customers and the decisions people need to make.</p></div><div className="rd-industry-grid">{industries.map((industry, index) => <div key={industry}><span>0{index + 1}</span><h3>{industry}</h3><ArrowUpRight size={16} /></div>)}</div></section></Reveal>

      <Reveal><section className="rd-section rd-creative"><div className="rd-section-heading"><div><p className="eyebrow">Creative capabilities</p><h2>Good ideas take<br/><em>many forms.</em></h2></div><p>Explore the kinds of work ARFA can help shape. Images are illustrative and do not represent published client case studies.</p></div><div className="rd-creative-slide"><AnimatePresence mode="wait" initial={false}><motion.div className="rd-creative-art" key={activeCreative} initial={reduceMotion ? false : { opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} exit={reduceMotion ? undefined : { opacity: 0 }} transition={{ duration: reduceMotion ? 0 : .35 }}><Image src={`/images/site-redesign/${creativeSlides[activeCreative][1]}`} alt={`${creativeSlides[activeCreative][0]} visual; illustrative photography`} fill sizes="(max-width: 760px) 92vw, 60vw" /></motion.div></AnimatePresence><div className="rd-creative-copy"><span className="eyebrow">0{activeCreative + 1} / 0{creativeSlides.length}</span><h3>{creativeSlides[activeCreative][0]}</h3><p>{creativeSlides[activeCreative][2]}</p><Link className="rd-text-link" href="/services">Explore this capability <ArrowUpRight size={16}/></Link><div className="rd-creative-controls"><button type="button" aria-label="Previous creative capability" onClick={()=>setActiveCreative((activeCreative - 1 + creativeSlides.length) % creativeSlides.length)}><ArrowLeft size={17}/></button><button type="button" aria-label="Next creative capability" onClick={()=>setActiveCreative((activeCreative + 1) % creativeSlides.length)}><ArrowRight size={17}/></button></div></div></div></section></Reveal>

      <Reveal><section className="rd-stats rd-section"><div className="rd-stats-heading"><p className="eyebrow">ARFA in perspective</p><h2>Built on ideas.<br /><em>Growing with you.</em></h2><p>We are preparing these figures for publication. Verified totals can be added here.</p></div><div className="rd-stat-grid">{verifiedStats.map((stat) => <div key={stat.label}><strong>{stat.value === null ? "â€”" : stat.value.toLocaleString()}</strong><span>{stat.label}</span><small>{stat.value === null ? "Verified figure to be added" : ""}</small></div>)}</div></section></Reveal>

      <Reveal><section className="rd-section rd-testimonials"><div className="rd-section-heading"><div><p className="eyebrow">Kind words, when they are ready</p><h2>Stories worth<br /><em>sharing.</em></h2></div><p>Weâ€™re preparing this space for client feedback. We will share approved testimonials here.</p></div><div className="rd-quote-card"><div className="rd-quote-mark">â€œ</div><AnimatePresence mode="wait"><motion.div key={activeQuote} initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduceMotion ? undefined : { opacity: 0 }} transition={{ duration: reduceMotion ? 0 : .25 }}><p>Client feedback will appear here once approved for publication.</p><span>Editable testimonial placeholder</span></motion.div></AnimatePresence><div className="rd-quote-controls"><button type="button" aria-label="Previous testimonial" onClick={() => setActiveQuote((activeQuote + 1) % 2)}><ArrowLeft size={17} /></button><span>0{activeQuote + 1} / 02</span><button type="button" aria-label="Next testimonial" onClick={() => setActiveQuote((activeQuote + 1) % 2)}><ArrowRight size={17} /></button></div></div></section></Reveal>

      <Reveal><section className="rd-section rd-faq" id="faq"><div className="rd-faq-heading"><p className="eyebrow">A few useful answers</p><h2>Frequently Asked<br /><em>Questions</em></h2><p>Canâ€™t find what youâ€™re looking for? <Link href="/contact">Talk to our team <ArrowUpRight size={14} /></Link></p></div><div className="rd-faq-list">{faqs.map(([question, answer], index) => <article className={openFaq === index ? "is-open" : ""} key={question}><button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{String(index + 1).padStart(2, "0")}</span><strong>{question}</strong><ChevronDown size={18} /></button><AnimatePresence initial={false}>{openFaq === index && <motion.div className="rd-faq-answer" initial={reduceMotion ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reduceMotion ? undefined : { height: 0, opacity: 0 }} transition={{ duration: reduceMotion ? 0 : .28 }}><p>{answer}</p></motion.div>}</AnimatePresence></article>)}</div></section></Reveal>

      <Reveal><section className="rd-cta"><Image src="/images/site-redesign/sunlight-workspace-warm.jpg" alt="Sunlit creative workspace" fill sizes="100vw" /><div className="rd-cta-overlay" /><div className="rd-cta-copy"><p className="eyebrow">Letâ€™s make something matter</p><h2>Ready to Take Your Business<br />to the <em>Next Level?</em></h2><p>Let&apos;s build something impactful together. Connect with ARFA Marketing Agency and turn your ideas into digital success.</p><div className="rd-actions"><Link className="rd-button rd-button-light" href="/contact">Start Your Project <ArrowUpRight size={16} /></Link><Link className="rd-button rd-button-outline" href="/contact">Contact Us <ArrowUpRight size={16} /></Link></div></div><a className="rd-cta-whatsapp" href={contactDetails.whatsappEnquiryUrl} target="_blank" rel="noopener noreferrer">Or message us on WhatsApp <ArrowUpRight size={15} /></a></section></Reveal>
    </div>
  </main>;
}


