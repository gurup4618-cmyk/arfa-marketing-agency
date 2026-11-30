"use client";

import { useState, type FormEvent } from "react";
import { contactDetails } from "@/lib/contact";

const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
const services = ["Brand strategy & branding", "Digital marketing", "Social media management", "Performance marketing & paid ads", "Website design & development", "E-commerce development", "SEO & organic growth", "Graphic design & creative content", "Video & photography", "UI / UX design", "Web applications & software solutions", "Something else"];

export default function EnquiryForm() {
  const [status, setStatus] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `ARFA project enquiry — ${data.get("company") || data.get("name")}`;
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone") || "Not provided"}`,
      `Company: ${data.get("company") || "Not provided"}`,
      `Service: ${data.get("service")}`,
      `Budget: ${data.get("budget") || "Prefer to discuss"}`,
      "",
      `Project: ${data.get("message")}`,
    ].join("\n");

    if (contactEmail) {
      window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("Your email app should open with the enquiry ready to send.");
      return;
    }

    window.open(`${contactDetails.whatsappUrl}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`, "_blank", "noopener,noreferrer");
    setStatus("Your project enquiry is ready to review and send in WhatsApp.");
  }

  return <form className="contact-form" onSubmit={submit}>
    <div className="field"><label htmlFor="name">Your name *</label><input id="name" name="name" autoComplete="name" required /></div>
    <div className="field"><label htmlFor="email">Email address *</label><input id="email" name="email" type="email" autoComplete="email" required /></div>
    <div className="field"><label htmlFor="phone">Phone</label><input id="phone" name="phone" type="tel" autoComplete="tel" /></div>
    <div className="field"><label htmlFor="company">Company / brand</label><input id="company" name="company" autoComplete="organization" /></div>
    <div className="field"><label htmlFor="service">Service *</label><select id="service" name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map((service) => <option key={service}>{service}</option>)}</select></div>
    <div className="field"><label htmlFor="budget">Approximate budget</label><select id="budget" name="budget" defaultValue=""><option value="">Prefer to discuss</option><option>Under ₹50,000</option><option>₹50,000–₹2,00,000</option><option>₹2,00,000–₹5,00,000</option><option>₹5,00,000+</option></select></div>
    <div className="field full"><label htmlFor="message">Tell us about your project *</label><textarea id="message" name="message" rows={5} required /></div>
    <div className="field full"><button className="button" type="submit">Prepare enquiry <span aria-hidden="true">↗</span></button></div>
    <p role="status" aria-live="polite" className="form-note">{status || (contactEmail ? "Your email app will open with your enquiry addressed to ARFA." : "Your enquiry will be prepared in WhatsApp for you to review and send. ARFA does not receive form data until you send the message.")}</p>
  </form>;
}
