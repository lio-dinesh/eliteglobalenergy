import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Phone } from "lucide-react";
import { features, media, process, projects, site, stats, strengths } from "@/lib/site";
import { Counter } from "./Motion";
import { Icon, featureAppIcons, statBadgeIcons } from "./Icons";

/* ───────── Section heading ───────── */
export function SectionTitle({
  eyebrow,
  title,
  accent,
  center = false,
  light = false,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  center?: boolean;
  light?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className={`section-title${center ? " section-title--center" : ""}${light ? " section-title--light" : ""}`} data-reveal>
      <span className="eyebrow">
        <Icon name="zap" size={14} /> {eyebrow}
      </span>
      <h2>
        {title} {accent && <span className="text-accent">{accent}</span>}
      </h2>
      {children && <p>{children}</p>}
    </div>
  );
}

/* ───────── Inner-page banner ───────── */
export function PageHero({ title, crumb, image }: { title: string; crumb: string; image: string }) {
  return (
    <section className="page-hero">
      <Image src={image} alt="" fill priority sizes="100vw" />
      <div className="container page-hero__inner">
        <h1 data-reveal>{title}</h1>
        <nav aria-label="Breadcrumb" className="breadcrumb" data-reveal>
          <Link href="/">Home</Link>
          <ChevronRight size={16} />
          <span>{crumb}</span>
        </nav>
      </div>
    </section>
  );
}

