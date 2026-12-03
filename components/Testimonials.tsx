"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "Working with a creative agency should feel like a partnership, not just a transaction.",
    name: "Client Name",
    role: "Business Owner",
  },
  {
    quote:
      "Great creative work begins with understanding the business, the people and the vision.",
    name: "Client Name",
    role: "Founder",
  },
  {
    quote:
      "The best digital experiences make people feel something before they do anything.",
    name: "Client Name",
    role: "Brand Partner",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="overflow-hidden bg-[#1E293B] px-5 py-24 text-white md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-8 text-xs font-semibold tracking-[0.35em] text-white/50">
            / THE WORD ON US
          </p>

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.06em] md:text-7xl">
                GOOD
                <br />
                PEOPLE.
                <br />
                <span className="text-white/40">GOOD</span>
                <br />
                WORK.
              </h2>

              <p className="mt-8 max-w-sm text-base leading-7 text-white/60 md:text-lg">
                Strong partnerships are at the heart of everything we create.
                We believe the best results come from working together.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 md:p-14 lg:p-16">
                <div className="absolute right-5 top-0 text-[180px] font-bold leading-none text-white/[0.04] md:right-10 md:text-[250px]">
                  “
                </div>

                <div className="relative z-10">
                  <p className="text-xs tracking-[0.3em] text-white/40">
                    SAMPLE TESTIMONIAL — REPLACE WITH A VERIFIED REVIEW
                  </p>

                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mt-10 text-3xl font-medium leading-tight tracking-tight md:text-5xl lg:text-6xl"
                  >
                    &quot;{testimonials[0].quote}&quot;
                  </motion.h3>

                  <div className="mt-12 flex flex-col justify-between gap-5 border-t border-white/15 pt-8 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-xl font-semibold">
                        {testimonials[0].name}
                      </p>
                      <p className="mt-2 text-sm text-white/50">
                        {testimonials[0].role}
                      </p>
                    </div>

                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 text-2xl">
                      ↗
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {testimonials.slice(1).map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                    className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-7 transition-colors duration-300 hover:bg-white/[0.07] md:p-9"
                  >
                    <p className="text-[10px] tracking-[0.2em] text-white/40">
                      SAMPLE REVIEW
                    </p>

                    <p className="mt-6 text-xl leading-relaxed text-white/80 md:text-2xl">
                      &quot;{item.quote}&quot;
                    </p>

                    <div className="mt-8 border-t border-white/10 pt-6">
                      <p className="font-semibold">{item.name}</p>
                      <p className="mt-1 text-sm text-white/50">{item.role}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 border-t border-white/15 pt-12"
        >
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs tracking-[0.3em] text-white/40">
                THE NEXT SUCCESS STORY
              </p>

              <h3 className="mt-5 text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
                LET&apos;S MAKE
                <br />
                IT HAPPEN.
              </h3>
            </div>

            <a
              href="/contact"
              className="group inline-flex w-fit items-center gap-5 rounded-full bg-white px-8 py-5 text-[#1E293B] transition-all duration-300 hover:bg-[#E2E8F0]"
            >
              <span>Talk to our team</span>
              <span className="text-xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
