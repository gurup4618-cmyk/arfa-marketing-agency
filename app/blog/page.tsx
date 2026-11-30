import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import ArticleGrid from "@/components/ArticleGrid";
import { articles } from "@/lib/articles";

export const metadata: Metadata = { title: "Journal", description: "Practical ideas on branding, websites, search and digital growth from ARFA." };

export default function BlogPage() {
  const featured = articles[0];
  return <main id="main" className="page blog-page"><div className="wrap">
    <PageBanner variant="blog" eyebrow="The ARFA journal / Notes &amp; ideas" title={<>Notes for <span className="serif">what&apos;s next.</span></>} description="Practical perspectives for building a clearer brand, a more useful website and thoughtful digital growth." image="/images/site-redesign/stationery-editorial-warm.jpg" imageAlt="Stationery and drawing materials in a bright editorial flat lay" imagePosition="center 40%" meta="Ideas for ambitious businesses" />
    <Reveal><section className="content-band"><p className="eyebrow">Featured article / {featured.category}</p><Link href={`/blog/${featured.slug}`} className="featured-draft"><div className="featured-draft-image"><Image src={`/images/site-redesign/${featured.image}`} alt={`${featured.category} editorial photography`} fill sizes="(max-width: 760px) 92vw, 52vw" /></div><div><h2>{featured.title}</h2><p>{featured.intro}</p><span className="text-link">Read the article <ArrowUpRight size={16}/></span></div></Link><p className="eyebrow">Ideas to put to work</p><h2>Make the next decision<br/><span className="serif">a little clearer.</span></h2><ArticleGrid /></section></Reveal>
    <Reveal><section className="content-band"><div className="cta-band"><div><p className="eyebrow light">Have a question worth exploring?</p><h2>Start a conversation.</h2></div><Link href="/contact" className="button button-light">Talk to ARFA <ArrowUpRight size={16} /></Link></div></section></Reveal>
  </div></main>;
}



