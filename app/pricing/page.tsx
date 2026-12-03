import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { contactDetails } from "@/lib/contact";

export const metadata: Metadata = { title: "Pricing", description: "Discuss a clear, tailored scope for creative, digital and marketing work with ARFA." };
const steps = [["01", "Tell us what you need", "Share your goal, timing and the challenge you want to solve."], ["02", "Shape the scope", "We will discuss the work, the right deliverables and what is in or out."], ["03", "Review a proposal", "You will receive a clear project scope and fee before work begins."]];
const scopeFactors = ["The work and deliverables involved", "The timing and number of stages", "The people and specialist skills needed", "Any ongoing support after launch"];
const engagements = [
  ["A focused start", "For a specific question or a well-defined improvement.", ["Discovery conversation", "Agreed priority and deliverables", "Clear review points", "A written scope and timeline"]],
  ["A complete project", "For a new brand, website or campaign with connected parts.", ["Planning and creative direction", "Design and build or campaign delivery", "Feedback and refinement stages", "Launch handover and next steps"]],
  ["Ongoing partnership", "For teams who need consistent creative or digital support.", ["Shared priorities and cadence", "Agreed monthly scope", "Regular review and learning", "Flexible planning as needs evolve"]],
] as const;
const scopeOptions = [
  ["Digital marketing", "Connected campaigns built to reach the right audience and grow demand.", "Channel and audience planning", "Creative, ads and content", "Performance review and optimisation"],
  ["Branding & creative design", "A distinctive identity and creative system for every touchpoint.", "Brand discovery and direction", "Identity and design assets", "Creative campaign concepts"],
  ["Video & content creation", "Useful, engaging visual stories shaped for your channels.", "Content planning", "Video and photography", "Editing and delivery"],
  ["Website development", "A focused digital home for your business and customers.", "Page and journey planning", "Responsive design and build", "Launch handover"],
  ["Software & technology", "A tailored digital tool or reliable support for your workflow.", "Requirements discovery", "Application or system planning", "Build and support planning"],
] as const;
const faqs = [["Why are there no fixed package prices?", "The right scope depends on your goals, deliverables, timing and support needs. We provide a clear fee after understanding those details."], ["Can I start with a smaller project?", "Yes. A focused brief can be a useful way to solve one priority and learn how we work together."], ["What happens after I enquire?", "We discuss your goals and context, clarify the work, then share a proposal with the scope, timeline and fee."], ["Do you offer ongoing support?", "Ongoing arrangements can be discussed where the work and cadence are a good fit. The scope is agreed before it begins."]];

export default function PricingPage() {
  return <main id="main" className="page pricing-page"><div className="wrap">
    <PageBanner variant="pricing" eyebrow="Pricing / Clear from the start" title={<>Good work. <span className="serif">Clear scope.</span></>} description="Every brief is different. We will learn what you are trying to achieve, then put together a proposal with the scope, timing and fee clearly set out." image="/images/site-redesign/sunlight-workspace-warm.jpg" imageAlt="A minimal desk with a laptop in soft natural window light" imagePosition="center 72%" action={<Link href="/contact" className="page-banner-link">Start a conversation <ArrowUpRight size={16} /></Link>} />
    <Reveal><section className="pricing-approach"><div className="pricing-approach-title"><p className="eyebrow">A considered proposal</p><h2>Know what you&apos;re getting<br /><span className="serif">before we begin.</span></h2></div><div className="scope-panel"><p className="eyebrow">What shapes a quote</p><ul>{scopeFactors.map((factor) => <li key={factor}><Check size={16} />{factor}</li>)}</ul><p>We do not publish set package prices because the scope and effort depend on your brief. We will agree the details together before any work starts.</p></div></section></Reveal>
    <Reveal><section className="content-band scope-options"><p className="eyebrow">Common project starting points</p><h2>Choose a direction.<br/><span className="serif">We&apos;ll shape the scope.</span></h2><p>These examples show the kinds of work we can discuss. The exact deliverables, timeline and fee are confirmed in your proposal.</p><div className="scope-option-grid">{scopeOptions.map(([title, description, first, second, third])=><article key={title}><span className="eyebrow">Project scope</span><h3>{title}</h3><p>{description}</p><ul>{[first, second, third].map(item=><li key={item}><Check size={14}/>{item}</li>)}</ul><Link href={`/contact?service=${encodeURIComponent(title)}`} className="text-link">Discuss this project <ArrowUpRight size={15}/></Link></article>)}</div></section></Reveal>
    <Reveal><section className="content-band"><p className="eyebrow">Ways to work together</p><h2>A clear shape for<br/><span className="serif">different ambitions.</span></h2><div className="pricing-package-grid">{engagements.map(([title, description, items])=><article className="pricing-package" key={title}><span className="eyebrow">Tailored scope</span><h3>{title}</h3><p>{description}</p><ul>{items.map(item=><li key={item}><Check size={15}/>{item}</li>)}</ul><Link href={`/contact?project=${encodeURIComponent(title)}`} className="text-link">Discuss this option <ArrowUpRight size={16}/></Link></article>)}</div><p className="pricing-disclaimer">These are engagement formats, not fixed-price packages. A proposal will confirm inclusions, timing and fee for your project.</p></section></Reveal>
    <Reveal><section className="content-band pricing-steps"><p className="eyebrow">How it works</p><div className="pricing-step-grid">{steps.map(([number, title, description]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div></section></Reveal>
    <Reveal><section className="content-band pricing-faq"><p className="eyebrow">A few useful answers</p><h2>Pricing, plainly.</h2><div>{faqs.map(([question, answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section></Reveal>
    <Reveal><section className="pricing-contact-band"><div><p className="eyebrow light">A good first step</p><h2>Let&apos;s talk through<br /><span className="serif">your project.</span></h2></div><div><p>Bring a question, an early idea or a detailed brief. We will help you find a sensible place to start.</p><div className="pricing-actions"><Link href="/contact" className="button button-light">Request a proposal <ArrowUpRight size={16} /></Link><a href={contactDetails.whatsappEnquiryUrl} target="_blank" rel="noopener noreferrer" className="pricing-whatsapp">Or message us on WhatsApp <ArrowUpRight size={15} /></a></div></div></section></Reveal>
  </div></main>;
}


