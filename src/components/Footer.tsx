import Link from "next/link";
import { leadership, services, site } from "@/lib/site";
import { Logo } from "./Logo";
import { MailAppIcon, MapAppIcon, PhoneAppIcon, SocialLinks } from "./Icons";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__contact">
          <div className="footer__contact-item">
            <span className="icon-box icon-box--app"><MailAppIcon width={60} height={60} /></span>
            <div>
              <h4>Email Us</h4>
              <a href={`mailto:${site.businessEmail}`}>{site.businessEmail}</a>
              <a href={`mailto:${site.projectsEmail}`}>{site.projectsEmail}</a>
            </div>
          </div>
          <div className="footer__contact-item">
            <span className="icon-box icon-box--app"><PhoneAppIcon width={60} height={60} /></span>
            <div>
              <h4>Call Us</h4>
              <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
            </div>
          </div>
          <div className="footer__contact-item">
            <span className="icon-box icon-box--app"><MapAppIcon width={60} height={60} /></span>
            <div>
              <h4>Head Office</h4>
              <p>{site.headOffice}</p>
            </div>
          </div>
        </div>

        <div className="footer__grid">
          <div className="footer__about">
            <Logo variant="badge" />
            <p>
              <strong>{site.legalName}</strong> — pioneering sustainable transformations through next-generation
              renewable energy solutions.
            </p>
            <SocialLinks />
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul className="footer__links">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/projects">Projects</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul className="footer__links">
              {services.filter((s) => s.featured).slice(0, 6).map((s) => (
                <li key={s.slug}><Link href={`/services#${s.slug}`}>{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Leadership</h4>
            <ul className="footer__people">
              {leadership.map((p) => (
                <li key={p.name}>
                  <strong>{p.name}</strong>
                  <span>{p.role}</span>
                  <a href={`tel:${p.phone.replace(/\s/g, "")}`}>{p.phone}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} {site.legalName}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
