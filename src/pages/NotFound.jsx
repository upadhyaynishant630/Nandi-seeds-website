import { DotButton } from "../component/ui/InteractivePrimitives";

function NotFound() {
  return (
    <div className="ed-page">
      <section className="ed-404" data-nav-theme="dark">
        <span className="ed-404__num" aria-hidden="true">
          404
        </span>
        <h1>This page has not sprouted.</h1>
        <p className="ed-caps ed-caps--beige">
          The link you followed does not exist, or the page has moved. Head
          back home or jump into the seed catalogue.
        </p>
        <div className="ed-actions">
          <DotButton to="/" variant="filled-white">
            BACK TO HOME
          </DotButton>
          <DotButton to="/seeds" variant="white">
            BROWSE SEEDS
          </DotButton>
        </div>
      </section>
    </div>
  );
}

export default NotFound;
