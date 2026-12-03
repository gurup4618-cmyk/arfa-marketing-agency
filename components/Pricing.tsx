"use client";

import { motion } from "framer-motion";

const plans = [
  {
    number: "01",
    name: "STARTER",
    description: "For businesses ready to build their digital presence.",
    features: [
      "Social media strategy",
      "Creative content planning",
      "Monthly content calendar",
      "Brand communication",
      "Performance insights",
    ],
    featured: false,
  },
  {
    number: "02",
    name: "GROWTH",
    description: "For brands ready to grow their reach and generate leads.",
    features: [
      "Growth strategy",
      "Social media management",
      "Creative campaigns",
      "Meta advertising strategy",
      "Lead generation planning",
      "Monthly performance review",
    ],
    featured: true,
  },
  {
    number: "03",
    name: "SCALE",
    description: "For ambitious brands ready to scale their marketing.",
    features: [
      "Advanced growth strategy",
      "Performance advertising",
      "Campaign creative direction",
      "Conversion optimisation",
      "Content strategy",
      "Reporting & analysis",
      "Priority collaboration",
    ],
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="overflow-hidden bg-[#F5F6F7] px-5 py-24 text-[#1E293B] md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <p className="mb-6 text-xs font-semibold tracking-[0.35em] text-[#64748B]">
            / INVEST IN YOUR GROWTH
          </p>

          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.06em] md:text-7xl lg:text-8xl">
              THE RIGHT
              <br />
              <span className="text-[#64748B]">STRATEGY.</span>
              <br />
              THE RIGHT FIT.
            </h2>

            <p className="max-w-sm text-lg leading-relaxed text-[#64748B]">
              Every business is different. Our solutions are built around your
              goals, your audience and the stage your business is at.
            </p>
          </div>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className={`relative flex flex-col rounded-[2rem] p-8 md:p-10 ${
                plan.featured
                  ? "bg-[#1E293B] text-white lg:-translate-y-4"
                  : "border border-[#1E293B]/10 bg-white text-[#1E293B]"
              }`}
            >
              {plan.featured && (
                <div className="mb-6 inline-flex w-fit rounded-full border border-white/20 px-4 py-2 text-xs tracking-[0.2em] text-white/80">
                  RECOMMENDED
                </div>
              )}

              {!plan.featured && (
                <p className="mb-6 text-xs tracking-[0.2em] text-[#64748B]">
                  / {plan.number}
                </p>
              )}

              <h3 className="text-4xl font-semibold tracking-[-0.05em]">
                {plan.name}
              </h3>

              <p
                className={`mt-4 min-h-[72px] text-sm leading-7 ${
                  plan.featured ? "text-white/60" : "text-[#64748B]"
                }`}
              >
                {plan.description}
              </p>

              <div
                className={`mt-8 border-t pt-8 ${
                  plan.featured ? "border-white/15" : "border-[#1E293B]/10"
                }`}
              >
                <p className="text-xs tracking-[0.2em] opacity-60">
                  CUSTOM PROPOSAL
                </p>

                <p className="mt-3 text-2xl font-semibold">
                  Let&apos;s discuss
                </p>

                <p
                  className={`mt-2 text-sm ${
                    plan.featured ? "text-white/50" : "text-[#64748B]"
                  }`}
                >
                  Pricing based on your requirements.
                </p>
              </div>

              <div
                className={`mt-8 border-t pt-8 ${
                  plan.featured ? "border-white/15" : "border-[#1E293B]/10"
                }`}
              >
                <p className="mb-6 text-xs tracking-[0.2em] opacity-60">
                  WHAT&apos;S INCLUDED
                </p>

                <ul className="space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm">
                      <span className="mt-0.5">↗</span>
                      <span
                        className={
                          plan.featured ? "text-white/80" : "text-[#64748B]"
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="/contact"
                className={`mt-10 flex items-center justify-between rounded-full px-6 py-4 transition-all duration-300 ${
                  plan.featured
                    ? "bg-white text-[#1E293B] hover:bg-[#E2E8F0]"
                    : "bg-[#1E293B] text-white hover:bg-[#334155]"
                }`}
              >
                <span>Discuss this plan</span>
                <span>↗</span>
              </a>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center text-sm text-[#64748B]">
          Need something different?{" "}
          <a
            href="/contact"
            className="font-semibold text-[#1E293B] underline underline-offset-4"
          >
            Request a custom solution.
          </a>
        </div>
      </div>
    </section>
  );
}
