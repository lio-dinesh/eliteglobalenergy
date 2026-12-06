import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { media, services, site } from "@/lib/site";
import { CtaBanner, PageHero, ProcessSection, SectionTitle, StatsBand } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Services",
  description: `Utility-scale solar, rooftop solar, open access, EPC, BESS, O&M and renewable advisory services from ${site.legalName}.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Our Services" crumb="Services" image={media.heroServices} />

      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="15+ Services" title="Powering Your Future" accent="With Smart Energy" center>
            High-efficiency, end-to-end clean energy solutions — from feasibility and finance to engineering,
            construction, storage and long-term maintenance.
          </SectionTitle>
          <div className="service-grid">
            {services.map((s, i) => (
              <article className="service-tile" id={s.slug} key={s.slug} data-reveal data-tilt="6" style={{ transitionDelay: `${(i % 3) * 100}ms` }}>
                <div className="service-tile__img">
                  <Image src={s.image} alt={s.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                  <span className="service-tile__num">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="service-tile__body">
                  <span className="service-tile__cat">{s.category}</span>
                  <h3>{s.title}</h3>
                  <p>{s.excerpt}</p>
                  <ul>
                    {s.features.map((f) => (
                      <li key={f}><Check size={15} /> {f}</li>
                    ))}
                  </ul>
                  <Link href="/contact" className="text-link">Request a Quote <ArrowRight size={16} /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <StatsBand />
      <ProcessSection />
      <CtaBanner />
    </>
  );
}
