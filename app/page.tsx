import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import HeroSlider from "@/components/HeroSlider";
import ClientShowcase from "@/components/ClientShowcase";
import FinalCTA from "@/components/FinalCTA";
import HomeFaq from "@/components/HomeFaq";
import ServicesCardGrid from "@/components/ServicesCardGrid";
import { articles } from "@/lib/articles";

const principles = [
  ["01", "Strategy with Purpose", "We start with your goals, audience and priorities."],
  ["02", "Design that Connects", "We create visuals and digital experiences that make your brand recognisable."],
  ["03", "Collaboration", "We believe clear communication and collaboration lead to better work."],
  ["04", "Growth", "We help you build, improve and evolve your digital presence."],
];

const process = [["01", "Discover"], ["02", "Plan"], ["03", "Create"], ["04", "Launch"], ["05", "Grow"]];
const strategyMarquee = "CREATIVE STRATEGY  •  DIGITAL GROWTH  •  BRANDING  •  DESIGN  •  MARKETING  •  TECHNOLOGY  •  ";

export default function Home() {
  return (
    <main id="main" className="home-redesign">
      <HeroSlider />

      <div className="home-marquee" aria-label="Creative strategy, digital growth, branding, design, marketing and technology">
        <div className="home-marquee-track" aria-hidden="true">{[0, 1].map((index) => <span key={index}>{strategyMarquee}</span>)}</div>
      </div>

      <div className="page"><div className="wrap">
        <Reveal className="section home-about-section" id="intro">
          <section className="home-about-intro" aria-labelledby="home-about-title">
            <div className="home-about-copy">
              <p className="eyebrow">About ARFA / Creative growth partner</p>
              <h2 id="home-about-title">We understand your vision.<br /><em>We build your brand.</em><br />We help you grow.</h2>
              <p>We are a creative digital marketing agency combining strategy, design, technology and storytelling to help businesses build stronger digital identities and meaningful connections.</p>
              <Link href="/about" className="text-link">Get to know ARFA <ArrowUpRight size={16} /></Link>
            </div>
            <div className="home-about-image">
              <Image src="/images/site-redesign/about-creative-work.jpg" alt="Creative branding materials and a laptop arranged on a bright design desk" fill sizes="(max-width: 760px) 92vw, 48vw" />
              <span>Clarity / Craft / Connection</span>
            </div>
          </section>
        </Reveal>

        <Reveal className="section home-services-section">
          <div className="section-head">
            <div><p className="eyebrow">What we do / 01—11</p><h2>Ideas made useful.<br /><span className="serif">Across every touchpoint.</span></h2></div>
            <Link href="/services" className="text-link">Explore all services <ArrowUpRight size={16} /></Link>
          </div>
          <ServicesCardGrid />
        </Reveal>

        <Reveal className="section home-why-section">
          <section className="home-why" aria-labelledby="home-why-title">
            <div className="home-why-intro"><p className="eyebrow">The ARFA approach</p><h2 id="home-why-title">Good work starts with a <em>thoughtful approach.</em></h2><p>We bring strategy, design, technology and people together to make the next step clearer.</p></div>
            <div className="home-principles">{principles.map(([number, title, description]) => <article className="home-principle" key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div><ArrowUpRight size={18} aria-hidden="true" /></article>)}</div>
          </section>
        </Reveal>

        <Reveal className="section home-process-section">
          <section className="home-process" aria-labelledby="home-process-title">
            <div className="home-process-heading"><p className="eyebrow">A shared process</p><h2 id="home-process-title">From first hello<br /><em>to what&apos;s next.</em></h2><p>Good work comes from listening, shared decisions and room to keep improving.</p></div>
            <ol className="home-process-steps">{process.map(([number, title]) => <li key={number}><span>{number}</span><strong>{title}</strong></li>)}</ol>
          </section>
        </Reveal>

        <Reveal className="section home-clients-section"><ClientShowcase /><div className="home-clients-link"><Link href="/work" className="text-link">Explore approved collaborations <ArrowUpRight size={16} /></Link></div></Reveal>

        <Reveal className="section journal-preview"><div className="section-head"><div><p className="eyebrow">The ARFA journal / Notes &amp; ideas</p><h2>Small insights.<br /><span className="serif">A clearer next step.</span></h2></div><Link className="text-link" href="/blog">Visit the journal <ArrowUpRight size={16} /></Link></div><div className="journal-preview-grid">{articles.slice(0, 2).map((article) => <Link href={`/blog/${article.slug}`} className="journal-preview-item" key={article.slug}><div><Image src={`/images/site-redesign/${article.image}`} alt={`${article.category} editorial photography`} fill sizes="(max-width: 760px) 92vw, 44vw" /></div><p className="eyebrow">{article.category}</p><h3>{article.title}</h3></Link>)}</div></Reveal>

        <Reveal className="section home-faq-reveal"><HomeFaq /></Reveal>
        <FinalCTA />
      </div></div>
    </main>
  );
}
