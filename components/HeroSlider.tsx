"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FocusEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

const slides = [
  {
    theme: "Creative digital marketing agency",
    title: <>Strategy meets<br /><em>creativity.</em><br />Your brand deserves more.</>,
    description: "We help businesses build memorable brands, connect with their audience and grow through creative digital marketing, design and technology.",
    image: "/images/site-redesign/studio-hero-warm.jpg",
    alt: "A camera, laptop and smartphone arranged on a warm creative workspace",
    primary: "Explore Our Services",
    href: "/services",
    secondary: "Let's Talk",
  },
  {
    theme: "Digital marketing",
    title: <>MAKE YOUR BRAND<br />IMPOSSIBLE TO IGNORE.</>,
    description: "Creative campaigns and digital strategies that connect brands with the right audiences.",
    image: "/images/site-redesign/marketing-dashboard-warm.jpg",
    alt: "Marketing analytics displayed on a laptop and smartphone on a wooden desk",
    primary: "Our Services",
    href: "/services",
    secondary: "Get Started",
  },
  {
    theme: "Digital experiences",
    title: <>WE BUILD DIGITAL<br />EXPERIENCES THAT MATTER.</>,
    description: "Websites and digital products built to make your business stand out.",
    image: "/images/site-redesign/device-mockups-warm.jpg",
    alt: "Laptop, tablet and phone arranged as responsive interface mockups",
    primary: "View Our Projects",
    href: "/work",
    secondary: "Contact Us",
  },
  {
    theme: "Content & creative",
    title: <>CREATIVE IDEAS.<br />REAL IMPACT.</>,
    description: "Visual storytelling, content and campaigns designed to move your brand forward.",
    image: "/images/site-redesign/social-media-card.webp",
    alt: "A smartphone with a social media grid surrounded by printed photographs, a camera and notebook in natural sunlight",
    primary: "Explore",
    href: "/services",
    secondary: "Let's Work Together",
  },
];

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = hovered || focused;
  const touchStartX = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();
  const activeSlide = slides[activeIndex];

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setActiveIndex((index) => (index + 1) % slides.length);
      }
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion, activeIndex]);

  const move = (direction: number) => {
    setActiveIndex((index) => (index + direction + slides.length) % slides.length);
  };

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
  };

  return (
    <section
      className={`hero-slider${paused ? " is-paused" : ""}`}
      aria-label="ARFA agency highlights"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={handleBlur}
      onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null; }}
      onTouchEnd={(event) => {
        const start = touchStartX.current;
        const end = event.changedTouches[0]?.clientX;
        if (start !== null && end !== undefined && Math.abs(end - start) > 48) move(end < start ? 1 : -1);
        touchStartX.current = null;
      }}
    >
      <AnimatePresence initial={false} mode="sync">
        <motion.div
          key={activeSlide.image}
          className="hero-slide"
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.01 : 0.8, ease: "easeInOut" }}
          aria-hidden="true"
        >
          <motion.div
            className="hero-slide-zoom"
            initial={{ scale: reduceMotion ? 1 : 1.04 }}
            animate={{ scale: 1 }}
            transition={{ duration: reduceMotion ? 0.01 : 6.5, ease: "linear" }}
          ><Image src={activeSlide.image} alt="" fill priority={activeIndex === 0} sizes="(max-width: 760px) 92vw, 43vw" className="hero-slide-image" /></motion.div>
        </motion.div>
      </AnimatePresence>
      <div className="hero-slide-shade" />
      <div className="hero-slide-topline"><span>Independent creative &amp; digital agency <i /> Bellary, India</span></div>
      <div className="hero-slide-content" aria-live="off">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeIndex}
            className={activeIndex === 2 ? "hero-slide-copy hero-slide-copy-wide" : "hero-slide-copy"}
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.p className="hero-slide-kicker" initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : 0.04 }}><span /> {activeSlide.theme}</motion.p>
            <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : 0.1 }}>{activeSlide.title}</motion.h1>
            <motion.p className="hero-slide-description" initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : 0.2 }}>{activeSlide.description}</motion.p>
            <div className="hero-slide-actions">
              <motion.div initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.42, delay: reduceMotion ? 0 : 0.28 }}><Link className="hero-primary-button" href={activeSlide.href}>{activeSlide.primary}<ArrowUpRight size={17} /></Link></motion.div>
              <motion.div initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.42, delay: reduceMotion ? 0 : 0.34 }}><Link className="hero-secondary-button" href="/contact">{activeSlide.secondary}<ArrowUpRight size={16} /></Link></motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="hero-slide-footer">
        <a className="hero-slide-scroll" href="#intro"><span>Scroll to explore</span><ArrowDown size={14} /></a>
        <div className="hero-slide-controls" aria-label="Slide controls">
          <span className="hero-slide-count"><b>0{activeIndex + 1}</b> / 0{slides.length}</span>
          <div className="hero-slide-dots" role="group" aria-label="Choose a slide">
            {slides.map((slide, index) => <button key={slide.theme} type="button" aria-label={`Show slide ${index + 1}: ${slide.theme}`} aria-current={activeIndex === index ? "true" : undefined} onClick={() => setActiveIndex(index)}><span /></button>)}
          </div>
          <div className="hero-slide-arrows">
            <button type="button" onClick={() => move(-1)} aria-label="Previous slide"><ArrowLeft size={17} /></button>
            <button type="button" onClick={() => move(1)} aria-label="Next slide"><ArrowRight size={17} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}


