"use client";

import { motion } from "framer-motion";

const projects = [
  {
    number: "01",
    name: "BRAND IDENTITY",
    category: "Branding / Creative Direction",
    description: "Building brands with personality.",
    style: "bg-[#E5E7EB]",
    type: "identity",
  },
  {
    number: "02",
    name: "DIGITAL COMMERCE",
    category: "Web Design / Development",
    description: "Digital storefronts built to perform.",
    style: "bg-[#D8DEE8]",
    type: "commerce",
  },
  {
    number: "03",
    name: "SOCIAL CAMPAIGNS",
    category: "Digital Marketing / Content",
    description: "Creative that earns attention.",
    style: "bg-[#E8E4DF]",
    type: "social",
  },
  {
    number: "04",
    name: "GROWTH SYSTEMS",
    category: "Strategy / Performance",
    description: "Turning ambition into measurable growth.",
    style: "bg-[#CBD5E1]",
    type: "growth",
  },
];

function ProjectVisual({ type }: { type: string }) {
  if (type === "identity") {
    return (
      <div className="relative flex h-full min-h-[330px] items-center justify-center overflow-hidden bg-[#D8D4CC] md:min-h-[440px]">
        <div className="absolute left-[-10%] top-[-10%] h-[80%] w-[80%] rounded-full border border-[#1E293B]/20" />
        <div className="absolute bottom-[-20%] right-[-10%] h-[80%] w-[80%] rounded-full border border-[#1E293B]/20" />
        <div className="relative z-10 text-center">
          <p className="text-xs tracking-[0.4em] text-[#1E293B]/50">
            BRAND / DESIGN
          </p>
          <h3 className="mt-6 text-7xl font-bold tracking-[-0.1em] text-[#1E293B] md:text-9xl">
            A.
          </h3>
          <p className="mt-4 text-xs tracking-[0.4em] text-[#1E293B]/60">
            A NEW PERSPECTIVE
          </p>
        </div>
      </div>
    );
  }

  if (type === "commerce") {
    return (
      <div className="relative flex h-full min-h-[330px] items-center justify-center overflow-hidden bg-[#1E293B] md:min-h-[440px]">
        <div className="absolute inset-6 border border-white/10 md:inset-10" />
        <div className="absolute inset-12 border border-white/10 md:inset-20" />

        <div className="relative z-10 flex flex-col items-center">
          <div className="flex h-40 w-40 rotate-[-8deg] items-center justify-center bg-[#F5F6F7] shadow-2xl md:h-56 md:w-56">
            <div className="text-center text-[#1E293B]">
              <p className="text-[10px] tracking-[0.4em]">ONLINE STORE</p>
              <p className="mt-4 text-4xl font-bold tracking-[-0.08em]">
                STUDIO
              </p>
              <div className="mx-auto mt-4 h-[2px] w-12 bg-[#1E293B]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "social") {
    return (
      <div className="relative flex h-full min-h-[330px] items-center justify-center overflow-hidden bg-[#E8E4DF] md:min-h-[440px]">
        <div className="absolute left-[-15%] top-[10%] h-64 w-64 rounded-full bg-[#C6B9AB] blur-sm" />
        <div className="absolute bottom-[-15%] right-[-10%] h-72 w-72 rounded-full bg-[#A8B0BA] blur-sm" />

        <div className="relative z-10 rotate-6 border border-[#1E293B]/20 bg-white/60 p-8 backdrop-blur-md md:p-12">
          <p className="text-xs tracking-[0.4em] text-[#64748B]">
            CREATIVE CAMPAIGN
          </p>
          <h3 className="mt-6 text-5xl font-bold leading-none tracking-[-0.08em] md:text-7xl">
            MAKE
            <br />
            SOME
            <br />
            NOISE.
          </h3>
          <div className="mt-6 flex justify-between text-xs tracking-widest">
            <span>CREATIVITY</span>
            <span>2026</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full min-h-[330px] items-center justify-center overflow-hidden bg-[#CBD5E1] md:min-h-[440px]">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute h-[280px] w-[280px] rounded-full border border-[#1E293B]/30 md:h-[380px] md:w-[380px]"
      />

      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute h-[190px] w-[190px] rounded-full border border-dashed border-[#1E293B]/30 md:h-[270px] md:w-[270px]"
      />

      <div className="relative z-10 text-center">
        <p className="text-xs tracking-[0.4em] text-[#1E293B]/60">
          GROWTH / PERFORMANCE
        </p>
        <h3 className="mt-5 text-6xl font-bold tracking-[-0.1em] md:text-8xl">
          SCALE.
        </h3>
        <p className="mt-4 text-xs tracking-[0.3em] text-[#1E293B]/60">
          THINK BEYOND LIMITS
        </p>
      </div>
    </div>
  );
}

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="overflow-hidden bg-white px-5 py-24 text-[#1E293B] md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="mb-6 text-xs font-semibold tracking-[0.35em] text-[#64748B]">
                / SELECTED WORK
              </p>

              <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.06em] md:text-7xl lg:text-8xl">
                MADE TO
                <br />
                <span className="text-[#64748B]">MAKE AN</span>
                <br />
                IMPACT.
              </h2>
            </div>

            <p className="max-w-sm text-lg leading-relaxed text-[#64748B]">
              A glimpse into the ideas, strategies and creative experiences
              that shape how brands show up.
            </p>
          </div>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 md:gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.number}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className={`group ${
                index % 2 === 1 ? "md:mt-24" : ""
              }`}
            >
              <div className="relative overflow-hidden rounded-[1.5rem] md:rounded-[2rem]">
                <ProjectVisual type={project.type} />

                <div className="absolute left-5 top-5 flex items-center gap-3 rounded-full bg-white/70 px-4 py-2 text-xs tracking-widest text-[#1E293B] backdrop-blur-md md:left-7 md:top-7">
                  / {project.number}
                </div>

                <div className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#1E293B] text-xl transition-all duration-500 group-hover:rotate-45 group-hover:bg-[#1E293B] group-hover:text-white md:bottom-7 md:right-7">
                  ↗
                </div>
              </div>

              <div className="mt-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#64748B]">
                    {project.description}
                  </p>
                </div>

                <p className="text-xs tracking-wide text-[#64748B]">
                  {project.category}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 border-t border-[#1E293B]/15 pt-12"
        >
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <h3 className="text-3xl font-semibold tracking-tight md:text-5xl">
              YOUR BRAND COULD
              <br />
              BE OUR NEXT STORY.
            </h3>

            <a
              href="/contact"
              className="group flex w-fit items-center gap-5 rounded-full bg-[#1E293B] px-8 py-5 text-white transition-all duration-300 hover:bg-[#334155]"
            >
              <span>Start a project</span>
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
