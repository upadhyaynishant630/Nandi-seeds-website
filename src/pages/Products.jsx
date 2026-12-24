import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import PageHero from "../component/PageHero";
import PageCta from "../component/PageCta";
import ProductCard from "../component/ProductCard";
import { DotButton } from "../component/ui/InteractivePrimitives";
import { PRODUCTS } from "../data/products";
import { BIOLOGICAL_LABEL } from "../data/siteData";

function Products({ isBiological = false }) {
  const [query, setQuery] = useState("");
  const activeHeading = isBiological ? BIOLOGICAL_LABEL : "Seeds";

  const catalogue = useMemo(
    () =>
      PRODUCTS.filter((p) =>
        isBiological
          ? p.category === BIOLOGICAL_LABEL
          : p.category !== BIOLOGICAL_LABEL,
      ),
    [isBiological],
  );

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return catalogue;

    return catalogue.filter((p) =>
      [
        p.name,
        p.crop,
        p.category,
        p.short,
        p.description,
        Object.values(p.specs ?? {}).join(" "),
        Array.isArray(p.highlights) ? p.highlights.join(" ") : "",
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [catalogue, query]);

  return (
    <div className="ed-page" key={isBiological ? "bio" : "seeds"}>
      <PageHero
        title={isBiological ? "Biological hybrid maize" : "Pearl millet seeds"}
        subtitle={
          isBiological
            ? "Browse the Nandi Seeds Biological catalogue and compare variety-wise characteristics."
            : "Browse the Nandi Seeds catalogue and compare variety-wise characteristics."
        }
        breadcrumb={activeHeading}
      />

      <section className="ed-filter" data-nav-theme="light">
        <div className="ed-filter__inner">
          <label className="ed-search">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search varieties or characteristics"
              aria-label="Search varieties or characteristics"
            />
          </label>

          <div className="ed-tabs" aria-label="Catalogue">
            <Link to="/seeds" className={!isBiological ? "is-active" : ""}>
              Pearl Millet
            </Link>
            <Link to="/biological" className={isBiological ? "is-active" : ""}>
              Biological
            </Link>
          </div>

          <span className="ed-count" aria-live="polite">
            {filtered.length} of {catalogue.length} varieties
          </span>
        </div>
      </section>

      <section className="ed-section" data-nav-theme="light">
        <div className="ed-container">
          {filtered.length === 0 ? (
            <div className="ed-empty">
              <h3>No varieties found</h3>
              <p className="ed-caps">
                {catalogue.length === 0
                  ? "Products for this range will be added soon."
                  : "Try a different name or characteristic."}
              </p>
              {catalogue.length === 0 ? (
                <DotButton to="/contact" variant="green">
                  CONTACT OUR TEAM
                </DotButton>
              ) : (
                <DotButton onClick={() => setQuery("")} variant="green">
                  CLEAR SEARCH
                </DotButton>
              )}
            </div>
          ) : (
            <div className="ed-card-grid">
              {filtered.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      <PageCta
        title="Need help choosing a variety?"
        text="Share your district, soil and sowing window. Our agronomists will recommend the right hybrid."
        primary={{ to: "/contact", label: "GET A RECOMMENDATION" }}
        secondary={{ to: "/agri-solutions", label: "AGRI SOLUTIONS" }}
      />
    </div>
  );
}

export default Products;
