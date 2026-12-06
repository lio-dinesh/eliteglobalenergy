import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Phone } from "lucide-react";
import { leadership, media, site, values } from "@/lib/site";
import {
  AboutSection,
  CtaBanner,
  FeaturesSection,
  PageHero,
  ProcessSection,
  SectionTitle,
  StatsBand,
} from "@/components/Sections";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${site.legalName} — trusted solar solutions for a greener future.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" crumb="About Us" image={media.heroAbout} />

      {/* Journey */}
      <section className="section">
        <div className="container story">
          <div>
            <SectionTitle eyebrow="We Care for Energy Utility" title="Trusted Solar Solutions" accent="for a Greener Future">
              At {site.name}, we believe that transitioning to clean infrastructure should be seamless, efficient
              and impactful. Our team specialises in delivering utility-scale solar, open access projects and
              robust renewable engineering that empowers India&apos;s sustainable tomorrow.
            </SectionTitle>
            <div data-reveal>
              <Link href="/contact" className="btn">Contact Now <ArrowRight size={18} /></Link>
            </div>
          </div>
          <div className="story__img img-wipe" data-reveal>
            <Image src={media.rooftopMan} alt="Technician installing solar panels" fill sizes="(max-width: 991px) 100vw, 45vw" />
          </div>
        </div>
      </section>

      {/* Mission & values */}
      <section className="section section--soft">
        <div className="container values">
          <div>
            <SectionTitle eyebrow="Our Mission" title="Our Values" accent="Shape Us" />
            <ul className="values__list">
              {values.map((v) => (
                <li key={v} data-reveal>
                  <Check size={16} />
                  <p>{v}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="pillar values__principles" data-reveal data-tilt="6">
            <span className="eyebrow">Commitment to Excellence</span>
            <h3>Our Principles and Beliefs</h3>
            <h4>Integrity and Transparency</h4>
            <p>
              Our values reflect our dedication to integrity, excellence and innovation. We believe in fostering a
              culture that promotes growth and accountability. These principles guide our decisions and shape our
              organisational identity.
            </p>
          </div>
        </div>
      </section>

      <AboutSection showStoryLink={false} />
      <StatsBand />

      {/* Leadership */}
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Leadership" title="The People Behind" accent={site.name} center />
          <div className="pillars">
            {leadership.map((p, i) => (
              <div className="person" key={p.name} data-reveal data-tilt style={{ transitionDelay: `${i * 120}ms` }}>
                {p.photo ? (
                  <span className="person__avatar person__avatar--photo">
                    <Image src={p.photo} alt={`Portrait of ${p.name}`} fill sizes="132px" />
                  </span>
                ) : (
                  <span className="person__avatar" aria-hidden>
                    {p.name.replace(/^Dr\.\s*/, "").split(/[\s.]+/).filter(Boolean).slice(-2).map((w) => w[0]).join("")}
                  </span>
                )}
                <h3>{p.name}</h3>
                <span className="person__cred">{p.credentials}</span>
                <span className="person__role">{p.role}</span>
                <a href={`tel:${p.phone.replace(/\s/g, "")}`} className="text-link">
                  <Phone size={15} /> {p.phone}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />
      <FeaturesSection />

      <section className="section section--tight">
        <div className="container">
          <div className="join" data-reveal>
            <div>
              <span className="eyebrow">Join the Movement</span>
              <h2>Together we can power a brighter future.</h2>
              <p>Share your story, your projects, and inspire others to choose clean energy.</p>
            </div>
            <Link href="/contact" className="btn">Get Started <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
