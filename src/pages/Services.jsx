import { useState } from "react";
import { Link } from "react-router-dom";

import PageHero from "../component/PageHero";
import PageCta from "../component/PageCta";
import {
  BotanicalCross,
  SplitWords,
} from "../component/ui/InteractivePrimitives";
import { SERVICES, PROCESS_STEPS, FAQS, SITE } from "../data/siteData";

function Services() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="ed-page">
      <PageHero
        title="Agri Solutions"
        subtitle="Seed quality is where we start. Trials, lab testing, treatment and agronomy advisory keep the crop on track after sowing."
        breadcrumb="Agri Solutions"
      />

      <section className="ed-section" data-nav-theme="light">
        <div className="ed-container">
          <div className="ed-head">
            <div>
              <span className="ed-eyebrow">Six services</span>
              <SplitWords
                as="h2"
                className="ed-h2"
                text={"Built for\nIndian farms."}
              />
            </div>
            <p className="ed-caps" style={{ maxWidth: 420 }}>
              Each service can be used on its own or bundled with a seed order,
              and every one is delivered by our own team.
            </p>
          </div>

          <div className="ed-services">
            {SERVICES.map((s, i) => (
              <article key={s.slug} className="ed-service">
                <div className="ed-service__img">
                  <img src={s.image} alt="" loading="lazy" />
                </div>
                <div className="ed-service__body">
                  <span className="ed-service__num">0{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p className="ed-caps">{s.text}</p>
                  <Link className="ed-service__link" to="/contact">
                    ENQUIRE NOW →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ed-section ed-section--olive" data-nav-theme="dark">
        <div className="ed-container">
          <div className="ed-head">
            <SplitWords
              as="h2"
              className="ed-h2 ed-h2--beige"
              text={"From enquiry to\nharvest support."}
            />
          </div>
          <ol className="ed-pillars">
            {PROCESS_STEPS.map((step) => (
              <li key={step.step} className="ed-pillar">
                <div className="ed-pillar__top">
                  <BotanicalCross size={18} />
                  <span>{step.step}</span>
                </div>
                <div>
                  <h3>{step.title}</h3>
                  <p className="ed-caps">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ed-section" data-nav-theme="light">
        <div className="ed-container ed-two-col">
          <div>
            <span className="ed-eyebrow">FAQ</span>
            <SplitWords
              as="h2"
              className="ed-h2"
              text={"Answers before\nyou enquire."}
            />
          </div>

          <div className="ed-faq">
            {FAQS.map((item, i) => {
              const open = i === openFaq;
              return (
                <div key={item.q} className="ed-faq__item">
                  <button
                    type="button"
                    className="ed-faq__q"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? -1 : i)}
                  >
                    <span>{item.q}</span>
                    <span aria-hidden="true">{open ? "—" : "+"}</span>
                  </button>
                  {open && <p className="ed-caps ed-faq__a">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <PageCta
        title="Need a service tailored to your season?"
        text="Tell us your crop, acreage and sowing window. We will map the right varieties, testing and advisory."
        primary={{ to: "/contact", label: "START AN ENQUIRY" }}
        secondary={{ href: `tel:${SITE.phone}`, label: `CALL ${SITE.phone}` }}
      />
    </div>
  );
}

export default Services;
