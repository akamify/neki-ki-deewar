"use client";

import { useEffect, useRef, useState } from "react";
import Brand from "./Brand";
import styles from "./Header.module.css";

const links = [
  ["#about", "About"],
  ["#how", "How It Works"],
  ["#mission", "Our Mission"],
  ["#gallery", "Gallery"],
  ["#faq", "FAQs"],
];
const CTA = "#contribute-form";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const headerRef = useRef(null);
  const menuRef = useRef(null);

  // Shrink / glass effect on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const els = links
      .map(([h]) => document.getElementById(h.slice(1)))
      .filter(Boolean);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && setActive("#" + e.target.id),
        ),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // This dropdown is not a modal: keep the page scrollable.
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuRef.current?.focus();
      }
    };
    const onPointer = (event) => {
      if (!headerRef.current?.contains(event.target)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 981px)");
    const onChange = (event) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <div className={styles.topBar}>
        <span className={styles.topDot} aria-hidden="true" />
        <span>Akhil Bhartiya Gramodyog Seva Sansthan</span>
        <i aria-hidden="true">·</i>
        <span>Est. 1985</span>
        <i aria-hidden="true">·</i>
        <span>Bahraich, Uttar Pradesh</span>
      </div>

      <header
        ref={headerRef}
        className={styles.header}
        data-scrolled={scrolled}
      >
        <div className={`wrap ${styles.inner}`}>
          <a
            href="#home"
            className={styles.brandLink}
            aria-label="नेकी की दीवार — Home"
            onClick={() => setOpen(false)}
          >
            <Brand />
          </a>

          <nav
            className={styles.navigation}
            data-open={open}
            id="links"
            aria-label="Main navigation"
            onBlur={(event) => {
              if (!headerRef.current?.contains(event.relatedTarget))
                setOpen(false);
            }}
          >
            {links.map(([href, label]) => (
              <a
                href={href}
                key={href}
                aria-current={active === href ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
            <a
              className={`${styles.donate} ${styles.mobileDonate}`}
              href={CTA}
              onClick={() => setOpen(false)}
            >
              Donate Now <span aria-hidden="true">↗</span>
            </a>
          </nav>

          <a className={`${styles.donate} ${styles.desktopDonate}`} href={CTA}>
            <span className="heart" aria-hidden="true">
              ♥
            </span>{" "}
            Donate Now <span aria-hidden="true">↗</span>
          </a>

          <button
            type="button"
            ref={menuRef}
            className={styles.menuButton}
            aria-controls="links"
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
              focusable="false"
            >
              {open ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </header>
    </>
  );
}
