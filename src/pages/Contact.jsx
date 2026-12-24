import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FiAlertCircle, FiCheckCircle } from "react-icons/fi";

import PageHero from "../component/PageHero";
import { SplitWords } from "../component/ui/InteractivePrimitives";
import { SITE } from "../data/siteData";
import { submitEnquiry, validateEnquiry } from "../utils/submitEnquiry";

const INITIAL_FORM = {
  formType: "contact",
  fullName: "",
  email: "",
  phone: "",
  subject: "Seed Enquiry",
  message: "",
};

const SUBJECT_OPTIONS = [
  "Seed Enquiry",
  "Bulk / Institutional Order",
  "Dealer Enquiry",
  "Agronomy Support",
  "Other",
];

function Contact() {
  const [searchParams] = useSearchParams();
  const productName = searchParams.get("product");
  const initial = productName
    ? {
        ...INITIAL_FORM,
        message: `I'm interested in ${productName}. Please share availability and details.`,
      }
    : INITIAL_FORM;

  const [values, setValues] = useState(initial);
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

    if (Object.keys(found).length > 0) {
      setErrors(found);
      setStatus("error");
      setFeedback("Please correct the highlighted fields and try again.");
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
        title={"Talk to the\nNandi Seeds team."}
        subtitle="Send us your requirement and we will respond within one working day. For urgent field issues, call the sales desk directly."
        breadcrumb="Contact"
      />

      <section className="ed-formgrid" data-nav-theme="light">
        <div className="ed-formwrap">
          <span className="ed-eyebrow">Send an enquiry</span>
          <SplitWords
            as="h2"
            className="ed-h2"
            text={"Tell us your crop,\nacreage and location."}
          />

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
              <label className="form-field">
                <span>Full name <em>*</em></span>
                <input type="text" name="fullName" value={values.fullName} onChange={update} placeholder="Your name" autoComplete="name" />
                {errors.fullName && <small className="form-error">{errors.fullName}</small>}
              </label>
              <label className="form-field">
                <span>Phone <em>*</em></span>
                <input type="tel" name="phone" value={values.phone} onChange={update} placeholder="+91 9833358337" autoComplete="tel" />
                {errors.phone && <small className="form-error">{errors.phone}</small>}
              </label>
            </div>

            <div className="form-row">
              <label className="form-field">
                <span>Email <em>*</em></span>
                <input type="email" name="email" value={values.email} onChange={update} placeholder="you@example.com" autoComplete="email" />
                {errors.email && <small className="form-error">{errors.email}</small>}
              </label>
              <label className="form-field">
                <span>Subject</span>
                <select name="subject" value={values.subject} onChange={update}>
                  {SUBJECT_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="form-field">
              <span>Message <em>*</em></span>
              <textarea name="message" rows="5" value={values.message} onChange={update} placeholder="Tell us your crop, acreage and location so we can advise accurately." />
              {errors.message && <small className="form-error">{errors.message}</small>}
            </label>

            <button
              type="submit"
              className="fm-dot-btn fm-dot-btn--green ed-submit"
              disabled={status === "loading"}
            >
              <span className="fm-dot-btn__bg" aria-hidden="true" />
              <span className="fm-dot-btn__content">
                <span className="fm-dot-btn__dot" aria-hidden="true" />
                <span className="fm-dot-btn__label">
                  {status === "loading" ? "SENDING..." : "SEND ENQUIRY"}
                </span>
                <span className="fm-dot-btn__dot" aria-hidden="true" />
              </span>
            </button>
          </form>
        </div>

        <aside className="ed-aside" data-nav-theme="dark">
          <h3>Reach us directly</h3>

          <div>
            <div className="ed-aside__row">
              <small>Registered office</small>
              <p>
                {SITE.addressLine1}
                <br />
                {SITE.addressLine2}
                <br />
                {SITE.addressLine3}
              </p>
            </div>
            <div className="ed-aside__row">
              <small>Phone</small>
              <a href={`tel:${SITE.phone}`}>{SITE.phone}</a>
            </div>
            <div className="ed-aside__row">
              <small>Email</small>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>
            </div>
            <div className="ed-aside__row">
              <small>Office hours</small>
              <p>{SITE.hours}</p>
            </div>
            <div className="ed-aside__row">
              <small>Need a same-day reply?</small>
              <p>WhatsApp {SITE.phone} with your crop and location.</p>
            </div>
          </div>

          <a
            className="fm-dot-btn fm-dot-btn--white"
            href={SITE.mapUrl}
            target="_blank"
            rel="noreferrer"
            style={{ alignSelf: "flex-start" }}
          >
            <span className="fm-dot-btn__bg" aria-hidden="true" />
            <span className="fm-dot-btn__content">
              <span className="fm-dot-btn__dot" aria-hidden="true" />
              <span className="fm-dot-btn__label">OPEN IN GOOGLE MAPS</span>
              <span className="fm-dot-btn__dot" aria-hidden="true" />
            </span>
          </a>
        </aside>
      </section>
    </div>
  );
}

export default Contact;
