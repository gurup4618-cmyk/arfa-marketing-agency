"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-white">
      <div className="mx-auto max-w-[1600px] px-5 pb-12 pt-16 sm:px-8 md:px-12 md:pt-24 lg:px-16">

        {/* Top intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#1E293B]" />
              <p className="text-xs font-bold tracking-[0.25em] text-[#64748B]">
                INDEPENDENT CREATIVE & DIGITAL AGENCY
              </p>
            </div>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#64748B]">
            We turn ambitious businesses into memorable brands through strategy,
            creativity and digital experiences.
          </p>
        </motion.div>

        {/* Main headline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative z-10"
        >
          <h1 className="text-[15vw] font-black leading-[0.82] tracking-[-0.085em] text-[#1E293B] sm:text-[13vw] lg:text-[11.5vw]">
            WE MAKE
            <br />
            <span className="flex items-center">
              BRANDS
              <span className="ml-3 inline-flex h-[0.65em] w-[0.65em] items-center justify-center rounded-full bg-[#1E293B] text-[0.38em] tracking-normal text-white sm:ml-6">
                ↗
              </span>
            </span>
          </h1>

          <div className="mt-3 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="text-[15vw] font-black leading-[0.82] tracking-[-0.085em] text-[#64748B] sm:text-[13vw] lg:text-[11.5vw]">
              UNIGNORABLE.
            </h2>

            <div className="max-w-xs pb-2 md:ml-5">
              <p className="text-sm leading-7 text-[#64748B]">
                Creative marketing. Real growth. We build brands people
                remember and businesses that move forward.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Visual showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="relative mt-16 overflow-hidden rounded-[28px] bg-[#1E293B] sm:mt-24"
        >
          <div className="absolute inset-0 opacity-20">
            <div className="absolute left-[10%] top-0 h-full w-px bg-white" />
            <div className="absolute left-[30%] top-0 h-full w-px bg-white" />
            <div className="absolute left-[50%] top-0 h-full w-px bg-white" />
            <div className="absolute left-[70%] top-0 h-full w-px bg-white" />
            <div className="absolute left-[90%] top-0 h-full w-px bg-white" />
          </div>

          <div className="relative grid min-h-[450px] grid-cols-1 items-center p-7 sm:p-12 lg:grid-cols-2 lg:p-16">

            {/* Left content */}
            <div className="relative z-10">
              <p className="text-xs font-semibold tracking-[0.25em] text-[#94A3B8]">
                STRATEGY / DESIGN / DIGITAL
              </p>

              <h3 className="mt-8 max-w-xl text-5xl font-black leading-[0.95] tracking-tight text-white sm:text-7xl">
                GOOD
                <br />
                IDEAS.
                <br />
                <span className="text-[#94A3B8]">BOLD EXECUTION.</span>
              </h3>

              <p className="mt-6 max-w-md text-sm leading-7 text-[#CBD5E1]">
                From the first idea to the final campaign, we create work that
                makes your brand stand out in a crowded digital world.
              </p>

              <a
                href="#services"
                className="mt-8 inline-flex items-center gap-4 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#1E293B] transition hover:bg-[#E2E8F0]"
              >
                Discover ARFA
                <span className="text-lg">↗</span>
              </a>
            </div>

            {/* Right graphic */}
            <div className="relative mt-14 flex min-h-[350px] items-center justify-center lg:mt-0">

              <motion.div
                animate={{ rotate: [0, 8, 0, -8, 0] }}
                transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                className="relative flex h-[270px] w-[270px] items-center justify-center rounded-full border border-white/20 sm:h-[350px] sm:w-[350px]"
              >
                <div className="absolute inset-5 rounded-full border border-white/20" />
                <div className="absolute inset-12 rounded-full border border-white/20" />
                <div className="absolute inset-20 rounded-full bg-[#334155]" />

                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0"
                >
                  <div className="absolute left-1/2 top-0 h-5 w-5 -translate-x-1/2 rounded-full bg-white" />
                  <div className="absolute bottom-0 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full bg-[#94A3B8]" />
                </motion.div>

                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="relative z-10 text-center"
                >
                  <p className="text-5xl font-black tracking-[-0.08em] text-white sm:text-7xl">
                    ARFA
                  </p>
                  <p className="mt-2 text-[10px] tracking-[0.3em] text-[#CBD5E1]">
                    CREATIVE STUDIO
                  </p>
                </motion.div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute right-0 top-4 rounded-2xl border border-white/10 bg-[#334155] p-5 shadow-2xl sm:right-4"
              >
                <p className="text-[10px] tracking-[0.2em] text-[#94A3B8]">
                  OUR MINDSET
                </p>
                <p className="mt-2 text-lg font-bold text-white">
                  Think bigger.
                </p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-5 left-0 rounded-2xl bg-white p-5 shadow-2xl sm:left-4"
              >
                <p className="text-[10px] tracking-[0.2em] text-[#64748B]">
                  THE APPROACH
                </p>
                <p className="mt-2 text-lg font-bold text-[#1E293B]">
                  Make it matter.
                </p>
              </motion.div>
            </div>
          </div>

          {/* Bottom strip */}
          <div className="relative flex flex-wrap justify-between gap-4 border-t border-white/10 px-7 py-6 sm:px-12">
            <p className="text-xs tracking-[0.2em] text-[#94A3B8]">
              BRANDING
            </p>
            <p className="text-xs tracking-[0.2em] text-[#94A3B8]">
              DIGITAL MARKETING
            </p>
            <p className="text-xs tracking-[0.2em] text-[#94A3B8]">
              WEB DESIGN
            </p>
            <p className="text-xs tracking-[0.2em] text-[#94A3B8]">
              PERFORMANCE
            </p>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col justify-between gap-4 border-b border-[#1E293B]/10 pb-10 sm:flex-row sm:items-center">
          <p className="text-sm text-[#64748B]">
            YOUR NEXT CHAPTER STARTS HERE.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 text-sm font-bold text-[#1E293B]"
          >
            Let&apos;s create something great <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
