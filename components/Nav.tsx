"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.href.slice(1));
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={`nav${open ? " nav--open" : ""}`}>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div className="wrap nav__inner">
          <a href="#hero" className="nav__brand">Irgi Febryansyah</a>
          <nav aria-label="Main" className="nav__links">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="nav__link"
                aria-current={active === l.href.slice(1) ? "true" : undefined}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <a href="#contact" className="btn nav__cta">
              Start a project
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="nav__toggle"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`nav-drawer${open ? " is-open" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="wrap" style={{ paddingTop: 96 }}>
          <nav aria-label="Menu">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="nav-drawer__link"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
