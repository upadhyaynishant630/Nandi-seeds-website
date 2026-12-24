import { useState } from "react";

import PageHero from "../component/PageHero";
import PageCta from "../component/PageCta";
import {
  BotanicalCross,
  DotButton,
  SplitWords,
} from "../component/ui/InteractivePrimitives";
import { CERTIFICATIONS, SITE, STATS } from "../data/siteData";

const ABOUT_SECTIONS = [
  {
    id: "research",
    label: "R&D",
    title: "Growing a healthier tomorrow",
    text: "Nandi Seeds is committed to developing high-quality, high-yielding seeds that empower farmers and contribute to a more food-secure future. Through continuous research, advanced production practices and a passion for agriculture, we deliver innovative seed solutions.",
    image: "/images/hero/hero-field.jpg",
    alt: "Healthy green agricultural crop field",
    points: [
      "Multi-location trials for reliable field performance",
      "Breeding focused on Indian growing conditions",
      "Research focused on yield potential and crop suitability",
    ],
    detailTitle: "Research that starts in the field",
    detailText:
      "We focus on understanding crop requirements, local growing conditions and farmer needs to guide the development of dependable seed varieties.",
  },
  {
    id: "quality",
    label: "Quality",
    title: "Quality you can trust",
    text: "Every Nandi Seeds lot is handled with care and tested before it reaches a farmer. From genetic purity and germination to moisture and physical purity, our quality team checks the details that protect your crop investment.",
    image: "/images/gallery/seed-lab.jpg",
    alt: "Seed quality testing laboratory",
    points: [
      "Lot-wise germination and purity testing",
      "Careful moisture and physical quality checks",
      "Batch identification and quality-focused packaging",
    ],
    detailTitle: "Quality at every stage",
    detailText:
      "From seed selection and processing to final packaging, our approach maintains consistency, seed integrity and confidence at every stage.",
  },
  {
    id: "factory",
    label: "Factory",
    title: "Modern processing, honest results",
    text: "Our processing facility combines calibrated cleaning, grading, treatment and packing lines with experienced people. This careful process protects seed vigour, removes unwanted material and ensures every pack is ready for the field.",
    image: "/images/gallery/processing-unit.jpg",
    alt: "Modern seed processing and grading unit",
    points: [
      "Calibrated cleaning, grading and treatment",
      "Careful processing to help protect seed vigour",
      "Moisture-conscious packing and batch identification",
    ],
    detailTitle: "Precision in every process",
    detailText:
      "Cleaning, grading, treatment and packaging are important steps in preparing seeds for farmers, and each is managed with care.",
  },
  {
    id: "products",
    label: "Products",
    title: "Seeds for every growing season",
    text: "Our portfolio brings together dependable pearl millet and hybrid maize varieties. Each product is selected for useful agronomic traits, consistent performance and the practical needs of Indian farmers.",
    image: "/images/products/maize-hybrid-nandi-555.jpg",
    alt: "Healthy maize crop in an agricultural field",
    points: [
      "Pearl millet and biological hybrid maize ranges",
      "Products selected for practical cultivation needs",
      "Varieties supported by relevant agronomy information",
    ],
    detailTitle: "The right seed for every season",
    detailText:
      "Explore our portfolio and discover varieties suited to different crops, growing seasons and farming requirements.",
  },
];

function About() {
  const [activeId, setActiveId] = useState("research");
  const active = ABOUT_SECTIONS.find((s) => s.id === activeId) || ABOUT_SECTIONS[0];

  return (
    <div className="ed-page">
      <PageHero
        title={"Rooted in trust.\nGrown for tomorrow."}
        subtitle="Reliable seed solutions, from our research fields to your harvest."
        breadcrumb="About"
      />

      <section className="ed-split" data-nav-theme="light">
        <div className="ed-split__text" key={`t-${active.id}`}>
          <div>
            <div className="ed-tabs" role="tablist" aria-label="About sections">
              {ABOUT_SECTIONS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={s.id === activeId}
                  className={s.id === activeId ? "is-active" : ""}
                  onClick={() => setActiveId(s.id)}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <h2 className="ed-h2" style={{ marginTop: 36 }}>
              {active.title}
            </h2>
            <p className="ed-caps" style={{ marginTop: 20, maxWidth: 560 }}>
              {active.text}
            </p>
          </div>

          <div>
            <ul className="ed-rows">
              {active.points.map((p) => (
                <li key={p} className="ed-caps">
                  <BotanicalCross size={13} />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: 26 }}>
              <DotButton
                to={active.id === "products" ? "/seeds" : "/contact"}
                variant="green"
              >
                {active.id === "products" ? "EXPLORE OUR SEEDS" : "TALK TO OUR TEAM"}
              </DotButton>
            </div>
          </div>
        </div>

        <div className="ed-split__media" data-nav-theme="dark">
          <img key={active.id} src={active.image} alt={active.alt} />
          <div className="ed-media-scrim" aria-hidden="true" />
          <div className="ed-cutout" data-nav-theme="light">
            <h3>{active.detailTitle}</h3>
            <p className="ed-caps">{active.detailText}</p>
          </div>
        </div>
      </section>

      <section className="ed-section ed-section--moss" data-nav-theme="dark">
        <div className="ed-container">
          <div className="ed-stats">
            {STATS.map((s) => (
              <div key={s.label} className="ed-stat">
                <strong>
                  {s.value}
                  {s.suffix}
                </strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ed-section" data-nav-theme="light">
        <div className="ed-container ed-two-col">
          <div>
            <span className="ed-eyebrow">Since {SITE.established}</span>
            <SplitWords
              as="h2"
              className="ed-h2"
              text={"Certified, compliant,\naccountable."}
            />
          </div>
          <ul className="ed-rows">
            {CERTIFICATIONS.map((c) => (
              <li key={c} className="ed-caps">
                <BotanicalCross size={13} />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PageCta
        title="Grow with Nandi Seeds."
        text="Explore the catalogue or talk to our agronomy team about your next season."
        primary={{ to: "/seeds", label: "EXPLORE SEEDS" }}
        secondary={{ to: "/contact", label: "CONTACT US" }}
      />
    </div>
  );
}

export default About;
