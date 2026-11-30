import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = { title: "About", description: "Meet ARFA, an independent creative and digital agency guided by curiosity, clarity and care." };
const values = [["01", "Stay curious", "Better questions lead to work that sees around corners."], ["02", "Make it matter", "Every detail should serve the bigger idea and the people it reaches."], ["03", "Work together", "The strongest outcomes come from trust, candour and shared ownership."], ["04", "Keep learning", "We stay open, test ideas and make room for better ways forward."]];
const process = [["01", "Listen", "Get close to the business, the brief and the people it needs to reach."], ["02", "Find direction", "Turn insight into a shared strategy and clear creative direction."], ["03", "Make together", "Bring the work to life with craft, collaboration and care."], ["04", "Move forward", "Launch, learn and make the next step stronger."]];

export default function AboutPage() {
  return <main id="main" className="page about-page"><div className="wrap">
    <PageBanner variant="about" eyebrow="A little about us" title={<>More than marketing. <span className="serif">A creative growth partner.</span></>} description="ARFA is an independent creative and digital agency bringing thoughtful strategy, distinctive design and useful technology together." image="/images/site-redesign/studio-collaboration-warm.jpg" imageAlt="Creative collaborators sharing ideas at a camera-equipped table; illustrative photography" imagePosition="center 48%" disclosure="Illustrative photography · Not ARFA staff" meta="Bellary, India / Open to the world" />
    <Reveal><section className="content-band split"><div><p className="eyebrow">Our story</p><h2>Built from a belief in <span className="serif">better possibilities.</span></h2></div><div><p>Businesses deserve creative partners who listen closely, think clearly and care about the details. ARFA exists to bring that kind of partnership to branding, marketing and digital work.</p><p>We bring different disciplines into one conversation, connecting what a business wants to say with what people need to see, feel and do.</p></div></section></Reveal>
    <Reveal><section className="content-band split"><div className="visual-card photo-card"><Image src="/images/site-redesign/about-creative-work.jpg" alt="Laptop and design tools arranged beside colour references on a bright creative desk" fill sizes="(max-width: 700px) 92vw, 48vw" /><span className="image-caption">Creative process / Illustrative photography</span></div><div><p className="eyebrow">Our vision &amp; mission</p><h2>Make meaningful things <span className="serif">move forward.</span></h2><p>Our vision is a business landscape where good ideas are expressed with clarity and care. Our mission is to help ambitious teams turn those ideas into cohesive brands, useful experiences and thoughtful growth.</p><Link className="text-link" href="/services">Explore what we do <ArrowUpRight size={16} /></Link></div></section></Reveal>
    <Reveal><section className="content-band"><p className="eyebrow">What guides us</p><h2>Our way of working.</h2><div className="principle-grid">{values.map(([num, title, body]) => <article className="principle" key={num}><span className="eyebrow">{num}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section></Reveal>
    <Reveal><section className="content-band"><p className="eyebrow">A thoughtful process</p><h2>From first hello<br /><span className="serif">to the next chapter.</span></h2><div className="process-list">{process.map(([n, title, detail]) => <div className="process-step" key={n}><span className="eyebrow">{n}</span><h3>{title}</h3><p>{detail}</p></div>)}</div></section></Reveal>
    <Reveal><section className="content-band"><div className="cta-band"><div><p className="eyebrow light">Good people make good work</p><h2>Tell us what<br /><span className="serif">you&apos;re imagining.</span></h2></div><Link href="/contact" className="button button-light">Start a conversation <ArrowUpRight size={16} /></Link></div></section></Reveal>
  </div></main>;
}



