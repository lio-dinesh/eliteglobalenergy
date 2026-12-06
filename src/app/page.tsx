import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { media, site } from "@/lib/site";
import { Icon } from "@/components/Icons";
import { Faq } from "@/components/Faq";
import { ServicesCarousel } from "@/components/ServicesCarousel";
import {
  AboutSection,
  CtaBanner,
  FeaturesSection,
  ProcessSection,
  SectionTitle,
  SolutionSection,
  StatsBand,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      {/* ───────── Video hero ───────── */}
      <section className="hero">
        <video
          className="hero__video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
        >
          <source src={media.heroVideo} type="video/mp4" />
        </video>
        <div className="hero__overlay" />
        <div className="container hero__inner">
          <div className="hero__content">
          <span className="eyebrow eyebrow--light hero__anim" style={{ animationDelay: "0.1s" }}>
            <Icon name="zap" size={14} /> Renewable Energy Solutions
          </span>
          <h1 className="hero__anim" style={{ animationDelay: "0.25s" }}>
            Powering a <span className="text-accent">Sustainable</span> Future for All.
          </h1>
          <p className="hero__anim" style={{ animationDelay: "0.4s" }}>
            {site.name} delivers end-to-end renewable energy solutions across India — utility-scale solar plants,
            commercial &amp; residential rooftop solar, open access projects, EPC, battery storage and expert advisory.
          </p>
          <div className="btn-row hero__anim" style={{ animationDelay: "0.55s" }}>
            <Link href="/contact" className="btn">Get in Touch <ArrowRight size={18} /></Link>
            <Link href="/about" className="btn btn--outline">Who We Are</Link>
          </div>
          </div>
        </div>
      </section>

      <AboutSection />

      {/* ───────── Services carousel ───────── */}
      <section className="section services-band">
        <div className="container">
          <div className="section-head">
            <SectionTitle eyebrow="Our Services" title="An Exceptional Set of Services" accent="For Your Budget" />
            <Link href="/services" className="btn" data-reveal>View All Services <ArrowRight size={18} /></Link>
          </div>
          <ServicesCarousel />
        </div>
      </section>

      <ProcessSection />

      <SolutionSection />
      <FeaturesSection />
      <StatsBand />

      <CtaBanner />

      {/* ───────── FAQs ───────── */}
      <section className="section section--soft">
        <div className="container faq-wrap">
          <div>
            <SectionTitle eyebrow="FAQs" title="Frequently Asked" accent="Questions">
              Can&apos;t find what you&apos;re looking for? Our team is happy to help — just get in touch.
            </SectionTitle>
            <div className="faq-wrap__img img-wipe" data-reveal>
              <Image src={media.installer} alt="Installer fitting a solar panel on a roof" fill sizes="(max-width: 991px) 100vw, 40vw" />
            </div>
          </div>
          <Faq />
        </div>
      </section>
    </>
  );
}
