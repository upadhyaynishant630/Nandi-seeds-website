import { Link } from "react-router-dom";

import { BotanicalCross, SplitWords } from "./ui/InteractivePrimitives";

/* =========================================================
   PageHero — Farm Minerals style inner-page banner
   Forest olive block, huge light-weight title, caps subtitle.
========================================================= */

function PageHero({ eyebrow, title, subtitle, breadcrumb }) {
  const crumbs = Array.isArray(breadcrumb)
    ? breadcrumb
    : breadcrumb
      ? [breadcrumb]
      : [];

  return (
    <section className="ed-hero" data-nav-theme="dark">
      <BotanicalCross className="ed-hero__mark" size={520} />

      <div className="ed-hero__inner">
        <nav className="ed-crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map((crumb) => (
            <span key={crumb}>/ {crumb}</span>
          ))}
          {eyebrow ? <span>· {eyebrow}</span> : null}
        </nav>

        <div className="ed-hero__grid">
          <SplitWords as="h1" className="ed-hero__title" text={title} />
          {subtitle ? <p className="ed-hero__sub">{subtitle}</p> : null}
        </div>
      </div>
    </section>
  );
}

export default PageHero;
