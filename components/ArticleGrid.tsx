"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { articles } from "@/lib/articles";

export default function ArticleGrid() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const categories = ["All", ...new Set(articles.map((article) => article.category))];
  const visible = useMemo(() => articles.filter((article) => (category === "All" || article.category === category) && `${article.title} ${article.intro} ${article.category}`.toLowerCase().includes(query.trim().toLowerCase())), [category, query]);
  return <>
    <label className="article-search">Search articles<input type="search" placeholder="Try SEO, websites or branding" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
    <div className="article-filters" role="group" aria-label="Filter articles by category">{categories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
    <section className="blog-grid" aria-live="polite">{visible.map((article, index) => <article className="article-card" key={article.slug}><Link href={`/blog/${article.slug}`}><div className="article-art"><Image src={`/images/site-redesign/${article.image}`} alt={`${article.category} editorial photography`} fill sizes="(max-width: 700px) 92vw, 30vw" /><span>ARFA / {String(index + 1).padStart(2, "0")}</span></div><p className="eyebrow">{article.category}</p><h2>{article.title}</h2><p>{article.intro}</p><span className="text-link">Read article <ArrowUpRight size={16} /></span></Link></article>)}</section>{visible.length === 0 && <p className="article-empty">No articles match that search. Try a different term.</p>}
  </>;
}

