import type { Metadata } from "next";
import { media, site } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";
import { PageHero, SectionTitle } from "@/components/Sections";
import { MailAppIcon, MapAppIcon, OfficeAppIcon, PhoneAppIcon, SocialLinks } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${site.legalName} to start your renewable energy project.`,
};

const cards: { icon: typeof PhoneAppIcon; title: string; lines: { text: string; href?: string }[] }[] = [
  { icon: PhoneAppIcon, title: "Call Us", lines: [{ text: site.phone, href: `tel:${site.phoneHref}` }] },
  {
    icon: MailAppIcon,
    title: "Email Us",
    lines: [site.businessEmail, site.projectsEmail, site.email].map((e) => ({ text: e, href: `mailto:${e}` })),
  },
  { icon: OfficeAppIcon, title: "Head Office", lines: [{ text: site.headOffice }] },
  { icon: MapAppIcon, title: "Office", lines: [{ text: site.siteOffice }] },
];

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" crumb="Contact Us" image={media.heroContact} />

      <section className="section">
        <div className="container">
          <div className="contact-cards">
            {cards.map(({ icon: I, title, lines }) => (
              <div className="contact-card" key={title}>
                <span className="icon-box icon-box--app"><I /></span>
                <h3>{title}</h3>
                {lines.map((l) =>
                  l.href ? <a key={l.text} href={l.href}>{l.text}</a> : <p key={l.text}>{l.text}</p>,
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--flush-top">
        <div className="container contact-grid">
          <div className="contact-intro">
            <SectionTitle eyebrow="Start a Project" title="Let's Talk About" accent="Your Energy Goals">
              Let&apos;s discuss how we can provide the best energy solution for your home or business. Fill in the
              form and our team will get back to you.
            </SectionTitle>
            <div className="contact-intro__social" data-reveal>
              <span>Follow us</span>
              <SocialLinks className="social social--dark" />
            </div>
          </div>
          <div className="contact-form-box" data-reveal>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="map" aria-label="Map">
        <iframe
          title={`${site.name} location`}
          src={`https://www.google.com/maps?q=${encodeURIComponent("Gulecha Towers, Arcot Road, Vadapalani, Chennai 600026")}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
