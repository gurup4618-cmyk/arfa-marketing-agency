"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Play, TrendingUp, MousePointer2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#080808] px-6 pb-20 pt-32">
      <div className="absolute right-0 top-0 h-[600px] w-[600px] rounded-full bg-lime-400/10 blur-[150px]" />
      <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-green-500/5 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 px-4 py-2"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-lime-400" />
            <span className="text-xs tracking-[2px] text-gray-300">
              DIGITAL MARKETING AGENCY · BALLARI
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-7xl lg:text-8xl"
          >
            WE TURN
            <br />
            BRANDS INTO
            <br />
            <span className="text-lime-400">GROWTH.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mt-8 max-w-xl text-lg leading-8 text-gray-400"
          >
            Creative marketing. Real growth. We help businesses build their
            brand, reach the right audience and turn attention into results.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              className="group flex items-center gap-3 rounded-full bg-lime-400 px-7 py-4 font-bold text-black transition hover:bg-lime-300"
            >
              Let&apos;s Grow Your Brand
              <ArrowUpRight
                size={20}
                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#portfolio"
              className="flex items-center gap-3 rounded-full border border-white/15 px-7 py-4 font-medium text-white transition hover:border-lime-400 hover:text-lime-400"
            >
              <Play size={16} />
              Explore Our Work
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-14 flex items-center gap-8 border-t border-white/10 pt-8"
          >
            <div>
              <p className="text-3xl font-bold text-white">360°</p>
              <p className="mt-2 text-sm text-gray-500">Marketing Solutions</p>
            </div>
            <div className="h-12 w-px bg-white/10" />
            <div>
              <p className="text-3xl font-bold text-white">∞</p>
              <p className="mt-2 text-sm text-gray-500">Growth Possibilities</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative mx-auto w-full max-w-lg"
        >
          <div className="relative rounded-[32px] border border-white/10 bg-[#111111] p-6 shadow-2xl shadow-lime-400/5 sm:p-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Growth Overview</p>
                <p className="mt-2 text-2xl font-bold text-white">
                  Brand Performance
                </p>
              </div>
              <div className="rounded-2xl bg-lime-400/10 p-3 text-lime-400">
                <TrendingUp size={24} />
              </div>
            </div>

            <div className="mt-10 flex h-64 items-end gap-3 sm:gap-5">
              {[30, 42, 35, 58, 50, 72, 65, 85, 76, 100].map(
                (height, index) => (
                  <motion.div
                    key={index}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{
                      duration: 0.8,
                      delay: index * 0.08,
                    }}
                    className={`flex-1 rounded-t-md ${
                      index === 9
                        ? "bg-lime-400"
                        : "bg-lime-400/20 hover:bg-lime-400/40"
                    }`}
                  />
                )
              )}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-6">
              <div>
                <p className="text-xs text-gray-500">Strategy</p>
                <p className="mt-1 font-semibold text-white">Creative + Data</p>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-lime-400/10 px-4 py-2 text-sm text-lime-400">
                <TrendingUp size={16} />
                Growth Focus
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -left-6 top-24 hidden rounded-2xl border border-white/10 bg-[#181818] p-4 shadow-xl sm:block"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-lime-400 p-3 text-black">
                  <MousePointer2 size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">More Reach</p>
                  <p className="text-xs text-gray-500">Digital visibility</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity }}
              className="absolute -right-6 bottom-24 hidden rounded-2xl border border-white/10 bg-[#181818] p-4 shadow-xl sm:block"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white/10 p-3 text-lime-400">
                  <TrendingUp size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Better Results</p>
                  <p className="text-xs text-gray-500">Growth driven</p>
                </div>
              </div>
            </motion.div>
          </div>

          <p className="mt-6 text-center text-xs tracking-[3px] text-gray-600">
            STRATEGY · CREATIVITY · PERFORMANCE
          </p>
        </motion.div>
      </div>
    </section>
  );
}
