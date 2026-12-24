import { useMemo, useState } from "react";

import PageHero from "../component/PageHero";
import PageCta from "../component/PageCta";
import { GALLERY_ITEMS, GALLERY_CATEGORIES } from "../data/siteData";

function Gallery() {
  const [category, setCategory] = useState("All");

  const items = useMemo(
    () =>
      category === "All"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((i) => i.category === category),
    [category],
  );

  return (
    <div className="ed-page">
      <PageHero
        title={"Our fields, labs\nand grower meets."}
        subtitle="A look at the demo plots, processing lines and farmer events that make up a Nandi Seeds season."
        breadcrumb="Gallery"
      />

      <section className="ed-filter" data-nav-theme="light">
        <div className="ed-filter__inner">
          <div className="ed-tabs" role="tablist" aria-label="Gallery categories">
            {GALLERY_CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={c === category}
                className={c === category ? "is-active" : ""}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <span className="ed-count">{items.length} photos</span>
        </div>
      </section>

      <section className="ed-section" data-nav-theme="light">
        <div className="ed-container">
          <ul className="ed-gallery">
            {items.map((item) => (
              <li key={item.src} className="ed-gallery__item">
                <figure>
                  <div className="ed-gallery__media">
                    <img src={item.src} alt={item.title} loading="lazy" />
                  </div>
                  <figcaption className="ed-gallery__cap">
                    <strong>{item.title}</strong>
                    <span>{item.category}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          {items.length === 0 && (
            <p className="ed-caps">No photos in this category yet.</p>
          )}
        </div>
      </section>

      <PageCta
        title="Want to see our trials in person?"
        text="We host demo plots and grower meets across the season. Share your district and we will invite you."
        primary={{ to: "/contact", label: "ASK ABOUT DEMO PLOTS" }}
        secondary={{ to: "/seeds", label: "VIEW SEED RANGE" }}
      />
    </div>
  );
}

export default Gallery;
