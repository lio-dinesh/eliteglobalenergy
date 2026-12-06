import { site } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

/** Floating WhatsApp chat button (bottom-right on every page). Opens WhatsApp with a pre-filled service enquiry. */
export function WhatsAppButton() {
  const { number, message } = site.whatsapp;
  const href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      className="wa-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${site.name} on WhatsApp`}
    >
      <span className="wa-float__label" aria-hidden>Chat with us</span>
      <span className="wa-float__btn">
        <WhatsAppIcon width={32} height={32} />
      </span>
    </a>
  );
}
