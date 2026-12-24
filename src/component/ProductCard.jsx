import { Link } from "react-router-dom";

import { BIOLOGICAL_LABEL } from "../data/siteData";

import "./ProductCard.css";

/* Sage product card: packshot breaks out above the card. */

function ProductCard({ product, style }) {
  const isBio = product.category === BIOLOGICAL_LABEL;
  const detailUrl = `/${isBio ? "biological" : "seeds"}/${product.slug}`;
  const maturity = product.specs?.maturity || "CERTIFIED";
  const yieldVal =
    product.specs?.expectedYield || product.specs?.season || "LAB TESTED";
  const trait =
    product.specs?.panicle ||
    product.specs?.plantType ||
    product.specs?.tolerance ||
    product.short ||
    "";

  return (
    <Link to={detailUrl} className="fm-product-card" style={style}>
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

        {trait && (
          <p className="fm-product-card__trait">{trait.toUpperCase()}</p>
        )}

        <span className="fm-product-card__cta">
          <span>VIEW VARIETY</span>
          <i aria-hidden="true">→</i>
        </span>
      </div>
    </Link>
  );
}

export default ProductCard;
