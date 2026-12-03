import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import HeroSlider from "@/components/HeroSlider";
import ClientShowcase from "@/components/ClientShowcase";
import FinalCTA from "@/components/FinalCTA";
import HomeFaq from "@/components/HomeFaq";
import ServicesCardGrid from "@/components/ServicesCardGrid";
import { clients } from "@/lib/clients";

const principles = [
  ["01", "Strategy with purpose", "We start with your goals, audience and priorities."],
  ["02", "Creative that connects", "We shape useful ideas into memorable brand experiences."],
  ["03", "Clear collaboration", "You stay close to the work, decisions and next steps."],
  ["04", "Focused on growth", "We learn, refine and help your digital presence evolve."],
];

const process = [
  ["01", "Discover", "Understand your business and goals."],
  ["02", "Plan", "Agree on the right strategy and scope."],
  ["03", "Create", "Bring the plan to life with considered work."],
  ["04", "Launch", "Put your campaign or experience into action."],
  ["05", "Improve", "Review, learn and keep moving forward."],
];

const portfolio = [
  { title: "Campaigns that connect", category: "Digital marketing", image: "digital-marketing.jpg" },
  { title: "A clearer brand identity", category: "Branding & creative", image: "brand-identity.jpg" },
  { title: "Digital experiences", category: "Web & technology", image: "web-interface.jpg" },
];

export default function Home() {
  return (
    <main id="main" className="home-redesign">
      <HeroSlider />

      <section className="home-trust-section" aria-label="Trusted clients">
        <div className="wrap home-trust-inner"><p className="eyebrow">Trusted by growing businesses</p><ul>{clients.map((client) => <li key={client.name}>{client.name}</li>)}</ul></div>
      </section>

      <div className="page"><div className="wrap">
        <Reveal className="section home-about-section" id="intro">
          <section className="home-about-intro" id="about" aria-labelledby="home-about-title">
            <div className="home-about-copy">
              <p className="eyebrow">About ARFA / Your digital growth partner</p>
              <h2 id="home-about-title">We understand your vision.<br /><em>We build your brand.</em><br />We help you grow.</h2>
              <p>ARFA is a digital marketing agency helping businesses reach the right people, build stronger brands and grow with confidence. We bring strategy, creative thinking and technology together around your goals.</p>
              <Link href="/about" className="text-link">Get to know ARFA <ArrowUpRight size={16} /></Link>
            </div>
            <div className="home-about-image">
              <Image src="/images/site-redesign/about-creative-work.jpg" alt="Creative branding materials and a laptop arranged on a bright design desk" fill sizes="(max-width: 760px) 92vw, 48vw" />
              <span>Clarity / Craft / Connection</span>
            </div>
          </section>
        </Reveal>

        <Reveal className="section home-services-section" id="services">
          <div className="section-head">
            <div><p className="eyebrow">Digital marketing / Branding / Technology</p><h2>Make your brand<br /><span className="serif">impossible to ignore.</span></h2></div>
            <Link href="/services" className="text-link">Explore our services <ArrowUpRight size={16} /></Link>
          </div>
          <ServicesCardGrid />
        </Reveal>

        <Reveal className="section home-why-section">
          <section className="home-why" aria-labelledby="home-why-title">
            <div className="home-why-intro"><p className="eyebrow">Why choose ARFA</p><h2 id="home-why-title">Good work starts with a <em>thoughtful approach.</em></h2><p>We bring clear thinking, creative craft and consistent communication to every collaboration.</p></div>
            <div className="home-principles">{principles.map(([number, title, description]) => <article className="home-principle" key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div><ArrowUpRight size={18} aria-hidden="true" /></article>)}</div>
          </section>
        </Reveal>

        <Reveal className="section home-portfolio-section" id="portfolio">
          <div className="section-head"><div><p className="eyebrow">Our creative work</p><h2>Ideas shaped<br /><span className="serif">for the real world.</span></h2></div><Link href="/work" className="text-link">Explore our work <ArrowUpRight size={16} /></Link></div>
          <div className="home-portfolio-grid">{portfolio.map((item, index) => <Link href="/work" className="home-portfolio-card" key={item.title}><div className="home-portfolio-image"><Image src={`/images/site-redesign/${item.image}`} alt={`${item.category} illustrative photography`} fill sizes="(max-width: 760px) 92vw, 30vw" /></div><div className="home-portfolio-caption"><div><p className="eyebrow">{item.category}</p><h3>{item.title}</h3></div><span>0{index + 1} <ArrowUpRight size={16} /></span></div></Link>)}</div>
          <p className="home-portfolio-note">These images illustrate our creative disciplines. Visit our work page for client collaborations and project details.</p>
        </Reveal>

        <Reveal className="section home-process-section">
          <section className="home-process" aria-labelledby="home-process-title">
            <div className="home-process-heading"><p className="eyebrow">Our process</p><h2 id="home-process-title">From first hello<br /><em>to what&apos;s next.</em></h2><p>Good work comes from listening, shared decisions and room to keep improving.</p></div>
            <ol className="home-process-steps">{process.map(([number, title, description]) => <li key={number}><span>{number}</span><strong>{title}</strong><small>{description}</small></li>)}</ol>
          </section>
        </Reveal>

        <Reveal className="section home-testimonials-section" id="testimonials">
          <section className="home-testimonials" aria-labelledby="home-testimonials-title"><div><p className="eyebrow">Testimonials</p><h2 id="home-testimonials-title">Good partnerships<br /><em>deserve a voice.</em></h2></div><div className="home-testimonial-note"><span aria-hidden="true">“</span><p>We value the businesses that trust us with their work. We&apos;re gathering client feedback approved for publication and will share their words here soon.</p><Link href="/clients" className="text-link">See our client collaborations <ArrowUpRight size={16} /></Link></div></section>
        </Reveal>

        <Reveal className="section home-faq-reveal"><HomeFaq /></Reveal>
        <FinalCTA />
      </div></div>

      <div className="page home-final-clients"><div className="wrap">
        <Reveal className="section home-clients-section"><ClientShowcase /></Reveal>
      </div></div>
    </main>
  );
}
