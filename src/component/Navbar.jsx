import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { NAV_LINKS, SITE, SOCIAL_LINKS } from "../data/siteData";
import { BotanicalCross } from "./ui/InteractivePrimitives";
import "./Navbar.css";

const MENU_DESCRIPTIONS = {
  "/": "OVERVIEW & AGRONOMIC STORY",
  "/seeds": "HIGH-YIELD PEARL MILLET HYBRIDS",
  "/biological": "DUAL-SEASON HYBRID MAIZE PORTFOLIO",
  "/agri-solutions": "TRIALS, LAB TESTING & BIO-COATING",
  "/about": "BREEDING HERITAGE SINCE 1994",
  "/gallery": "DEMO PLOTS, LABS & GROWER MEETS",
  "/dealers": "1,400+ AUTHORISED PARTNER NETWORK",
  "/contact": "DIRECT AGRONOMY & SALES DESK",
};

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [navTheme, setNavTheme] = useState("dark"); // "dark" => #F4EDE6 cream text; "light" => #404F1D olive text
  const location = useLocation();
  const isHome = location.pathname === "/";

  // Dynamic Per-Section Scroll Color Switching (exact Farm Minerals mechanic)
  useEffect(() => {
    let rafId = null;

    const evaluateTheme = () => {
      const y = window.scrollY;
      const probeY = 38;
      const probeX = Math.round(window.innerWidth * 0.5);
      const stack = document.elementsFromPoint(probeX, probeY);

      let detected = null;
      for (const el of stack) {
        if (el.closest?.(".fm-header, .fm-drawer, .fm-drawer-backdrop")) {
          continue;
        }
        const themed = el.closest?.("[data-nav-theme]");
        if (themed) {
          detected = themed.getAttribute("data-nav-theme");
          break;
        }
        if (el.closest?.(".page-hero, .cta-band, .footer")) {
          detected = "dark";
          break;
        }
      }

      if (!detected) {
        detected = isHome && y < 300 ? "dark" : "light";
      }

      setNavTheme(detected);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(evaluateTheme);
    };

    evaluateTheme();
    const timer = window.setTimeout(evaluateTheme, 120);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [location.pathname, isHome]);

  useEffect(() => {
    document.body.classList.toggle("menu-is-open", menuOpen);
    return () => document.body.classList.remove("menu-is-open");
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    setHoveredItem(null);
  };

  const isEarthAccent = hoveredItem === "/biological";

  return (
    <>
      <header
        className={`fm-header ${
          navTheme === "light" ? "fm-header--olive" : "fm-header--cream"
        }`}
      >
        <div className="fm-header__bar">
          {/* FAR LEFT: 4-PETAL BOTANICAL CROSS + MENU */}
          <button
            type="button"
            className="fm-header__menu-trigger"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="fm-editorial-drawer"
          >
            <BotanicalCross size={18} className="fm-header__cross" />
            <span>MENU</span>
          </button>

          {/* DEAD CENTER: OFFICIAL NANDI SEEDS BULL + WORDMARK LOGO */}
          <Link
            to="/"
            className="fm-header__brand"
            onClick={closeMenu}
            aria-label={`${SITE.name} home`}
          >
            <span className="fm-nandi-logo-mask" aria-hidden="true" />
          </Link>

          {/* FAR RIGHT: QUICK CATALOGUE + CONTACT LINKS */}
          <div className="fm-header__right">
            <Link
              to="/seeds"
              className="fm-header__quick-link"
              onClick={closeMenu}
            >
              SEEDS
            </Link>
            <Link
              to="/biological"
              className="fm-header__quick-link"
              onClick={closeMenu}
            >
              BIOLOGICAL
            </Link>
            <Link
              to="/contact"
              className="fm-header__contact"
              onClick={closeMenu}
            >
              <span>CONTACT US</span>
              <i className="fm-header__underline" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      {/* SLIDE-OUT HALF-SCREEN EDITORIAL DRAWER (#404F1D) */}
      <div
        className={`fm-drawer-backdrop ${menuOpen ? "is-open" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <aside
        id="fm-editorial-drawer"
        className={`fm-drawer ${menuOpen ? "is-open" : ""} ${
          isEarthAccent ? "fm-drawer--terracotta" : ""
        }`}
        aria-hidden={!menuOpen}
        aria-label="Site navigation"
      >
        {/* FAR-LEFT VERTICAL CLOSE RAIL */}
        <div className="fm-drawer__rail">
          <button
            type="button"
            className="fm-drawer__close"
            onClick={closeMenu}
            tabIndex={menuOpen ? 0 : -1}
          >
            <BotanicalCross size={17} />
            <span>CLOSE</span>
          </button>

          <span className="fm-drawer__rail-year">EST. {SITE.established}</span>
        </div>

        {/* MAIN EDITORIAL MENU COLUMN */}
        <div className="fm-drawer__main">
          <nav
            className={`fm-drawer__nav ${hoveredItem ? "has-hover" : ""}`}
            onMouseLeave={() => setHoveredItem(null)}
          >
            {[...NAV_LINKS, { label: "Contact", to: "/contact" }].map(
              (item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  tabIndex={menuOpen ? 0 : -1}
                  className={({ isActive }) =>
                    `fm-drawer__link ${
                      hoveredItem === item.to ? "is-hovered" : ""
                    } ${isActive ? "is-current" : ""}`
                  }
                  onMouseEnter={() => setHoveredItem(item.to)}
                  onFocus={() => setHoveredItem(item.to)}
                  onClick={closeMenu}
                >
                  <span className="fm-drawer__arrow" aria-hidden="true">
                    →
                  </span>
                  <span className="fm-drawer__title">{item.label}</span>
                  <span className="fm-drawer__meta">
                    {MENU_DESCRIPTIONS[item.to] || ""}
                  </span>
                </NavLink>
              )
            )}
          </nav>

          {/* DRAWER FOOTER: PARTNER LOGOS & DIRECT CONTACT */}
          <div className="fm-drawer__foot">
            <div className="fm-drawer__contact-col">
              <span className="fm-drawer__foot-label">DIRECT AGRONOMY DESK</span>
              <a href={`mailto:${SITE.email}`} tabIndex={menuOpen ? 0 : -1}>
                {SITE.email.toUpperCase()}
              </a>
              <a href={`tel:${SITE.phone}`} tabIndex={menuOpen ? 0 : -1}>
                {SITE.phone}
              </a>
            </div>

            <div className="fm-drawer__right-col">
              <div className="fm-drawer__logos">
                <img
                  src="/images/logo/nandi-seeds-logo.png"
                  alt={SITE.name}
                  loading="lazy"
                />
                <img
                  src="/images/logo/Biostand-logo.png"
                  alt="Biostadt"
                  loading="lazy"
                />
              </div>

              <div className="fm-drawer__socials">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={menuOpen ? 0 : -1}
                  >
                    {s.label.toUpperCase()}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Navbar;
