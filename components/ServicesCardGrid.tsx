"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CodeXml, Megaphone, Palette, Share2, TrendingUp } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const priorityServices = [
  { id: "digital-marketing", title: "Digital Marketing", description: "A connected strategy across search, social and content to build awareness and measurable business growth.", image: "/images/site-redesign/marketing-dashboard-warm.jpg", Icon: TrendingUp, featured: true },
  { id: "branding-creative-design", title: "Branding & Creative Design", description: "Create a distinctive identity and cohesive creative that makes every brand touchpoint memorable.", image: "/images/site-redesign/brand-artwork-warm.jpg", Icon: Palette },
  { id: "social-media-marketing", title: "Social Media Marketing", description: "Build a consistent social presence with thoughtful content, community management and channel strategy.", image: "/images/site-redesign/social-media-card.webp", Icon: Share2 },
  { id: "performance-marketing", title: "Performance Marketing & Paid Ads", description: "Reach the right audience with focused Meta and Google campaigns built around leads, sales and results.", image: "/images/site-redesign/marketing-dashboard-warm.jpg", Icon: Megaphone },
  { id: "website-development", title: "Website & Software Development", description: "Build responsive websites and practical digital tools shaped around your customers and business.", image: "/images/site-redesign/website-development-photo.jpg", Icon: CodeXml },
];

export default function ServicesCardGrid() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div className="services-card-grid" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.08 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.055 } } }}>
      {priorityServices.map(({ id, title, description, image, Icon, featured }, index) => (
        <motion.article className={`services-offer-card${featured ? " services-offer-card-featured" : ""}`} key={id} variants={{ hidden: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.42 } } }}>
          <Link className="services-offer-link" href={`/services#${id}`} aria-label={`Explore ${title}`}>
            <div className="services-offer-image"><Image src={image} alt="" fill sizes="(max-width: 650px) 90vw, (max-width: 1000px) 44vw, 29vw" loading="lazy" /><span className="services-offer-number">{String(index + 1).padStart(2, "0")}</span><span className="services-offer-icon"><Icon size={21} strokeWidth={1.6} /></span></div>
            <div className="services-offer-copy"><div><h3>{title}</h3><p>{description}</p></div><span className="services-offer-cta">Explore Service <ArrowUpRight size={15} aria-hidden="true" /></span></div>
          </Link>
        </motion.article>
      ))}
    </motion.div>
  );
}
