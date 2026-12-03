"use client";

import { motion } from "framer-motion";

const services = [
  {
    number: "01",
    title: "Brand Strategy",
    subtitle: "Make your brand impossible to ignore.",
    description:
      "We build meaningful brand identities, positioning and creative direction that make your business stand out in a crowded market.",
    tags: ["Brand Identity", "Positioning", "Creative Direction"],
  },
  {
    number: "02",
    title: "Digital Marketing",
    subtitle: "Turn attention into opportunity.",
    description:
      "Strategic digital marketing campaigns designed to build awareness, reach the right audience and create measurable growth.",
    tags: ["Social Media", "Content", "Campaigns"],
  },
  {
    number: "03",
    title: "Performance Ads",
    subtitle: "Growth backed by strategy.",
    description:
      "High-performing Meta and digital advertising campaigns built to drive leads, sales and meaningful business results.",
    tags: ["Meta Ads", "Lead Generation", "Retargeting"],
  },
  {
    number: "04",
    title: "Web Experiences",
    subtitle: "Digital experiences that convert.",
    description:
      "Modern, high-performance websites that combine compelling design, intuitive experiences and conversion-focused development.",
    tags: ["Web Design", "Development", "E-commerce"],
  },
  {
    number: "05",
    title: "Visual Content",
    subtitle: "Create. Capture. Communicate.",
    description:
      "Photography, videos, creative campaigns and visual content that help your brand connect with people.",
    tags: ["Photography", "Video", "Reels"],
  },
  {
    number: "06",
    title: "Creative Design",
    subtitle: "Ideas made visually powerful.",
    description:
      "Creative design solutions that bring your brand to life across digital platforms, campaigns and communication.",
    tags: ["Graphic Design", "Campaign Design", "UI/UX"],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#F5F6F7] px-5 py-24 text-[#1E293B] md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-20 flex flex-col justify-between gap-8 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-[#64748B]">
              / WHAT WE DO
            </p>

            <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.06em] md:text-7xl lg:text-8xl">
              WHAT WE
              <br />
              <span className="text-[#64748B]">BRING TO</span>
              <br />
              THE TABLE.
            </h2>
          </div>

          <div className="max-w-sm pb-2">
            <p className="text-lg leading-relaxed text-[#64748B]">
              Strategy meets creativity. We help brands build their presence,
              connect with people and create momentum that matters.
            </p>
          </div>
        </motion.div>

        <div className="border-t border-[#1E293B]/20">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group border-b border-[#1E293B]/20"
            >
              <div className="grid gap-5 py-8 md:grid-cols-[80px_1fr_1fr_60px] md:items-center md:py-12">
                <span className="text-sm font-medium text-[#64748B]">
                  / {service.number}
                </span>

                <div>
                  <h3 className="text-3xl font-semibold tracking-tight transition-all duration-300 group-hover:translate-x-2 group-hover:text-[#64748B] md:text-5xl lg:text-6xl">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm text-[#64748B] md:text-base">
                    {service.subtitle}
                  </p>
                </div>

                <div className="max-w-md">
                  <p className="text-sm leading-7 text-[#64748B] md:text-base">
                    {service.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#1E293B]/15 px-3 py-1 text-xs text-[#64748B] transition-colors duration-300 group-hover:border-[#1E293B]/40 group-hover:text-[#1E293B]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#1E293B]/20 text-2xl transition-all duration-500 group-hover:rotate-45 group-hover:bg-[#1E293B] group-hover:text-white">
                  ↗
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 grid gap-8 overflow-hidden rounded-[2rem] bg-[#1E293B] p-8 text-white md:grid-cols-2 md:p-14 lg:p-20"
        >
          <div>
            <p className="mb-6 text-xs tracking-[0.3em] text-white/50">
              YOUR NEXT BIG MOVE
            </p>

            <h3 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              GOOD IDEAS.
              <br />
              GREAT EXECUTION.
            </h3>
          </div>

          <div className="flex flex-col justify-end">
            <p className="mb-8 max-w-md text-lg leading-relaxed text-white/65">
              Your brand deserves more than ordinary. Let’s build something
              people remember.
            </p>

            <a
              href="/contact"
              className="group inline-flex w-fit items-center gap-5 rounded-full border border-white/30 px-7 py-4 transition-all duration-300 hover:bg-white hover:text-[#1E293B]"
            >
              <span>Let&apos;s work together</span>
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
