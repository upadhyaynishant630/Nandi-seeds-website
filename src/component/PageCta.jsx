import { DotButton, SplitWords } from "./ui/InteractivePrimitives";

/* Moss-olive closing CTA band shared by every inner page. */

function PageCta({ title, text, primary, secondary }) {
  return (
    <section className="ed-cta" data-nav-theme="dark">
      <div className="ed-cta__inner">
        <div>
          <SplitWords as="h2" className="ed-cta__title" text={title} />
          {text ? <p className="ed-caps ed-caps--beige ed-cta__text">{text}</p> : null}
        </div>

        <div className="ed-cta__actions">
          {primary ? (
            <DotButton
              to={primary.to}
              href={primary.href}
              variant="filled-white"
            >
              {primary.label}
            </DotButton>
          ) : null}
          {secondary ? (
            <DotButton to={secondary.to} href={secondary.href} variant="white">
              {secondary.label}
            </DotButton>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export default PageCta;
