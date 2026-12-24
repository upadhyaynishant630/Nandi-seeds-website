import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";

import {
  BIOLOGICAL_LABEL,
  CERTIFICATIONS,
  PROCESS_STEPS,
  SERVICES,
  SITE,
  STATS,
  TESTIMONIALS,
} from "../data/siteData";
import { PRODUCTS } from "../data/products";

import {
  BotanicalCross,
  DotButton,
  DrawLine,
  SplitWords,
} from "../component/ui/InteractivePrimitives";

import "../component/ProductCard.css";
import "./Home.css";

/* =========================================================
   HOME — CONCISE 6-CHAPTER NANDI SEEDS MONOGRAPH
   Farm Minerals (#F4EDE6 / #404F1D / #636F3D / #7C914D / #596A33)
   editorial aesthetic grounded 100% in Nandi Seeds' real data.
========================================================= */

const PAGE_SIZE = 4;

function Home() {
  const [heroOffset, setHeroOffset] = useState(0);
  const [productTab, setProductTab] = useState("seeds"); // "seeds" | "biological"
  const [pageIdx, setPageIdx] = useState(0);
  const [productStagger, setProductStagger] = useState(1);
  const [activeService, setActiveService] = useState(0);

  const productsRef = useRef(null);

  /* Subtle scroll parallax on Hero packshot & 3-card stair-step equalization */
  useEffect(() => {
    let rafId = null;

    const onFrame = () => {
      const vh = window.innerHeight || 1;
      const sy = window.scrollY;

      if (sy < vh * 1.4) {
        setHeroOffset(Math.min(sy * 0.14, 110));
      }

      if (productsRef.current) {
        const rect = productsRef.current.getBoundingClientRect();
        const raw = 1 - (vh * 0.8 - rect.top) / (vh * 0.72);
        setProductStagger(Math.min(Math.max(raw, 0), 1));
      }
    };

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(onFrame);
    };

    onFrame();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const seedProducts = useMemo(
    () => PRODUCTS.filter((p) => p.category !== BIOLOGICAL_LABEL),
    []
  );
  const biologicalProducts = useMemo(
    () => PRODUCTS.filter((p) => p.category === BIOLOGICAL_LABEL),
    []
  );

  const activeList = productTab === "biological" ? biologicalProducts : seedProducts;
  const totalPages = Math.max(1, Math.ceil(activeList.length / PAGE_SIZE));
  const safePage = Math.min(pageIdx, totalPages - 1);
  const sliceStart =
    safePage === totalPages - 1 && activeList.length > PAGE_SIZE
      ? activeList.length - PAGE_SIZE
      : safePage * PAGE_SIZE;
  const visibleProducts = activeList.slice(sliceStart, sliceStart + PAGE_SIZE);

  const switchTab = (tab) => {
    setProductTab(tab);
    setPageIdx(0);
  };

  return (
    <div className="fm-home" data-custom-motion="true">
      {/* =====================================================
          CHAPTER 1: FULL-BLEED ARCHITECTURAL HERO
      ===================================================== */}
      <section className="fm-hero" data-nav-theme="dark">
        <div className="fm-hero__backdrop" aria-hidden="true">
          <img
            src="/images/hero/hero-field.jpg"
            alt=""
            fetchPriority="high"
            decoding="async"
          />
          <div className="fm-hero__wash" />
        </div>

        <div className="fm-hero__grid">
          {/* Left Column */}
          <div className="fm-hero__left">
            <span className="fm-hero__kicker">
              TRUSTED SINCE {SITE.established} · BIOSTADT PARTNER
            </span>
            <SplitWords
              as="h1"
              className="fm-hero__h1"
              text={"Better Seeds.\nStronger Harvests."}
            />
          </div>

          {/* Center Column: Real Flagship Packshot */}
          <div className="fm-hero__center">
            <div
              className="fm-hero__artifact"
              style={{ transform: `translate3d(0, ${heroOffset}px, 0)` }}
            >
              <img
                src="/images/products/Nandi-75%20Packshot.png"
                alt="Nandi 75 Pearl Millet certified seed packshot"
              />
              <span className="fm-hero__pedestal" aria-hidden="true" />
            </div>
          </div>

          {/* Right Column */}
          <div className="fm-hero__right">
            <SplitWords
              as="h2"
              className="fm-hero__h2"
              text={`${SITE.tagline}.\n${SITE.subTagline}.`}
              baseDelay={100}
            />
            <p className="fm-caps-copy fm-hero__lead">
              NANDI SEEDS BREEDS, LAB-TESTS AND DELIVERS HIGH-GERMINATION PEARL
              MILLET AND HYBRID MAIZE SEED ACROSS INDIA — WITH BATCH REPORTS AND
              SEASON-LONG AGRONOMY SUPPORT.
            </p>
            <div className="fm-hero__cta">
              <DotButton to="/seeds" variant="white">
                EXPLORE SEEDS
              </DotButton>
              <DotButton to="/biological" variant="white">
                BIOLOGICAL RANGE
              </DotButton>
            </div>
          </div>
        </div>

        {/* Compact Monochrome Certification Bar */}
        <div className="fm-hero__strip">
          <ul className="fm-hero__marks" aria-label="Certifications">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert}>
                <BotanicalCross size={12} />
                <span>{cert.toUpperCase()}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* =====================================================
          CHAPTER 2: 50/50 FIELD FILM & PROVEN NUMBERS SPLIT
      ===================================================== */}
      <section className="fm-split-50" data-nav-theme="light">
        {/* Left 50%: Real Farmer Field Video */}
        <div className="fm-video-panel" data-nav-theme="dark">
          <video
            src="/videos/nandi-farmer-field.mp4"
            poster="/images/hero/hero-field.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
          <div className="fm-media-scrim" aria-hidden="true" />

          <div className="fm-video-panel__copy">
            <SplitWords
              as="h2"
              className="fm-h2 fm-h2--white"
              text="Quality you can measure, not just promise"
            />
            <p className="fm-caps-copy fm-caps-copy--white">
              85%+ GUARANTEED GERMINATION ON CERTIFIED LOTS, TRACEABLE BATCH
              CODES ON EVERY PACK, AND FREE FIELD ADVISORY FOR EVERY PURCHASE.
            </p>
          </div>
        </div>

        {/* Right 50%: Warm Linen (#F4EDE6) + Real Nandi Stats */}
        <div className="fm-numbers__content">
          <SplitWords
            as="h2"
            className="fm-h2 fm-h2--olive"
            text={"Three Decades in\nIndian Fields."}
          />

          <div className="fm-numbers__list">
            {STATS.map((stat) => (
              <div key={stat.label} className="fm-stat-row">
                <div className="fm-stat-row__grid">
                  <strong className="fm-stat-num">
                    {stat.value}
                    {stat.suffix}
                  </strong>
                  <span className="fm-stat-label">
                    {stat.label.toUpperCase()}
                  </span>
                </div>
                <DrawLine />
              </div>
            ))}
          </div>

          <div className="fm-numbers__foot">
            <DotButton to="/about" variant="green">
              ABOUT NANDI SEEDS
            </DotButton>
          </div>
        </div>
      </section>

      {/* =====================================================
          CHAPTER 3: SEED PORTFOLIO — 3-COLUMN SAGE BREAKOUT CARDS
      ===================================================== */}
      <section
        id="s-products"
        ref={productsRef}
        className="fm-products"
        data-nav-theme="light"
      >
        <div className="fm-products__container">
          <div className="fm-products__head">
            <div>
              <span className="fm-eyebrow-olive">OUR SEED CATALOGUE</span>
              <SplitWords
                as="h2"
                className="fm-h2 fm-h2--olive"
                text="Varieties farmers come back for."
              />
            </div>

            <div className="fm-products__controls">
              <div
                className="fm-products__tabs"
                role="tablist"
                aria-label="Seed categories"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={productTab === "seeds"}
                  className={productTab === "seeds" ? "is-active" : ""}
                  onClick={() => switchTab("seeds")}
                >
                  PEARL MILLET ({seedProducts.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={productTab === "biological"}
                  className={productTab === "biological" ? "is-active" : ""}
                  onClick={() => switchTab("biological")}
                >
                  HYBRID MAIZE · BIOLOGICAL ({biologicalProducts.length})
                </button>
              </div>

              <div className="fm-products__pager">
                <button
                  type="button"
                  onClick={() =>
                    setPageIdx((p) => (p - 1 + totalPages) % totalPages)
                  }
                  aria-label="Previous varieties"
                >
                  ←
                </button>
                <span>
                  {safePage + 1} / {totalPages}
                </span>
                <button
                  type="button"
                  onClick={() => setPageIdx((p) => (p + 1) % totalPages)}
                  aria-label="Next varieties"
                >
                  →
                </button>
              </div>
            </div>
          </div>

          <div className="fm-products__grid">
            {visibleProducts.map((product, idx) => {
              const isBio = product.category === BIOLOGICAL_LABEL;
              const detailUrl = `/${isBio ? "biological" : "seeds"}/${product.slug}`;
              const offsetPx = Math.round(idx * 16 * productStagger);
              const maturity = product.specs?.maturity || "CERTIFIED";
              const yieldVal =
                product.specs?.expectedYield ||
                product.specs?.season ||
                "LAB TESTED";
              const traitSummary =
                product.specs?.panicle ||
                product.specs?.plantType ||
                product.specs?.tolerance ||
                product.short ||
                "";

              return (
                <Link
                  key={product.slug}
                  to={detailUrl}
                  className="fm-product-card"
                  style={{ transform: `translate3d(0, ${offsetPx}px, 0)` }}
                >
                  {/* Top Packshot Showcase Zone (Zero Dead Gap) */}
                  <div className="fm-product-card__stage">
                    <div className="fm-product-card__packshot">
                      {product.image && (
                        <img
                          src={product.image}
                          alt={product.imageAlt || `${product.name} seed packshot`}
                          loading="lazy"
                        />
                      )}
                    </div>
                  </div>

                  <span className="fm-product-card__arrow" aria-hidden="true">
                    ↗
                  </span>

                  {/* Tight Structured Info Block */}
                  <div className="fm-product-card__copy">
                    <span className="fm-product-card__crop">
                      {product.crop.toUpperCase()}
                    </span>
                    <h3>{product.name}</h3>

                    <dl className="fm-product-card__metrics">
                      <div>
                        <dt>MATURITY</dt>
                        <dd>{maturity.toUpperCase()}</dd>
                      </div>
                      <div>
                        <dt>EXPECTED YIELD</dt>
                        <dd>{yieldVal.toUpperCase()}</dd>
                      </div>
                    </dl>

                    {traitSummary && (
                      <p className="fm-product-card__trait">
                        {traitSummary.toUpperCase()}
                      </p>
                    )}

                    <span className="fm-product-card__cta">
                      <span>VIEW VARIETY</span>
                      <i aria-hidden="true">→</i>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="fm-products__more">
            <DotButton
              to={productTab === "biological" ? "/biological" : "/seeds"}
              variant="green"
            >
              {productTab === "biological"
                ? "VIEW ALL BIOLOGICAL VARIETIES"
                : "VIEW ALL PEARL MILLET SEEDS"}
            </DotButton>
          </div>
        </div>
      </section>

      {/* =====================================================
          CHAPTER 4: HOW WE WORK — CONCISE FOREST OLIVE CHAPTER
      ===================================================== */}
      <section className="fm-process" data-nav-theme="dark">
        <div className="fm-process__head">
          <SplitWords
            as="h2"
            className="fm-h2 fm-h2--beige"
            text={"From breeder plot\nto your field."}
          />
          <p className="fm-caps-copy fm-caps-copy--beige fm-process__intro">
            FOUR CONTROLLED STAGES STAND BETWEEN A PROMISING PARENT LINE AND THE
            CERTIFIED PACK THAT REACHES YOUR DEALER COUNTER.
          </p>
        </div>

        <ol className="fm-process__grid">
          {PROCESS_STEPS.map((step) => (
            <li key={step.step} className="fm-pillar-card">
              <div className="fm-pillar-card__top">
                <BotanicalCross size={18} />
                <span className="fm-pillar-card__num">{step.step}</span>
              </div>
              <div className="fm-pillar-card__bottom">
                <h3>{step.title}</h3>
                <p className="fm-caps-copy">{step.text.toUpperCase()}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* =====================================================
          CHAPTER 5: AGRI SOLUTIONS SPLIT + GROWER TESTIMONIALS
      ===================================================== */}
      <section className="fm-solutions-split" data-nav-theme="light">
        {/* Left 50%: Interactive Agri Solutions Index on Warm Linen */}
        <div className="fm-solutions__left">
          <div>
            <span className="fm-eyebrow-olive">AGRI SOLUTIONS</span>
            <SplitWords
              as="h2"
              className="fm-h2 fm-h2--olive"
              text={"Services that protect\nyour investment."}
            />
          </div>

          <ul className="fm-solutions__list">
            {SERVICES.map((srv, idx) => {
              const isOpen = idx === activeService;
              return (
                <li key={srv.slug} className="fm-solution-item">
                  <button
                    type="button"
                    className={`fm-solution-trigger ${isOpen ? "is-open" : ""}`}
                    onClick={() => setActiveService(idx)}
                    onMouseEnter={() => setActiveService(idx)}
                    aria-expanded={isOpen}
                  >
                    <span className="fm-solution-num">0{idx + 1}</span>
                    <span className="fm-solution-title">{srv.title}</span>
                    <span className="fm-solution-icon" aria-hidden="true">
                      {isOpen ? "—" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="fm-caps-copy fm-solution-body">
                      {srv.text.toUpperCase()}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>

          <div>
            <DotButton to="/agri-solutions" variant="green">
              SEE ALL AGRI SOLUTIONS
            </DotButton>
          </div>
        </div>

        {/* Right 50%: Field Photo + Diagonal Corner-Kissing #F4EDE6 Cutouts */}
        <div className="fm-trials__right" data-nav-theme="dark">
          <img
            src={SERVICES[activeService]?.image || "/images/gallery/field-demo.jpg"}
            alt={SERVICES[activeService]?.title || "Nandi Seeds field trial"}
            className="fm-trials__photo"
            loading="lazy"
          />
          <div className="fm-media-scrim" aria-hidden="true" />

          <div className="fm-cutout-pair" data-nav-theme="light">
            <div className="fm-cutout-box fm-cutout-box--top">
              <span className="fm-cutout-label">Lab Reports</span>
              <p className="fm-caps-copy">
                PRINTED GERMINATION &amp; PURITY REPORT FOR EVERY RELEASED LOT.
              </p>
            </div>
            <div className="fm-cutout-box fm-cutout-box--diagonal">
              <span className="fm-cutout-label">Field Support</span>
              <p className="fm-caps-copy">
                SOWING, NUTRITION &amp; PEST ADVISORIES ON WHATSAPP AND IN-FIELD.
              </p>
            </div>
          </div>

          <div className="fm-trials__cta">
            <SplitWords
              as="h2"
              className="fm-h2 fm-h2--white"
              text="1,400+ authorised dealer counters across India."
            />
            <DotButton to="/dealers" variant="filled-white">
              FIND A DEALER
            </DotButton>
          </div>
        </div>
      </section>

      {/* Compact Grower & Dealer Voices Strip */}
      <section className="fm-voices" data-nav-theme="dark">
        <img
          src="/images/gallery/grower-meet.jpg"
          alt=""
          aria-hidden="true"
          className="fm-voices__bg"
          loading="lazy"
        />
        <div className="fm-voices__scrim" aria-hidden="true" />

        <div className="fm-voices__inner">
          <div className="fm-voices__head">
            <SplitWords
              as="h2"
              className="fm-h2 fm-h2--white"
              text="Results from the field."
            />
            <DotButton to="/gallery" variant="white">
              VIEW FIELD GALLERY
            </DotButton>
          </div>

          <ul className="fm-voices__grid">
            {TESTIMONIALS.map((item) => (
              <li key={item.name} className="fm-voice-card">
                <div className="fm-voice-card__top">
                  <BotanicalCross size={16} />
                  <span>{item.place.toUpperCase()}</span>
                </div>
                <p className="fm-caps-copy">“{item.quote.toUpperCase()}”</p>
                <div className="fm-voice-card__person">
                  <strong>{item.name}</strong>
                  <span>{item.role.toUpperCase()}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* =====================================================
          CHAPTER 6: PRE-FOOTER MOSS-OLIVE CTA + SWISS MOSAIC
      ===================================================== */}
      <section className="fm-mega-cta" data-nav-theme="dark">
        <div className="fm-mega-cta__grid">
          <div className="fm-mega-cta__text">
            <span className="fm-mega-cta__eyebrow">
              {SITE.name.toUpperCase()} · {SITE.tagline.toUpperCase()},{" "}
              {SITE.subTagline.toUpperCase()}
            </span>

            <SplitWords
              as="h2"
              className="fm-mega-cta__display"
              text="Sow With Certainty."
            />

            <p className="fm-caps-copy fm-caps-copy--beige fm-mega-cta__sub">
              NOT SURE WHICH VARIETY SUITS YOUR SOIL? SHARE YOUR DISTRICT, SOIL
              TYPE AND SOWING WINDOW WITH OUR AGRONOMY TEAM — OR APPLY TO JOIN
              OUR AUTHORISED DEALER NETWORK.
            </p>

            <div className="fm-mega-cta__actions">
              <DotButton to="/contact" variant="filled-white">
                GET A RECOMMENDATION
              </DotButton>
              <DotButton to="/dealers" variant="white">
                BECOME A DEALER
              </DotButton>
            </div>
          </div>

          {/* 6-Tile Diagonal Swiss Checkerboard Crop Mosaic */}
          <div className="fm-mosaic" aria-hidden="true">
            <div className="fm-mosaic__tile fm-mosaic__t1">
              <img
                src="/images/products/maize-hybrid-nandi-555.jpg"
                alt=""
                loading="lazy"
              />
            </div>
            <div className="fm-mosaic__tile fm-mosaic__t2" />
            <div className="fm-mosaic__tile fm-mosaic__t3">
              <img
                src="/images/gallery/harvest-visit.jpg"
                alt=""
                loading="lazy"
              />
            </div>
            <div className="fm-mosaic__tile fm-mosaic__t4" />
            <div className="fm-mosaic__tile fm-mosaic__t5">
              <img
                src="/images/gallery/processing-unit.jpg"
                alt=""
                loading="lazy"
              />
            </div>
            <div className="fm-mosaic__tile fm-mosaic__t6" />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
