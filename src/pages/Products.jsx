import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiSearch, FiSliders } from "react-icons/fi";

import PageHero from "../component/PageHero";
import { PRODUCTS } from "../data/products";
import { BIOLOGICAL_LABEL } from "../data/siteData";
import { getProductCardSpecs } from "../utils/productCardSpecs";

import "./Products.css";

const BIOLOGY_CATEGORY = BIOLOGICAL_LABEL;

function Products({ isBiological = false }) {
  const [query, setQuery] = useState("");
  const activeHeading = isBiological ? BIOLOGICAL_LABEL : "Seeds";
  const catalogueProducts = useMemo(
    () =>
      isBiological
        ? PRODUCTS.filter((product) => product.category === BIOLOGY_CATEGORY)
        : PRODUCTS.filter((product) => product.category !== BIOLOGY_CATEGORY),
    [isBiological],
  );

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${activeHeading} | Nandi Seeds`;
    return () => {
      document.title = previousTitle;
    };
  }, [activeHeading]);

  const filteredProducts = useMemo(() => {
    const term = query.trim().toLowerCase();

    return catalogueProducts.filter((product) => {
      const searchableSpecs = Object.values(product.specs ?? {}).join(" ");
      const searchableHighlights = Array.isArray(product.highlights)
        ? product.highlights.join(" ")
        : "";

      const searchableText = [
        product.name,
        product.crop,
        product.category,
        product.short,
        product.description,
        searchableSpecs,
        searchableHighlights,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return !term || searchableText.includes(term);
    });
  }, [catalogueProducts, query]);

  const clearFilters = () => {
    setQuery("");
  };

  return (
    <div className="products-page">
      <PageHero
        title={isBiological ? BIOLOGICAL_LABEL : "Explore our seed varieties"}
        subtitle={
          isBiological
            ? `Browse the Nandi Seeds ${BIOLOGICAL_LABEL} catalogue and compare the variety-wise characteristics supplied for each product.`
            : "Browse the Nandi Seeds catalogue and compare the variety-wise characteristics supplied for each product."
        }
        breadcrumb={activeHeading}
      />

      {/* SEARCH + CATEGORY FILTER */}
      <section className="products-filter" aria-label="Product filters">
        <div className="container">
          <div className="products-filter-inner">
            <label className="products-search">
              <FiSearch aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products or characteristics..."
                aria-label="Search products or characteristics"
              />
            </label>

            <span className="products-count" aria-live="polite">
              <FiSliders aria-hidden="true" />
              {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
            </span>
          </div>
        </div>
      </section>

      {/* COMPLETE PRODUCT CATALOGUE */}
      <section className="section-tight products-list">
        <div className="container">
          <div className="products-results-heading">
            <div>
              <span className="products-eyebrow">NANDI SEEDS CATALOGUE</span>
              <h2>{activeHeading}</h2>
            </div>
            <p>Showing {filteredProducts.length} of {catalogueProducts.length} products</p>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="products-empty">
              <h3>
                {query.trim()
                  ? isBiological
                    ? `No ${BIOLOGICAL_LABEL} products match your search`
                    : "No products matched your search"
                  : `No products listed in ${activeHeading} yet`}
              </h3>
              <p>
                {query.trim()
                  ? isBiological
                    ? `Product details will be added when the ${BIOLOGICAL_LABEL} range is ready.`
                    : "Try a different product name or characteristic, or clear the filters to view the complete available catalogue."
                  : isBiological
                    ? `Product details will be added when the ${BIOLOGICAL_LABEL} range is ready.`
                    : "Products for this category will be added soon. View the complete available catalogue or contact our team for details."}
              </p>
              {isBiological && !query.trim() ? (
                <Link className="btn btn-outline" to="/contact">
                  Contact Our Team
                </Link>
              ) : (
                <button type="button" className="btn btn-outline" onClick={clearFilters}>
                  {query.trim() ? "Clear Filters" : "View All Products"}
                </button>
              )}
            </div>
          ) : (
            <ul className="grid grid-3 products-grid">
              {filteredProducts.map((product) => {
                const cardSpecs = getProductCardSpecs(product);

                return (
                  <li key={product.slug} className="card card-hover products-card">
                    <Link to={`/${isBiological ? "biological" : "seeds"}/${product.slug}`}>
                      <div className="products-card-media">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.imageAlt || `${product.name} ${product.crop} seed packshot`}
                            loading="lazy"
                            decoding="async"
                            onError={(event) => {
                              event.currentTarget.style.display = "none";
                              const fallback = event.currentTarget.nextElementSibling;
                              if (fallback) fallback.style.display = "flex";
                            }}
                          />
                        ) : null}
                        <span
                          className="products-card-fallback"
                          style={{ display: product.image ? "none" : "flex" }}
                        >
                          {product.name}
                          <small>Packshot unavailable</small>
                        </span>

                        {product.badge ? (
                          <span className="badge badge-gold products-card-badge">
                            {product.badge}
                          </span>
                        ) : null}
                      </div>

                      <div className="products-card-body">
                        <span className="products-card-category">
                          {product.category} · {product.crop}
                        </span>
                        <h3>{product.name}</h3>
                        {cardSpecs.length > 0 ? (
                          <ul className="products-card-specs">
                            {cardSpecs.map((spec) => (
                              <li key={spec.label}>
                                <span>{spec.label}</span>
                                <strong>{spec.value}</strong>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                        <span className="products-card-link">
                          View product details
                          <FiArrowRight aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="cta-band">
        <div className="container cta-band-inner">
          <div>
            <h2>Need help choosing a variety?</h2>
            <p>
              Contact the Nandi Seeds team for more information about the
              varieties in the current catalogue.
            </p>
          </div>
          <div className="cta-band-actions">
            <Link className="btn btn-gold" to="/contact">
              Contact Our Team
              <FiArrowRight aria-hidden="true" />
            </Link>
            <Link className="btn btn-ghost-light" to="/agri-solutions">
              Explore Agri Solutions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Products;
