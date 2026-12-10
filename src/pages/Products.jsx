import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FiArrowRight, FiChevronDown, FiSearch, FiSliders } from "react-icons/fi";

import PageHero from "../component/PageHero";
import { PRODUCTS, SEED_CATEGORIES } from "../data/products";
import { getProductCardSpecs } from "../utils/productCardSpecs";

import "./Products.css";

const BIOLOGY_CATEGORY = "Biology Seeds";
const SEEDS_GROUP = "Seeds";
const PRODUCT_FILTERS = [
  "All",
  SEEDS_GROUP,
  ...SEED_CATEGORIES.filter((category) => category !== "All"),
];

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const categorySelectRef = useRef(null);

  const requestedCategory = searchParams.get("category");
  const activeCategory = PRODUCT_FILTERS.includes(requestedCategory)
    ? requestedCategory
    : "All";
  const activeHeading =
    activeCategory === "All" || activeCategory === SEEDS_GROUP
      ? "Seeds"
      : activeCategory === BIOLOGY_CATEGORY
        ? BIOLOGY_CATEGORY
        : `${activeCategory} varieties`;

  const setCategory = (category) => {
    if (category === "All") {
      setSearchParams({});
      return;
    }

    setSearchParams({ category });
  };

  useEffect(() => {
    const closeCategoryMenu = (event) => {
      const menu = categorySelectRef.current;
      if (menu?.open && !menu.contains(event.target)) {
        menu.open = false;
      }
    };

    document.addEventListener("pointerdown", closeCategoryMenu);
    return () => document.removeEventListener("pointerdown", closeCategoryMenu);
  }, []);

  const filteredProducts = useMemo(() => {
    const term = query.trim().toLowerCase();

    return PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === "All" ||
        (activeCategory === SEEDS_GROUP
          ? product.category !== BIOLOGY_CATEGORY
          : product.category === activeCategory);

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

      return matchesCategory && (!term || searchableText.includes(term));
    });
  }, [activeCategory, query]);

  const clearFilters = () => {
    setQuery("");
    setCategory("All");
  };

  return (
    <div className="products-page">
      <PageHero
        title="Explore our seed varieties"
        subtitle="Browse the Nandi Seeds catalogue and compare the variety-wise characteristics supplied for each product."
        breadcrumb="Products"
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

            <div className="products-category-filter">
              <span>Category</span>
              <details
                ref={categorySelectRef}
                className="products-category-select"
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    event.currentTarget.open = false;
                    event.currentTarget.querySelector("summary").focus();
                  }
                }}
              >
                <summary
                  aria-label={`Category: ${
                    activeCategory === "All" ? "All products" : activeCategory
                  }`}
                >
                  {activeCategory === "All" ? "All products" : activeCategory}
                  <FiChevronDown aria-hidden="true" />
                </summary>
                <div
                  className="products-category-options"
                  role="group"
                  aria-label="Product categories"
                >
                  {PRODUCT_FILTERS.map((category) => (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={activeCategory === category}
                      onClick={() => {
                        const menu = categorySelectRef.current;
                        menu.open = false;
                        menu.querySelector("summary").focus();
                        setCategory(category);
                      }}
                    >
                      {category === "All" ? "All products" : category}
                    </button>
                  ))}
                </div>
              </details>
            </div>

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
            <p>Showing {filteredProducts.length} of {PRODUCTS.length} products</p>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="products-empty">
              <h3>
                {query.trim()
                  ? "No products matched your search"
                  : `No products listed in ${activeCategory} yet`}
              </h3>
              <p>
                {query.trim()
                  ? "Try a different product name or characteristic, or clear the filters to view the complete available catalogue."
                  : "Products for this category will be added soon. View the complete available catalogue or contact our team for details."}
              </p>
              <button type="button" className="btn btn-outline" onClick={clearFilters}>
                {query.trim() ? "Clear Filters" : "View All Products"}
              </button>
            </div>
          ) : (
            <ul className="grid grid-3 products-grid">
              {filteredProducts.map((product) => {
                const cardSpecs = getProductCardSpecs(product);

                return (
                  <li key={product.slug} className="card card-hover products-card">
                    <Link to={`/products/${product.slug}`}>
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
            <Link className="btn btn-ghost-light" to="/services">
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Products;
