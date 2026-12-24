import { useState } from "react";
import { FiAlertCircle, FiCheckCircle } from "react-icons/fi";

import PageHero from "../component/PageHero";
import PageCta from "../component/PageCta";
import {
  BotanicalCross,
  SplitWords,
} from "../component/ui/InteractivePrimitives";
import { STATS, SITE } from "../data/siteData";
import { submitEnquiry, validateEnquiry } from "../utils/submitEnquiry";

const INITIAL_FORM = {
  formType: "dealer",
  fullName: "",
  email: "",
  phone: "",
  businessName: "",
  district: "",
  state: "",
  monthlyVolume: "Under 500 kg",
  message: "",
};

const VOLUME_OPTIONS = [
  "Under 500 kg",
  "500 kg - 2 tonnes",
  "2 - 10 tonnes",
  "Above 10 tonnes",
];

const BENEFITS = [
  {
    title: "Protected territory",
    text: "Defined district or taluka rights so your investment in the brand is not undercut.",
  },
  {
    title: "Healthy margins",
    text: "Uniform slab-based pricing across the network, with volume incentives settled each season.",
  },
  {
    title: "Reliable supply",
    text: "Season-wise stock planning and dispatch, with priority allocation for registered dealers.",
  },
  {
    title: "Marketing & training",
    text: "Branding kits, demo plot support, farmer meets and product training for your staff.",
  },
];

const LOOK_FOR = [
  "An existing fertiliser, pesticide or farm-input counter with a farmer customer base",
  "Valid GST registration and a bank account in the business name",
  "Storage space that keeps seed dry, ventilated and off the floor",
  "Willingness to run demo plots and farmer meets each season",
];

const REQUIRED = ["fullName", "phone", "email", "businessName"];

function Field({ label, error, children }) {
  return (
    <label className="form-field">
      <span>
        {label} <em>*</em>
      </span>
      {children}
      {error ? <small className="form-error">{error}</small> : null}
    </label>
  );
}

function Dealers() {
  const [values, setValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  const update = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = validateEnquiry(values);

    REQUIRED.forEach((f) => {
      if (!values[f] || values[f].trim().length < 2) {
        found[f] = "This field is required.";
      }
    });
    if (!values.district || values.district.trim().length < 2) {
      found.district = "Please enter your district.";
    }
    if (!values.state || values.state.trim().length < 2) {
      found.state = "Please enter your state.";
    }

    if (Object.keys(found).length > 0) {
      setErrors(found);
      setStatus("error");
      setFeedback("Please complete the highlighted fields and try again.");
      return;
    }

    setStatus("loading");
    setFeedback("");
    try {
      const result = await submitEnquiry(values);
      setStatus("success");
      setFeedback(result.message);
      setValues(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      setStatus("error");
      setFeedback(err.message);
    }
  };

  return (
    <div className="ed-page">
      <PageHero
        title={"Sell seed with a brand\nthat stands behind it."}
        subtitle="We are expanding our authorised dealer network across India. If you already serve farmers in your district, we would like to work with you."
        breadcrumb="Dealers"
      />

      <section className="ed-section" data-nav-theme="light">
        <div className="ed-container">
          <div className="ed-head">
            <div>
              <span className="ed-eyebrow">Authorised dealer benefits</span>
              <SplitWords
                as="h2"
                className="ed-h2"
                text={"What you get as\na Nandi dealer."}
              />
            </div>
          </div>
          <div className="ed-benefits">
            {BENEFITS.map((b) => (
              <div key={b.title} className="ed-benefit">
                <BotanicalCross size={20} />
                <h3>{b.title}</h3>
                <p className="ed-caps">{b.text}</p>
              </div>
            ))}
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

      <section className="ed-formgrid" data-nav-theme="light" id="apply">
        <div className="ed-formwrap">
          <span className="ed-eyebrow">Apply for a dealership</span>
          <SplitWords
            as="h2"
            className="ed-h2"
            text={"Start your\napplication."}
          />
          <p className="ed-caps" style={{ marginTop: 16, maxWidth: 480 }}>
            Our regional manager reviews every application and responds within
            three working days.
          </p>

          {status === "success" && (
            <p className="contact-alert contact-alert-success" role="status">
              <FiCheckCircle aria-hidden="true" />
              {feedback}
            </p>
          )}
          {status === "error" && feedback && (
            <p className="contact-alert contact-alert-error" role="alert">
              <FiAlertCircle aria-hidden="true" />
              {feedback}
            </p>
          )}

          <form className="ed-form" onSubmit={submit} noValidate>
            <div className="form-row">
              <Field label="Full name" error={errors.fullName}>
                <input type="text" name="fullName" value={values.fullName} onChange={update} placeholder="Your name" autoComplete="name" />
              </Field>
              <Field label="Business / shop name" error={errors.businessName}>
                <input type="text" name="businessName" value={values.businessName} onChange={update} placeholder="Agro agency name" autoComplete="organization" />
              </Field>
            </div>
            <div className="form-row">
              <Field label="Phone" error={errors.phone}>
                <input type="tel" name="phone" value={values.phone} onChange={update} placeholder="+91 9833358337" autoComplete="tel" />
              </Field>
              <Field label="Email" error={errors.email}>
                <input type="email" name="email" value={values.email} onChange={update} placeholder="you@example.com" autoComplete="email" />
              </Field>
            </div>
            <div className="form-row">
              <Field label="District" error={errors.district}>
                <input type="text" name="district" value={values.district} onChange={update} placeholder="Your district" />
              </Field>
              <Field label="State" error={errors.state}>
                <input type="text" name="state" value={values.state} onChange={update} placeholder="Your state" autoComplete="address-level1" />
              </Field>
            </div>

            <label className="form-field">
              <span>Expected monthly volume</span>
              <select name="monthlyVolume" value={values.monthlyVolume} onChange={update}>
                {VOLUME_OPTIONS.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </label>

            <Field label="Tell us about your business" error={errors.message}>
              <textarea name="message" rows="4" value={values.message} onChange={update} placeholder="Years in the trade, crops you supply, farmers you serve." />
            </Field>

            <button
              type="submit"
              className="fm-dot-btn fm-dot-btn--green ed-submit"
              disabled={status === "loading"}
            >
              <span className="fm-dot-btn__bg" aria-hidden="true" />
              <span className="fm-dot-btn__content">
                <span className="fm-dot-btn__dot" aria-hidden="true" />
                <span className="fm-dot-btn__label">
                  {status === "loading" ? "SUBMITTING..." : "SUBMIT APPLICATION"}
                </span>
                <span className="fm-dot-btn__dot" aria-hidden="true" />
              </span>
            </button>
          </form>
        </div>

        <aside className="ed-aside" data-nav-theme="dark">
          <h3>What we look for</h3>
          <ul>
            {LOOK_FOR.map((item) => (
              <li key={item} className="ed-aside__row">
                <p className="ed-caps ed-caps--beige">{item}</p>
              </li>
            ))}
          </ul>
          <div className="ed-aside__row">
            <small>Prefer to talk first?</small>
            <a href={`tel:${SITE.phone}`}>{SITE.phone}</a>
            <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>
          </div>
        </aside>
      </section>

      <PageCta
        title="See what you would be selling."
        text="Review the full variety list with maturity and yield data before you take on a territory."
        primary={{ to: "/seeds", label: "VIEW SEED RANGE" }}
        secondary={{ to: "/agri-solutions", label: "DEALER SUPPORT" }}
      />
    </div>
  );
}

export default Dealers;
