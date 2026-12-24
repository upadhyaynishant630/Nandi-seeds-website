import React from "react";
import { Link } from "react-router-dom";
import { SITE, SOCIAL_LINKS } from "../data/siteData";
import "./Footer.css";

/* =========================================================
   FARM MINERALS WARM LINEN (#F4EDE6) EDITORIAL FOOTER
   Sits cleanly as the final curtain-reveal chapter in #F4EDE6
   with clean all-caps columns, right-aligned email/social stack,
   and centered 4-petal botanical emblem.
========================================================= */

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="fm-footer" data-nav-theme="light">
      <div className="fm-footer__inner">
        {/* TOP ROW */}
        <div className="fm-footer__top">
          {/* LEFT 4 ALL-CAPS EDITORIAL COLUMNS */}
          <div className="fm-footer__cols">
            <div className="fm-footer__col">
              <span className="fm-footer__heading">SEED RANGE</span>
              <Link to="/seeds">PEARL MILLET HYBRIDS</Link>
              <Link to="/biological">BIOLOGICAL — COMING SOON</Link>
              <Link to="/seeds">STARTER TRIAL PACKS</Link>
            </div>

            <div className="fm-footer__col">
              <span className="fm-footer__heading">AGRI SOLUTIONS</span>
              <Link to="/agri-solutions">CONTRACT SEED PRODUCTION</Link>
              <Link to="/agri-solutions">VARIETY TRIALS &amp; DEMOS</Link>
              <Link to="/agri-solutions">QUALITY &amp; PURITY TESTING</Link>
              <Link to="/agri-solutions">SEED BIO-COATING</Link>
            </div>

            <div className="fm-footer__col">
              <span className="fm-footer__heading">COMPANY</span>
              <Link to="/about">ABOUT NANDI SEEDS</Link>
              <Link to="/about">BREEDING R&amp;D</Link>
              <Link to="/gallery">FIELD GALLERY</Link>
            </div>

            <div className="fm-footer__col">
              <span className="fm-footer__heading">NETWORK</span>
              <Link to="/dealers">BECOME A DEALER</Link>
              <Link to="/contact">AGRONOMY ADVISORY</Link>
              <Link to="/contact">CONTACT US</Link>
            </div>
          </div>

          {/* RIGHT CONTACT & VERTICAL SOCIAL STACK */}
          <div className="fm-footer__right">
            <p className="fm-footer__prompt">
              IF YOU HAVE ANY QUESTIONS FEEL FREE TO CONTACT US:
            </p>
            <a href={`mailto:${SITE.email}`} className="fm-footer__email">
              {SITE.email.toUpperCase()}
            </a>
            <a href={`tel:${SITE.phone}`} className="fm-footer__phone">
              {SITE.phone}
            </a>

            <ul className="fm-footer__socials">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    {s.label.toUpperCase()}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* BOTTOM 3-COLUMN BAR */}
        <div className="fm-footer__bottom">
          <p className="fm-footer__copy">
            &copy; {currentYear}. {SITE.name.toUpperCase()} PVT. LTD.
          </p>

          <Link
            to="/"
            className="fm-footer__emblem"
            aria-label={`${SITE.name} home`}
          >
            <img
              src="/images/logo/nandi-seeds-logo-transparent.png"
              alt={SITE.name}
              width="76"
              height="70"
              loading="lazy"
            />
          </Link>

          <div className="fm-footer__legal">
            <span>NASHIK, MAHARASHTRA</span>
            <span>·</span>
            <a
              href="https://virtumedia.in/"
              target="_blank"
              rel="noopener noreferrer"
            >
              DEVELOPED BY VIRTUMEDIA
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
