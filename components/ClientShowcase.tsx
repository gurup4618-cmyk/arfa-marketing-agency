"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { clients } from "@/lib/clients";

export default function ClientShowcase() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="brands-section" aria-labelledby="brands-heading">
      <div className="brands-heading">
        <p className="eyebrow">Selected collaborations</p>
        <h2 id="brands-heading">THE BRANDS<br />WE WORK WITH</h2>
        <p className="brands-supporting-copy">
          Good ideas grow stronger when we grow together. We&apos;re proud to collaborate with businesses that trust us to bring their brands to life.
        </p>
      </div>
      <ul className="brand-logo-grid">
        {clients.map((client, index) => (
          <motion.li
            key={client.name}
            className="brand-logo-cell"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.42, delay: index * 0.045, ease: [0.22, 1, 0.36, 1] }}
          >
            <figure>
              <div className="brand-logo-frame brand-logo-wide">
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={250}
                  height={125}
                  sizes="(max-width: 620px) 40vw, (max-width: 980px) 28vw, 20vw"
                />
              </div>
              <figcaption>{client.name}</figcaption>
            </figure>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