/* ───────── About ───────── */
/** `showStoryLink`: the "Our Full Story" button (links to /about), hidden on the About page itself. */
export function AboutSection({ showStoryLink = true }: { showStoryLink?: boolean }) {
  return (
    <section className="section about">
      <div className="container about__grid">
        {/* Image block: no reveal, tilt, wipe or float animations — only the 15+ counts up */}
        <div className="about__media">
          <div className="about__img about__img--main">
            <Image src={media.field} alt="Solar power plant" fill sizes="(max-width: 991px) 90vw, 45vw" />
          </div>
          <div className="about__img about__img--small">
            <Image src={media.house} alt="Home with rooftop solar panels" fill sizes="(max-width: 991px) 50vw, 22vw" />
          </div>
          <div className="about__badge">
            <strong className="count-hold" aria-label="15+">
              {/* invisible "15+" reserves the width so the badge doesn't resize while counting */}
              <span className="count-hold__ghost" aria-hidden="true">15+</span>
              <span className="count-hold__live" aria-hidden="true"><Counter value={15} suffix="+" duration={1800} /></span>
            </strong>
            <span>Renewable<br />Energy Services</span>
          </div>
        </div>
        <div className="about__content">
          <SectionTitle eyebrow="Empowering Change" title="Leading the Transition to" accent="Infinite Energy">
            At {site.name}, we don&apos;t just install solar panels — we design sustainable ecosystems. By
            combining world-class engineering with a commitment to the planet, we help businesses and homeowners
            achieve true energy independence.
          </SectionTitle>
          <p data-reveal>
            Our team specialises in utility-scale solar, open access projects and robust renewable engineering
            that empowers India&apos;s sustainable tomorrow.
          </p>
          <ul className="checklist" data-reveal>
            <li><Check size={16} /> Utility Scale Solar Plants</li>
            <li><Check size={16} /> Rooftop Solar (C&amp;I and Homes)</li>
            <li><Check size={16} /> Solar EPC Solutions</li>
            <li><Check size={16} /> Battery Energy Storage</li>
          </ul>
          {showStoryLink && (
            <div data-reveal>
              <Link href="/about" className="btn">Our Full Story <ArrowRight size={18} /></Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ───────── Work process ───────── */
export function ProcessSection() {
  return (
    <section className="section process">
      <div className="container">
        <SectionTitle eyebrow="How We Work" title="Our Simple" accent="Work Process" center />
        <ol className="flow">
          {process.map((p, i) => (
            <li className="flow__item" key={p.title} data-reveal style={{ transitionDelay: `${i * 150}ms` }}>
              <article className="flow__card">
                <div className="flow__media">
                  <Image src={p.image} alt="" fill sizes="(max-width: 991px) 100vw, 33vw" />
                  <span className="flow__step">Step {i + 1}</span>
                </div>
                <div className="flow__body">
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </article>
              {i < process.length - 1 && (
                <span className="flow__arrow" aria-hidden="true">
                  <ArrowRight size={22} />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────── Best solution / skills + call strip ───────── */
export function SolutionSection() {
  return (
    <section className="section solution">
      <div className="container">
        <div className="solution__grid">
          <div>
            <SectionTitle eyebrow="Why Choose Us" title="Creating a" accent="Sustainable World">
              High-efficiency, end-to-end clean energy solutions tailored to scale seamlessly with your power
              requirements — from a single home to grid-level plants.
            </SectionTitle>
            <div className="satisfaction" data-reveal>
              <Image
                src={media.happyClient}
                alt="Client and engineer reviewing plans at a solar power plant"
                fill
                sizes="(max-width: 991px) 100vw, 45vw"
              />
              <div className="satisfaction__badge">
                <strong aria-label="99%">
                  {/* invisible "99%" reserves the width so nothing shifts while it counts */}
                  <span className="satisfaction__ghost" aria-hidden="true">99%</span>
                  <span className="satisfaction__count" aria-hidden="true"><Counter value={99} suffix="%" duration={2000} /></span>
                </strong>
                <div>
                  <span>Customer Satisfaction</span>
                  <div className="satisfaction__bar"><i /></div>
                </div>
              </div>
            </div>
          </div>
          <div className="strengths">
            {strengths.map((s, i) => (
              <div className="strength" key={s.title} data-reveal data-tilt style={{ transitionDelay: `${i * 100}ms` }}>
                <span className="strength__num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Why choose us ───────── */
export function FeaturesSection() {
  return (
    <section className="section features">
      <div className="container">
        <SectionTitle eyebrow="Our Strengths" title="Reliable Green Technology," accent="Delivered End to End" center />
        <div className="features__grid">
          {features.map((f) => (
            <div className={`feature-card feature-card--media${f.hideIcon ? " feature-card--no-icon" : ""}`} key={f.title}>
              <div className="feature-card__media">
                <Image src={f.image} alt={f.title} fill sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 25vw" />
              </div>
              {!f.hideIcon && (() => {
                const App = featureAppIcons[f.icon as keyof typeof featureAppIcons];
                return App ? (
                  <span className="feature-card__icon feature-card__icon--app"><App /></span>
                ) : (
                  <span className="feature-card__icon"><Icon name={f.icon} size={34} /></span>
                );
              })()}
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Counters band ───────── */
export function StatsBand() {
  return (
    <section className="stats">
      <div className="container stats__grid">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            {s.image ? (
              <span className="stat__icon stat__icon--photo">
                <Image src={s.image} alt={s.label} fill sizes="76px" />
              </span>
            ) : (() => {
              const Badge = statBadgeIcons[s.icon as keyof typeof statBadgeIcons];
              return Badge ? (
                <span className="stat__icon stat__icon--badge"><Badge /></span>
              ) : (
                <span className="stat__icon"><Icon name={s.icon} size={34} /></span>
              );
            })()}
            <div>
              <strong><Counter value={s.value} suffix={s.suffix} /></strong>
              <span>{s.label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────── Projects ───────── */
export function ProjectsSection({ showTitle = true }: { showTitle?: boolean }) {
  return (
    <section className="section projects">
      <div className="container">
        {showTitle && (
          <div className="section-head">
            <SectionTitle eyebrow="Case Studies" title="Solar Energy Projects" accent="Built for the Future" />
            <Link href="/projects" className="btn" data-reveal>All Projects <ArrowRight size={18} /></Link>
          </div>
        )}
        <div className="projects__grid">
          {projects.map((p, i) => (
            <article className="project-card" key={p.title} data-reveal data-tilt="5" style={{ transitionDelay: `${i * 120}ms` }}>
              <div className="project-card__img">
                <Image src={p.image} alt="" fill sizes="(max-width: 991px) 100vw, 50vw" />
                <span className="post-card__tag">{p.category}</span>
              </div>
              <div className="project-card__body">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div className="project-card__stats">
                  {p.highlights.map((h) => (
                    <div key={h.label}>
                      <strong>{h.value}</strong>
                      <span>{h.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── CTA ───────── */
export function CtaBanner() {
  return (
    <section className="section section--tight">
      <div className="container">
        <div className="cta" data-reveal>
          <Image src={media.farm} alt="" fill sizes="(max-width: 1320px) 100vw, 1320px" />
          <div className="cta__inner">
            <h2>Empower Your Business With <span className="text-accent">Reliable Green Technology</span></h2>
            <p>Take your energy solutions to the next level with innovative, sustainable technology. Start saving costs while protecting the planet today.</p>
            <div className="btn-row">
              <Link href="/contact" className="btn">Get in Touch <ArrowRight size={18} /></Link>
              <a href={`tel:${site.phoneHref}`} className="btn btn--outline">
                <Phone size={18} /> {site.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
