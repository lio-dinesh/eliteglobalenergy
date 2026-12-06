"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Mail, Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/lib/site";
import { Logo } from "./Logo";
import { SocialLinks } from "./Icons";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Mobile menu: lock page scroll, close on Escape or when resized to desktop
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 992px)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    document.documentElement.classList.add("menu-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      document.documentElement.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-menu-open" : ""}`}>
      <div className="nav-backdrop" onClick={() => setOpen(false)} aria-hidden />

      <div className="container">
        <div className="navbar">
          <Logo />
          <nav id="main-nav" className={`nav${open ? " is-open" : ""}`} aria-label="Main">
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={pathname === item.href ? "is-active" : undefined}
                    aria-current={pathname === item.href ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="nav__mobile-extra">
              <Link href="/contact" className="btn btn--sm nav__mobile-cta">Get a Free Quote</Link>
              <a href={`tel:${site.phoneHref}`} className="nav__mobile-contact"><Phone size={16} /> {site.phone}</a>
              <a href={`mailto:${site.email}`} className="nav__mobile-contact"><Mail size={16} /> {site.email}</a>
              <SocialLinks className="social social--dark" />
            </div>
          </nav>
          <Link href="/contact" className="btn btn--sm navbar__cta">Get a Quote</Link>
          <a href={`tel:${site.phoneHref}`} className="navbar__call" aria-label={`Call ${site.phone}`}>
            <Phone size={20} />
          </a>
          <button
            className="navbar__toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
