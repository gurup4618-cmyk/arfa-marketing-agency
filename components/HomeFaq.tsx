"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";

const questions = [
  ["What services does ARFA Marketing Agency provide?", "ARFA is a digital marketing agency offering social media marketing, Meta and Google Ads, performance marketing, SEO, content marketing and lead generation, followed by branding and creative design, video and content creation, website development, and software and technology solutions."],
  ["How can ARFA help my business grow online?", "We help businesses reach the right audience through digital marketing strategy, advertising, SEO, creative campaigns and engaging content tailored to their goals."],
  ["Do you develop custom websites?", "Yes. We develop websites tailored to your business, brand identity, functionality requirements and target audience."],
  ["How can I start a project with ARFA?", "You can contact us through our website, WhatsApp or social media. Tell us about your business and project, and we will discuss the next steps."],
] as const;

export default function HomeFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <section className="home-faq" aria-labelledby="home-faq-title">
      <div className="home-faq-inner">
        <div className="home-faq-intro">
          <p className="eyebrow">FAQ / Common Questions</p>
          <h2 id="home-faq-title">Questions? We&apos;ve got <em>answers.</em></h2>
          <p className="home-faq-description">Choosing the right digital partner matters. Here are a few things businesses often ask us before getting started.</p>
          <Link className="home-faq-contact" href="/contact">Still have questions? Let&apos;s talk. <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>

        <div className="home-faq-list" aria-label="Frequently asked questions">
          {questions.map(([question, answer], index) => {
            const isOpen = openIndex === index;
            const buttonId = `home-faq-question-${index + 1}`;
            const answerId = `home-faq-answer-${index + 1}`;
            return (
              <article className={`home-faq-item${isOpen ? " is-open" : ""}`} key={question}>
                <h3>
                  <button id={buttonId} type="button" aria-expanded={isOpen} aria-controls={answerId} onClick={() => setOpenIndex(isOpen ? null : index)}>
                    <span>{question}</span>
                    <span className="home-faq-icon" aria-hidden="true">{isOpen ? <Minus size={19} strokeWidth={1.7} /> : <Plus size={19} strokeWidth={1.7} />}</span>
                  </button>
                </h3>
                <div id={answerId} className="home-faq-answer" role="region" aria-labelledby={buttonId} aria-hidden={!isOpen}>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p>{answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
