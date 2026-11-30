import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { articles } from "@/lib/articles";

export function generateStaticParams() { return articles.map(({ slug }) => ({ slug })); }
async function getArticle(slug: string) { return articles.find((article) => article.slug === slug); }
export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params; const article = await getArticle(slug);
  return article ? { title: article.title, description: article.intro } : { title: "Article not found" };
}
export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params; const article = await getArticle(slug); if (!article) notFound();
  const index = articles.findIndex((item) => item.slug === slug);
  const previous = articles[(index - 1 + articles.length) % articles.length];
  const next = articles[(index + 1) % articles.length];
  const related = articles.filter((item) => item.slug !== slug && item.category === article.category).concat(articles.filter((item) => item.slug !== slug && item.category !== article.category)).slice(0, 2);
  return <main id="main" className="page article-page"><article className="wrap"><div className="article-back"><Link className="text-link" href="/blog"><ArrowLeft size={16}/> Back to the journal</Link></div><header className="article-header"><p className="eyebrow">ARFA Journal / {article.category}</p><h1>{article.title}</h1><p>{article.intro}</p></header><div className="article-hero"><Image src={`/images/site-redesign/${article.image}`} alt={`${article.category} editorial photography`} fill priority sizes="(max-width: 900px) 92vw, 1100px" /></div><div className="article-body">{article.sections.map(([heading, body])=><section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}<p className="article-endnote">Every business and audience is different. Use these ideas as a starting point, then shape the right approach around your own goals.</p><Link href="/contact" className="button">Talk through your project <ArrowUpRight size={16}/></Link></div><nav className="article-navigation" aria-label="Article navigation"><Link href={`/blog/${previous.slug}`}><span>Previous article</span><strong>{previous.title}</strong></Link><Link href={`/blog/${next.slug}`}><span>Next article</span><strong>{next.title}</strong></Link></nav><section className="article-related"><p className="eyebrow">Continue reading</p><div>{related.map((item)=><Link href={`/blog/${item.slug}`} key={item.slug}><span>{item.category}</span><strong>{item.title}</strong><ArrowUpRight size={17}/></Link>)}</div></section></article></main>;
}

