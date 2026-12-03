"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { contactDetails } from "@/lib/contact";

export default function Contact() {
  return (
    <section
      id="contact"
      className="overflow-hidden bg-[#F5F6F7] px-5 py-24 text-[#1E293B] md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-8 text-xs font-semibold tracking-[0.35em] text-[#64748B]">
            / LET&apos;S TALK
          </p>

          <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.06em] md:text-7xl lg:text-8xl">
            GOT A GOOD
            <br />
            <span className="text-[#64748B]">THING IN</span>
            <br />
            MIND?
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#64748B] md:text-xl">
            Have an idea, a business or a brand that needs a fresh perspective?
            Tell us what you&apos;re thinking. We&apos;d love to hear about it.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-4"
          >
            <div className="rounded-[2rem] bg-[#1E293B] p-8 text-white md:p-10">
              <p className="text-xs tracking-[0.3em] text-white/50">
                YOUR NEXT MOVE
              </p>

              <h3 className="mt-8 text-3xl font-semibold leading-tight md:text-4xl">
                LET&apos;S TURN
                <br />
                IDEAS INTO
                <br />
                SOMETHING
                <br />
                REAL.
              </h3>

              <div className="mt-12 border-t border-white/15 pt-8">
                <p className="text-xs tracking-[0.25em] text-white/50">
                  START A CONVERSATION
                </p>

                <p className="mt-4 text-lg text-white/80">
                  Tell us about your project and we&apos;ll get back to you.
                </p>
              </div>

              <a
                href={contactDetails.whatsappEnquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex items-center justify-between rounded-full border border-white/20 px-6 py-4 transition-all duration-300 hover:bg-white hover:text-[#1E293B]"
              >
                <span>Chat on WhatsApp</span>
                <span className="text-xl">↗</span>
              </a>

              <a className="mt-4 block text-sm text-white/80" href={contactDetails.phoneHref}>Call {contactDetails.phoneDisplay}</a>
              <a className="mt-3 block text-sm text-white/80" href={contactDetails.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram ↗</a>

              <div className="mt-10 text-xs tracking-[0.2em] text-white/40">
                ARFA / CREATIVE & DIGITAL
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-8"
          >
            <form
              action="https://formsubmit.co/YOUR_EMAIL_HERE"
              method="POST"
              className="rounded-[2rem] bg-white p-6 shadow-sm md:p-12"
            >
              <input type="hidden" name="_subject" value="New ARFA Website Enquiry" />
              <input type="hidden" name="_captcha" value="false" />

              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <label className="mb-3 block text-xs font-semibold tracking-[0.2em] text-[#64748B]">
                    YOUR NAME *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Full name"
                    className="w-full border-b border-[#1E293B]/15 bg-transparent py-4 outline-none transition-colors focus:border-[#1E293B]"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-xs font-semibold tracking-[0.2em] text-[#64748B]">
                    EMAIL ADDRESS *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    className="w-full border-b border-[#1E293B]/15 bg-transparent py-4 outline-none transition-colors focus:border-[#1E293B]"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-xs font-semibold tracking-[0.2em] text-[#64748B]">
                    COMPANY / BRAND
                  </label>
                  <input
                    type="text"
                    name="company"
                    placeholder="Your company name"
                    className="w-full border-b border-[#1E293B]/15 bg-transparent py-4 outline-none transition-colors focus:border-[#1E293B]"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-xs font-semibold tracking-[0.2em] text-[#64748B]">
                    WHAT DO YOU NEED? *
                  </label>
                  <select
                    name="service"
                    required
                    defaultValue=""
                    className="w-full border-b border-[#1E293B]/15 bg-transparent py-4 outline-none transition-colors focus:border-[#1E293B]"
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    <optgroup label="Digital Marketing">
                      <option>Digital Marketing</option>
                      <option>Social Media Marketing</option>
                      <option>Meta & Google Ads</option>
                      <option>Performance Marketing</option>
                      <option>SEO Optimization</option>
                      <option>Content Marketing</option>
                      <option>Lead Generation</option>
                    </optgroup>
                    <optgroup label="Branding & Creative Design">
                      <option>Brand Identity</option>
                      <option>Graphic Design</option>
                      <option>Creative Campaigns</option>
                      <option>UI/UX Design</option>
                    </optgroup>
                    <optgroup label="Video Production & Content Creation">
                      <option>Promotional Videos</option>
                      <option>Reels & Social Media Content</option>
                      <option>Product Photography</option>
                      <option>Video Editing</option>
                    </optgroup>
                    <optgroup label="Website Development">
                      <option>Business Websites</option>
                      <option>Landing Pages</option>
                      <option>E-commerce Websites</option>
                    </optgroup>
                    <optgroup label="Software & Technology Solutions">
                      <option>Custom Software Development</option>
                      <option>Web Applications</option>
                      <option>Mobile Applications</option>
                      <option>Website Maintenance & Hosting</option>
                    </optgroup>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="mb-3 block text-xs font-semibold tracking-[0.2em] text-[#64748B]">
                    TELL US ABOUT YOUR PROJECT *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="What are you planning? Tell us a little about your project..."
                    className="w-full resize-none border-b border-[#1E293B]/15 bg-transparent py-4 outline-none transition-colors focus:border-[#1E293B]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="group mt-10 flex w-full items-center justify-between rounded-full bg-[#1E293B] px-8 py-5 text-white transition-all duration-300 hover:bg-[#334155]"
              >
                <span>Send project enquiry</span>
                <span className="text-xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>
              </button>

              <p className="mt-5 text-xs leading-6 text-[#64748B]">
                By submitting this form, you agree to be contacted regarding
                your enquiry.
              </p>
            </form>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 border-t border-[#1E293B]/15 pt-10"
        >
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <p className="text-sm text-[#64748B]">
              GOOD THINGS START WITH A CONVERSATION.
            </p>

            <Link
              href="/"
              className="group flex w-fit items-center gap-3 text-sm font-medium"
            >
              BACK TO TOP
              <span className="transition-transform duration-300 group-hover:-translate-y-1">
                ↑
              </span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
