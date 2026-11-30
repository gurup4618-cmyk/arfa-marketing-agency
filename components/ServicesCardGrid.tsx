"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";

export default function ServicesCardGrid() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="services-card-grid"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.055 } } }}
    >
      {services.map((service, index) => (
        <motion.article
          className="services-offer-card"
          key={service.id}
          variants={{
            hidden: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.46, ease: [0.22, 1, 0.36, 1] } },
          }}
        >
          <Link className="services-offer-link" href={`/services#${service.id}`} aria-label={`Explore ${service.title}`}>
            <div className="services-offer-image">
              <Image src={`/images/site-redesign/${service.image}`} alt={`${service.alt}; illustrative photography`} fill sizes="(max-width: 650px) 90vw, (max-width: 1000px) 44vw, 29vw" loading={index < 3 ? "eager" : "lazy"} />
              <span className="services-offer-number">{service.number}</span>
              <span className="services-offer-image-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
            </div>
            <div className="services-offer-copy">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="services-offer-cta">Explore service <ArrowUpRight size={15} aria-hidden="true" /></span>
            </div>
          </Link>
        </motion.article>
      ))}
    </motion.div>
  );
}
