"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { services } from "@/lib/site";

/**
 * NOTE: This form is front-end only. Before launch, connect it to an
 * email/CRM service (e.g. Resend, Formspree, HubSpot) in handleSubmit.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: send `new FormData(e.currentTarget)` to your backend / form service.
    setSent(true);
    e.currentTarget.reset();
  }

  if (sent) {
    return (
      <div className="form-success">
        <CheckCircle2 size={48} />
        <h3>Thank you — we&apos;ve got your message!</h3>
        <p>Thank you! Our team will get back to you shortly.</p>
        <button className="btn btn--outline-dark" onClick={() => setSent(false)}>Send another message</button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label className="field">
        <span>Full name</span>
        <input name="name" required placeholder="Your name" autoComplete="name" />
      </label>
      <label className="field">
        <span>Email address</span>
        <input name="email" type="email" required placeholder="you@example.com" autoComplete="email" />
      </label>
      <label className="field">
        <span>Phone number</span>
        <input name="phone" type="tel" placeholder="Your phone" autoComplete="tel" />
      </label>
      <label className="field">
        <span>Service needed</span>
        <select name="service" defaultValue="">
          <option value="" disabled>Select a service</option>
          {services.map((s) => (
            <option key={s.slug}>{s.title}</option>
          ))}
          <option>Other</option>
        </select>
      </label>
      <label className="field field--full">
        <span>Message</span>
        <textarea name="message" rows={5} required placeholder="Tell us about your project and energy requirements" />
      </label>
      <button className="btn" type="submit">
        <Send size={17} /> Send Message
      </button>
    </form>
  );
}
