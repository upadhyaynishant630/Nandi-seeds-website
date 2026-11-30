
import { useEffect, useState } from "react";
import {
  FiArrowUp,
  FiMessageCircle,
  FiPhone,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

import { SITE } from "../data/siteData";

import "./FloatingSocial.css";

/* =========================================================
   FloatingSocial
   Sticky quick-action rail:
   - WhatsApp
   - Direct phone call
   - Email enquiry
   - Back to top

   Appears after scrolling 320px.
========================================================= */

function FloatingSocial() {
  const [visible, setVisible] = useState(false);

  /* =======================================================
     SCROLL VISIBILITY
  ======================================================= */

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 320);
    };

    // Set initial visibility
    handleScroll();

    // Passive listener improves scroll performance
    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* =======================================================
     BACK TO TOP
  ======================================================= */

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* =======================================================
     CONTACT DETAILS
  ======================================================= */

  const siteName = SITE?.name || "Nandi Seeds";

  // WhatsApp requires country code and digits only
  const whatsappNumber = String(SITE?.whatsapp || "").replace(
    /\D/g,
    ""
  );

  // Phone link preserves international + prefix
  const phoneNumber = String(SITE?.phone || "").trim();

  const phoneHref = phoneNumber
    ? `tel:${phoneNumber.replace(/[^\d+]/g, "")}`
    : null;

  // WhatsApp message
  const whatsappMessage = encodeURIComponent(
    `Hello ${siteName}, I would like to know more about your seed varieties.`
  );

  const whatsappLink = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`
    : null;

  /* =======================================================
     EMAIL ENQUIRY
  ======================================================= */

  const emailLink = "mailto:corporate@biostadt.com";

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <div
      className={`floating-rail ${visible ? "rail-visible" : ""}`}
      aria-hidden={!visible}
    >
      {/* WHATSAPP */}
      {whatsappLink && (
        <a
          className="floating-button floating-whatsapp"
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          tabIndex={visible ? 0 : -1}
        >
          <FaWhatsapp />

          <span className="floating-tooltip">
            Chat on WhatsApp
          </span>
        </a>
      )}

      {/* PHONE CALL */}
      {phoneHref && (
        <a
          className="floating-button floating-call"
          href={phoneHref}
          aria-label={`Call ${SITE.phone}`}
          tabIndex={visible ? 0 : -1}
        >
          <FiPhone />

          <span className="floating-tooltip">
            Call us
          </span>
        </a>
      )}

      {/* EMAIL ENQUIRY */}
      <a
        className="floating-button floating-enquiry"
        href={emailLink}
        aria-label="Send an email enquiry to Biostadt"
        tabIndex={visible ? 0 : -1}
      >
        <FiMessageCircle />

        <span className="floating-tooltip">
          Send enquiry
        </span>
      </a>

      {/* BACK TO TOP */}
      <button
        type="button"
        className="floating-button floating-top"
        onClick={scrollToTop}
        aria-label="Back to top"
        tabIndex={visible ? 0 : -1}
      >
        <FiArrowUp />

        <span className="floating-tooltip">
          Back to top
        </span>
      </button>
    </div>
  );
}

export default FloatingSocial;
