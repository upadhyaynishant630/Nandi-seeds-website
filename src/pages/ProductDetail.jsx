import { useState } from "react";
import { Link, useParams } from "react-router-dom";

import PageHero from "../component/PageHero";
import PageCta from "../component/PageCta";
import ProductCard from "../component/ProductCard";
import {
  BotanicalCross,
  DotButton,
  SplitWords,
} from "../component/ui/InteractivePrimitives";
import { getProductBySlug, PRODUCTS } from "../data/products";
import { BIOLOGICAL_LABEL, SITE } from "../data/siteData";

const SPEC_LABELS = {
  maturity: "Maturity",
  maturityNote: "Maturity class",
  expectedYield: "Expected yield",
  plantHeight: "Plant height",
  plantType: "Plant characteristics",
  panicle: "Panicle",
  panicleLength: "Panicle length",
  growthHabit: "Growth habit",
  tolerance: "Tolerance",
  season: "Season",
  grainType: "Grain type",
  grainColor: "Grain colour",
};

function formatLabel(key) {
  return (
    SPEC_LABELS[key] ||
    key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase())
  );
}

function ProductView({ product }) {
  const [active, setActive] = useState(0);

  const images = [
    ...(product.image ? [product.image] : []),
    ...(Array.isArray(product.carouselImages) ? product.carouselImages : []),
  ].filter((src, i, arr) => arr.indexOf(src) === i);

  const isBio = product.category === BIOLOGICAL_LABEL;
  const basePath = isBio ? "/biological" : "/seeds";
  const specs = Object.entries(product.specs ?? {}).filter(
    ([, v]) => v !== undefined && v !== null && v !== "",
  );
  // Only show highlights that add something the specs table doesn't already say.
  const specValues = specs.map(([, v]) => String(v).toLowerCase());
  const highlights = (Array.isArray(product.highlights) ? product.highlights : [])
    .filter((h) => {
      const text = h.toLowerCase();
      if (text.includes("packshot")) return false;
      return !specValues.some((v) => text.includes(v) || v.includes(text));
    });
  const showDescription = specs.length === 0 && Boolean(product.description);
  const phoneHref = SITE?.phone
    ? `tel:${String(SITE.phone).replace(/[^\d+]/g, "")}`
    : null;

  const others = [
    ...PRODUCTS.filter(
      (p) => p.slug !== product.slug && p.category === product.category,
    ),
    ...PRODUCTS.filter(
      (p) => p.slug !== product.slug && p.category !== product.category,
    ),
  ].slice(0, 4);

  const go = (index) => setActive((index + images.length) % images.length);

  return (
    <div className="ed-page">
      <section className="ed-pd" data-nav-theme="light">
        {/* Sage showcase stage */}
        <div className="ed-pd__stage">
          <span className="ed-pd__tag">
            {product.crop} · {product.category}
          </span>

          <div className="ed-pd__visual">
            {images[active] ? (
              <img
                key={images[active]}
                src={images[active]}
                alt={
                  active === 0
                    ? product.imageAlt || `${product.name} seed packshot`
                    : `${product.name} showcase ${active + 1}`
                }
              />
            ) : (
              <span className="ed-caps ed-caps--beige">Packshot unavailable</span>
            )}
          </div>

          {images.length > 1 && (
            <div className="ed-pd__thumbs">
              <button
                type="button"
                className="ed-pd__arrow"
                onClick={() => go(active - 1)}
                aria-label="Previous image"
              >
                ←
              </button>
              {images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className={i === active ? "is-active" : ""}
                  onClick={() => setActive(i)}
                  aria-label={`Show image ${i + 1}`}
                >
                  <img src={src} alt="" loading="lazy" />
                </button>
              ))}
              <button
                type="button"
                className="ed-pd__arrow"
                onClick={() => go(active + 1)}
                aria-label="Next image"
              >
                →
              </button>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="ed-pd__info">
          <div className="ed-crumbs" style={{ color: "rgba(64,79,29,.65)" }}>
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to={basePath}>{isBio ? "Biological" : "Seeds"}</Link>
            <span>/ {product.name}</span>
          </div>

          <span className="ed-pd__crop">{product.crop}</span>
          <SplitWords as="h1" className="ed-pd__name" text={product.name} />

          {showDescription && (
            <p className="ed-caps ed-pd__desc">{product.description}</p>
          )}

          {specs.length > 0 && (
            <dl className="ed-specs">
              {specs.map(([key, value]) => (
                <div key={key}>
                  <dt>{formatLabel(key)}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}

          {highlights.length > 0 && (
            <ul className="ed-points">
              {highlights.slice(0, 5).map((point) => (
                <li key={point} className="ed-caps">
                  <BotanicalCross size={13} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="ed-actions">
            <DotButton
              to={`/contact?product=${encodeURIComponent(product.name)}`}
              variant="green"
            >
              ENQUIRE ABOUT THIS VARIETY
            </DotButton>
            {phoneHref && (
              <DotButton href={phoneHref} variant="green">
                CALL SALES
              </DotButton>
            )}
          </div>
        </div>
      </section>

      <section className="ed-section ed-section--rule" data-nav-theme="light">
        <div className="ed-container">
          <div className="ed-head">
            <div>
              <span className="ed-eyebrow">More from Nandi Seeds</span>
              <SplitWords
                as="h2"
                className="ed-h2"
                text="Explore other varieties."
              />
            </div>
            <DotButton to={basePath} variant="green">
              VIEW FULL CATALOGUE
            </DotButton>
          </div>

          <div className="ed-card-grid">
            {others.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <PageCta
        title={`Interested in ${product.name}?`}
        text={`Talk to the Nandi Seeds team about this ${product.crop} variety or find your nearest dealer.`}
        primary={{ to: "/contact", label: "ENQUIRE NOW" }}
        secondary={{ to: "/dealers", label: "FIND A DEALER" }}
      />
    </div>
  );
}

function ProductDetail() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <div className="ed-page">
        <PageHero
          title="This variety is not in our catalogue"
          subtitle="The link may be outdated or the variety may no longer be listed."
          breadcrumb="Seeds"
        />
        <section className="ed-section" data-nav-theme="light">
          <DotButton to="/seeds" variant="green">
            BACK TO CATALOGUE
          </DotButton>
        </section>
      </div>
    );
  }

  return <ProductView key={product.slug} product={product} />;
}

export default ProductDetail;
