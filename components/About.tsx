"use client";

import { motion } from "framer-motion";

const highlights = [
  { number: "01", title: "Think strategically", text: "Every move begins with a purpose." },
  { number: "02", title: "Create fearlessly", text: "Ideas deserve bold execution." },
  { number: "03", title: "Grow together", text: "Your growth is the real measure." },
];

export default function About() {
  return (
    <section
      id="about"
      className="overflow-hidden bg-white px-5 py-24 text-[#1E293B] md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-8 text-xs font-semibold tracking-[0.35em] text-[#64748B]">
            / A LITTLE ABOUT ARFA
          </p>

          <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.06em] md:text-7xl lg:text-[110px]">
            WE DON&apos;T
            <br />
            <span className="text-[#64748B]">JUST DO</span>
            <br />
            MARKETING.
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-[2rem] bg-[#1E293B] p-8 text-white md:min-h-[500px]">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:50px_50px]" />
              </div>

              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                className="absolute h-[280px] w-[280px] rounded-full border border-white/20 md:h-[380px] md:w-[380px]"
              >
                <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-white" />
              </motion.div>

              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                className="absolute h-[210px] w-[210px] rounded-full border border-dashed border-white/30 md:h-[300px] md:w-[300px]"
              />

              <div className="relative z-10 text-center">
                <p className="text-xs tracking-[0.4em] text-white/50">
                  INDEPENDENT CREATIVE STUDIO
                </p>

                <h3 className="mt-5 text-7xl font-bold tracking-[-0.08em] md:text-9xl">
                  ARFA
                </h3>

                <p className="mt-4 text-sm tracking-[0.3em] text-white/70">
                  THINK. CREATE. GROW.
                </p>
              </div>

              <div className="absolute bottom-6 left-6 text-xs text-white/50">
                BUILT FOR WHAT&apos;S NEXT.
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-between lg:col-span-7 lg:pl-10"
          >
            <div>
              <h3 className="max-w-3xl text-3xl font-medium leading-tight tracking-tight md:text-4xl lg:text-5xl">
                We are a creative and digital growth agency helping brands
                transform their ideas into powerful digital experiences.
              </h3>

              <div className="mt-8 max-w-2xl space-y-5 text-base leading-8 text-[#64748B] md:text-lg">
                <p>
                  At ARFA, we believe every brand has a story worth telling.
                  The right strategy, creative thinking and digital execution
                  can turn that story into something people connect with.
                </p>

                <p>
                  From building brands and creating websites to digital
                  campaigns and performance marketing, we bring ideas,
                  creativity and technology together to help businesses move
                  forward.
                </p>
              </div>
            </div>

            <div className="mt-14 border-t border-[#1E293B]/15">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="grid grid-cols-[55px_1fr] gap-4 border-b border-[#1E293B]/15 py-6 md:grid-cols-[70px_1fr_1fr] md:items-center"
                >
                  <span className="text-xs text-[#64748B]">
                    / {item.number}
                  </span>

                  <h4 className="text-xl font-semibold md:text-2xl">
                    {item.title}
                  </h4>

                  <p className="text-sm text-[#64748B] md:text-base">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 border-t border-[#1E293B]/15 pt-10"
        >
          <p className="text-center text-xs font-semibold tracking-[0.35em] text-[#64748B]">
            OUR MINDSET
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-4 text-center text-3xl font-semibold tracking-tight md:text-5xl lg:text-6xl">
            <span>STRATEGY</span>
            <span className="text-[#64748B]">+</span>
            <span>CREATIVITY</span>
            <span className="text-[#64748B]">+</span>
            <span>TECHNOLOGY</span>
            <span className="text-[#64748B]">=</span>
            <span className="text-[#64748B]">GROWTH</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
