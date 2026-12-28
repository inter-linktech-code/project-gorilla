
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FiArrowRight,
  FiArrowUpRight,
  FiActivity,
  FiHeart,
  FiLink,
  FiUsers,
  FiBriefcase,
  FiGlobe,
  FiMail,
  FiMessageCircle,
  FiX,
  FiCheckCircle,
  FiSend,
  FiChevronDown,
} from "react-icons/fi";

import "./GetInvolved.css";
import "./GetInvolvedForms.css";

const EMAIL_ADDRESS = "info@projectgorilla.org";

const pathways = [
  {
    number: "01",
    icon: FiActivity,
    title: "Run",
    label: "Join Gorilla Run",
    text: "Take part in an annual experience that brings people together for wildlife, communities and conservation.",
    linkText: "Register your interest",
    formType: "run",
  },
  {
    number: "02",
    icon: FiBriefcase,
    title: "Sponsor",
    label: "Support the movement",
    text: "Help fund Gorilla Run and the conservation and community initiatives that grow around it.",
    linkText: "Become a sponsor",
    formType: "sponsor",
  },
  {
    number: "03",
    icon: FiLink,
    title: "Partner",
    label: "Build something meaningful",
    text: "Work with Project Gorilla as a conservation organisation, school, business, institution or development partner.",
    linkText: "Partner with us",
    formType: "partner",
  },
  {
    number: "04",
    icon: FiHeart,
    title: "Support",
    label: "Give with purpose",
    text: "Your contribution can help strengthen community livelihoods, conservation education and human-wildlife coexistence.",
    linkText: "Support the work",
    formType: "support",
  },
  {
    number: "05",
    icon: FiUsers,
    title: "Volunteer",
    label: "Give your time",
    text: "Bring your skills, experience, network or energy to a growing conservation movement.",
    linkText: "Apply to volunteer",
    formType: "volunteer",
  },
];

const formConfigurations = {
  run: {
    number: "01",
    eyebrow: "Join the movement",
    title: "Register your interest.",
    description:
      "Tell us a little about yourself and your interest in taking part in Gorilla Run.",
    button: "Submit registration interest",
    success: "Your email application should open with your registration details.",
  },

  sponsor: {
    number: "02",
    eyebrow: "Corporate support",
    title: "Become a sponsor.",
    description:
      "Let's explore how your organisation can support Gorilla Run and mountain gorilla conservation.",
    button: "Send sponsorship enquiry",
    success: "Your email application should open with your sponsorship enquiry.",
  },

  partner: {
    number: "03",
    eyebrow: "Work together",
    title: "Let's build together.",
    description:
      "Tell us about your organisation and the partnership opportunities you would like to explore.",
    button: "Send partnership enquiry",
    success: "Your email application should open with your partnership enquiry.",
  },

  support: {
    number: "04",
    eyebrow: "Make a difference",
    title: "Support the work.",
    description:
      "Tell us how you would like to contribute to conservation and community initiatives.",
    button: "Send support enquiry",
    success: "Your email application should open with your support enquiry.",
  },

  volunteer: {
    number: "05",
    eyebrow: "Give your time",
    title: "Volunteer with us.",
    description:
      "Share your interests and skills. We would love to learn how you could contribute.",
    button: "Submit volunteer application",
    success: "Your email application should open with your volunteer application.",
  },
};

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  organisation: "",
  country: "",
  eventDistance: "",
  participants: "",
  sponsorshipLevel: "",
  partnershipType: "",
  contributionType: "",
  skills: "",
  availability: "",
  experience: "",
  message: "",
};

function GetInvolved() {
  const [activeForm, setActiveForm] = useState(null);
  const [formData, setFormData] = useState(initialForm);
  const [submissionMessage, setSubmissionMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const openForm = (type) => {
    setActiveForm(type);
    setFormData(initialForm);
    setSubmissionMessage("");
    setIsSubmitting(false);
  };

  const closeForm = () => {
    setActiveForm(null);
    setFormData(initialForm);
    setSubmissionMessage("");
    setIsSubmitting(false);
  };

  useEffect(() => {
    if (!activeForm) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeForm();
      }
    };

    document.addEventListener("keydown", handleEscape);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeForm]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!activeForm || isSubmitting) return;

    setIsSubmitting(true);
    setSubmissionMessage("");

    const configuration = formConfigurations[activeForm];

    const formTitles = {
      run: "Gorilla Run Registration Interest",
      sponsor: "Sponsorship Enquiry",
      partner: "Partnership Enquiry",
      support: "Conservation Support Enquiry",
      volunteer: "Volunteer Application",
    };

    const fieldLabels = {
      fullName: "Full Name",
      email: "Email Address",
      phone: "Phone / WhatsApp",
      organisation: "Organisation",
      country: "Country",
      eventDistance: "Preferred Running Distance",
      participants: "Number of Participants",
      sponsorshipLevel: "Sponsorship Interest",
      partnershipType: "Partnership Type",
      contributionType: "Contribution Interest",
      skills: "Skills / Area of Expertise",
      availability: "Availability",
      experience: "Previous Experience",
      message: "Additional Information",
    };

    const optionalFields = ["organisation", "country"];

    const details = Object.entries(formData)
      .filter(([key, value]) => value.trim() !== "")
      .map(([key, value]) => {
        return `${fieldLabels[key] || key}: ${value}`;
      });

    const subject = `Project Gorilla - ${formTitles[activeForm]}`;

    const emailBody = [
      "PROJECT GORILLA",
      formTitles[activeForm],
      "",
      ...details,
      "",
      "Submitted through the Project Gorilla website.",
    ].join("\n");

    const mailtoUrl =
      `mailto:${EMAIL_ADDRESS}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(emailBody)}`;

    try {
      window.location.href = mailtoUrl;

      setSubmissionMessage(configuration.success);
    } catch (error) {
      setSubmissionMessage(
        "Unable to open your email application. Please contact " +
          EMAIL_ADDRESS +
          " directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderFormFields = () => {
    if (!activeForm) return null;

    const sharedFields = (
      <>
        <div className="pg-form-field">
          <label htmlFor="pg-fullName">
            Full name <span>*</span>
          </label>
          <input
            id="pg-fullName"
            name="fullName"
            type="text"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={handleChange}
            autoComplete="name"
            required
          />
        </div>

        <div className="pg-form-field">
          <label htmlFor="pg-email">
            Email address <span>*</span>
          </label>
          <input
            id="pg-email"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
        </div>

        <div className="pg-form-field">
          <label htmlFor="pg-phone">
            Phone / WhatsApp <span>*</span>
          </label>
          <input
            id="pg-phone"
            name="phone"
            type="tel"
            placeholder="+256 ..."
            value={formData.phone}
            onChange={handleChange}
            autoComplete="tel"
            required
          />
        </div>

        <div className="pg-form-field">
          <label htmlFor="pg-country">Country</label>
          <input
            id="pg-country"
            name="country"
            type="text"
            placeholder="Your country"
            value={formData.country}
            onChange={handleChange}
            autoComplete="country-name"
          />
        </div>
      </>
    );

    switch (activeForm) {
      case "run":
        return (
          <>
            {sharedFields}

            <div className="pg-form-field">
              <label htmlFor="pg-eventDistance">
                Preferred running distance
              </label>
              <div className="pg-select-wrap">
                <select
                  id="pg-eventDistance"
                  name="eventDistance"
                  value={formData.eventDistance}
                  onChange={handleChange}
                >
                  <option value="">Select your preference</option>
                  <option value="5 KM">5 KM</option>
                  <option value="10 KM">10 KM</option>
                  <option value="21 KM">21 KM</option>
                  <option value="Not sure yet">Not sure yet</option>
                </select>
                <FiChevronDown />
              </div>
            </div>

            <div className="pg-form-field">
              <label htmlFor="pg-participants">
                Number of participants
              </label>
              <input
                id="pg-participants"
                name="participants"
                type="number"
                min="1"
                placeholder="e.g. 1"
                value={formData.participants}
                onChange={handleChange}
              />
            </div>

            <div className="pg-form-field pg-form-field--full">
              <label htmlFor="pg-message">
                Anything else we should know?
              </label>
              <textarea
                id="pg-message"
                name="message"
                rows="4"
                placeholder="Tell us about your interest in Gorilla Run..."
                value={formData.message}
                onChange={handleChange}
              />
            </div>
          </>
        );

      case "sponsor":
        return (
          <>
            {sharedFields}

            <div className="pg-form-field">
              <label htmlFor="pg-organisation">
                Company / Organisation <span>*</span>
              </label>
              <input
                id="pg-organisation"
                name="organisation"
                type="text"
                placeholder="Organisation name"
                value={formData.organisation}
                onChange={handleChange}
                required
              />
            </div>

            <div className="pg-form-field">
              <label htmlFor="pg-sponsorshipLevel">
                Sponsorship interest
              </label>
              <div className="pg-select-wrap">
                <select
                  id="pg-sponsorshipLevel"
                  name="sponsorshipLevel"
                  value={formData.sponsorshipLevel}
                  onChange={handleChange}
                >
                  <option value="">Choose an option</option>
                  <option value="Title / Presenting Sponsor">
                    Title / Presenting Sponsor
                  </option>
                  <option value="Gold Sponsor">Gold Sponsor</option>
                  <option value="Silver Sponsor">Silver Sponsor</option>
                  <option value="Bronze Sponsor">Bronze Sponsor</option>
                  <option value="In-kind Sponsor">In-kind Sponsor</option>
                  <option value="Other">Other</option>
                </select>
                <FiChevronDown />
              </div>
            </div>

            <div className="pg-form-field pg-form-field--full">
              <label htmlFor="pg-message">
                Tell us about your sponsorship proposal <span>*</span>
              </label>
              <textarea
                id="pg-message"
                name="message"
                rows="5"
                placeholder="Describe your organisation and how you would like to support Project Gorilla..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>
          </>
        );

      case "partner":
        return (
          <>
            {sharedFields}

            <div className="pg-form-field">
              <label htmlFor="pg-organisation">
                Organisation name <span>*</span>
              </label>
              <input
                id="pg-organisation"
                name="organisation"
                type="text"
                placeholder="Business / institution name"
                value={formData.organisation}
                onChange={handleChange}
                required
              />
            </div>

            <div className="pg-form-field">
              <label htmlFor="pg-partnershipType">
                Partnership type <span>*</span>
              </label>
              <div className="pg-select-wrap">
                <select
                  id="pg-partnershipType"
                  name="partnershipType"
                  value={formData.partnershipType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select partnership type</option>
                  <option value="Conservation Organisation">
                    Conservation Organisation
                  </option>
                  <option value="Corporate / Business">
                    Corporate / Business
                  </option>
                  <option value="Education / School">
                    Education / School
                  </option>
                  <option value="Tourism Stakeholder">
                    Tourism Stakeholder
                  </option>
                  <option value="Development Partner">
                    Development Partner
                  </option>
                  <option value="Government Institution">
                    Government Institution
                  </option>
                  <option value="Other">Other</option>
                </select>
                <FiChevronDown />
              </div>
            </div>

            <div className="pg-form-field pg-form-field--full">
              <label htmlFor="pg-message">
                Your partnership proposal <span>*</span>
              </label>
              <textarea
                id="pg-message"
                name="message"
                rows="5"
                placeholder="Describe the collaboration you have in mind..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>
          </>
        );

      case "support":
        return (
          <>
            {sharedFields}

            <div className="pg-form-field">
              <label htmlFor="pg-organisation">
                Organisation (if applicable)
              </label>
              <input
                id="pg-organisation"
                name="organisation"
                type="text"
                placeholder="Organisation name"
                value={formData.organisation}
                onChange={handleChange}
              />
            </div>

            <div className="pg-form-field">
              <label htmlFor="pg-contributionType">
                How would you like to help? <span>*</span>
              </label>
              <div className="pg-select-wrap">
                <select
                  id="pg-contributionType"
                  name="contributionType"
                  value={formData.contributionType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select contribution</option>
                  <option value="Financial Contribution">
                    Financial Contribution
                  </option>
                  <option value="Conservation Education">
                    Conservation Education
                  </option>
                  <option value="Community Initiatives">
                    Community Initiatives
                  </option>
                  <option value="Equipment / Resources">
                    Equipment / Resources
                  </option>
                  <option value="Awareness and Advocacy">
                    Awareness and Advocacy
                  </option>
                  <option value="Other">Other</option>
                </select>
                <FiChevronDown />
              </div>
            </div>

            <div className="pg-form-field pg-form-field--full">
              <label htmlFor="pg-message">
                Tell us more about your contribution
              </label>
              <textarea
                id="pg-message"
                name="message"
                rows="5"
                placeholder="Share how you would like to support the work..."
                value={formData.message}
                onChange={handleChange}
              />
            </div>
          </>
        );

      case "volunteer":
        return (
          <>
            {sharedFields}

            <div className="pg-form-field pg-form-field--full">
              <label htmlFor="pg-skills">
                Skills / Area of expertise <span>*</span>
              </label>
              <input
                id="pg-skills"
                name="skills"
                type="text"
                placeholder="e.g. Event management, communications, conservation..."
                value={formData.skills}
                onChange={handleChange}
                required
              />
            </div>

            <div className="pg-form-field">
              <label htmlFor="pg-availability">
                Availability
              </label>
              <div className="pg-select-wrap">
                <select
                  id="pg-availability"
                  name="availability"
                  value={formData.availability}
                  onChange={handleChange}
                >
                  <option value="">Select availability</option>
                  <option value="Weekdays">Weekdays</option>
                  <option value="Weekends">Weekends</option>
                  <option value="Occasionally">Occasionally</option>
                  <option value="Remote / Online">Remote / Online</option>
                  <option value="Flexible">Flexible</option>
                </select>
                <FiChevronDown />
              </div>
            </div>

            <div className="pg-form-field">
              <label htmlFor="pg-experience">
                Previous experience
              </label>
              <input
                id="pg-experience"
                name="experience"
                type="text"
                placeholder="Relevant experience"
                value={formData.experience}
                onChange={handleChange}
              />
            </div>

            <div className="pg-form-field pg-form-field--full">
              <label htmlFor="pg-message">
                Why would you like to volunteer? <span>*</span>
              </label>
              <textarea
                id="pg-message"
                name="message"
                rows="5"
                placeholder="Tell us why you would like to join Project Gorilla..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>
          </>
        );

      default:
        return null;
    }
  };

  const currentConfiguration = activeForm
    ? formConfigurations[activeForm]
    : null;

  return (
    <div className="get-involved-page">
      {/* HERO */}
      <section className="get-involved-hero">
        <div className="get-involved-hero__bg" />
        <div className="get-involved-hero__overlay" />

        <div className="get-involved-container get-involved-hero__content">
          <div className="get-involved-eyebrow">
            <span />
            Project Gorilla
          </div>

          <h1>
            Join the
            <br />
            <em>movement.</em>
          </h1>

          <p>
            There is more than one way to protect what matters. Run with us,
            partner with us, support the work or bring your own skills to the
            movement.
          </p>

          <div className="get-involved-hero__actions">
            <a
              href="#pathways"
              className="get-involved-btn get-involved-btn--light"
            >
              Find your way in
              <FiArrowRight />
            </a>

            <Link
              to="/gorilla-run"
              className="get-involved-btn get-involved-btn--outline"
            >
              Explore Gorilla Run
              <FiArrowUpRight />
            </Link>
          </div>
        </div>

        <div className="get-involved-hero__bottom">
          <div>
            <span>01</span>
            <p>Participation</p>
          </div>

          <div>
            <span>02</span>
            <p>Partnership</p>
          </div>

          <div>
            <span>03</span>
            <p>Impact</p>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="get-involved-intro">
        <div className="get-involved-container get-involved-intro__grid">
          <div className="get-involved-section-number">
            <span>01</span>
            Your role
          </div>

          <div className="get-involved-intro__content">
            <span className="get-involved-kicker">
              Conservation is collective
            </span>

            <h2>
              The future of
              <br />
              conservation is
              <br />
              <em>shared.</em>
            </h2>

            <p className="get-involved-intro__lead">
              The challenges facing wildlife and forest-edge communities are
              too interconnected for one organisation, one community or one
              solution to address alone.
            </p>

            <p>
              Project Gorilla brings together people who believe conservation
              should protect nature while creating meaningful opportunities
              for the communities who live closest to it.
            </p>

            <p>
              Whether you are an individual, business, school, conservation
              organisation, tourism stakeholder or development partner, there
              is a place for you in the movement.
            </p>
          </div>
        </div>
      </section>

      {/* PATHWAYS */}
      <section className="get-involved-pathways" id="pathways">
        <div className="get-involved-container">
          <div className="get-involved-section-heading">
            <div>
              <span className="get-involved-kicker">Choose your path</span>

              <h2>
                Five ways to
                <em> make a difference.</em>
              </h2>
            </div>

            <p>
              Start where you are. Bring what you can. Every contribution can
              help move the work forward.
            </p>
          </div>

          <div className="get-involved-pathways__grid">
            {pathways.map((pathway) => {
              const Icon = pathway.icon;

              return (
                <article
                  className="get-involved-pathway"
                  key={pathway.number}
                >
                  <div className="get-involved-pathway__top">
                    <span>{pathway.number}</span>

                    <div className="get-involved-pathway__icon">
                      <Icon />
                    </div>
                  </div>

                  <span className="get-involved-pathway__label">
                    {pathway.label}
                  </span>

                  <h3>{pathway.title}</h3>

                  <p>{pathway.text}</p>

                  <button
                    type="button"
                    className="get-involved-pathway__link pg-pathway-button"
                    onClick={() => openForm(pathway.formType)}
                  >
                    {pathway.linkText}
                    <FiArrowUpRight />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURE STATEMENT */}
      <section className="get-involved-statement">
        <div className="get-involved-statement__bg" />
        <div className="get-involved-statement__overlay" />

        <div className="get-involved-container get-involved-statement__content">
          <span>What connects us</span>

          <h2>
            People.
            <br />
            Wildlife.
            <br />
            <em>One future.</em>
          </h2>

          <p>
            Conservation becomes stronger when the people closest to protected
            landscapes have a meaningful stake in their future.
          </p>
        </div>

        <div className="get-involved-statement__number">02</div>
      </section>

      {/* WHO WE WORK WITH */}
      <section className="get-involved-partners">
        <div className="get-involved-container">
          <div className="get-involved-partners__header">
            <span className="get-involved-kicker">
              Built through partnership
            </span>

            <h2>
              Better together.
              <em> Stronger together.</em>
            </h2>

            <p>
              Project Gorilla is designed to connect people and organisations
              around shared conservation and community priorities.
            </p>
          </div>

          <div className="get-involved-partners__grid">
            <div>
              <FiGlobe />
              <strong>Conservation organisations</strong>
              <span>Shared programmes & expertise</span>
            </div>

            <div>
              <FiUsers />
              <strong>Communities</strong>
              <span>Local leadership & participation</span>
            </div>

            <div>
              <FiBriefcase />
              <strong>Businesses</strong>
              <span>Sponsorship & responsible engagement</span>
            </div>

            <div>
              <FiHeart />
              <strong>Schools</strong>
              <span>Education & youth conservation</span>
            </div>

            <div>
              <FiLink />
              <strong>Development partners</strong>
              <span>Long-term community impact</span>
            </div>

            <div>
              <FiActivity />
              <strong>Individuals</strong>
              <span>Participation & advocacy</span>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="get-involved-contact" id="contact">
        <div className="get-involved-contact__bg" />

        <div className="get-involved-container get-involved-contact__content">
          <span className="get-involved-kicker get-involved-kicker--light">
            Start a conversation
          </span>

          <h2>
            Your next step
            <br />
            starts <em>here.</em>
          </h2>

          <p>
            Tell us how you would like to contribute, collaborate or support
            Project Gorilla. We would love to hear from you.
          </p>

          <div className="get-involved-contact__actions">
            <button
              type="button"
              className="get-involved-btn get-involved-btn--light"
              onClick={() => openForm("partner")}
            >
              <FiMail />
              Send an enquiry
              <FiArrowRight />
            </button>

            <a
              href="https://wa.me/"
              className="get-involved-contact__whatsapp"
              target="_blank"
              rel="noreferrer"
            >
              <FiMessageCircle />
              Start on WhatsApp
              <FiArrowUpRight />
            </a>
          </div>

          <div className="get-involved-contact__note">
            <span />
            Partnerships · Sponsorship · Volunteering · Conservation
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="get-involved-bottom">
        <div className="get-involved-container get-involved-bottom__inner">
          <p>Want to understand the work first?</p>

          <Link to="/our-work">
            Explore Project Gorilla
            <FiArrowUpRight />
          </Link>
        </div>
      </section>

      {/* =====================================================
          APPLICATION MODAL
      ====================================================== */}

      {activeForm && currentConfiguration && (
        <div
          className="pg-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeForm();
            }
          }}
        >
          <div
            className="pg-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pg-modal-title"
          >
            <div className="pg-modal__visual">
              <div className="pg-modal__visual-overlay" />

              <div className="pg-modal__visual-content">
                <span className="pg-modal__brand">
                  PROJECT GORILLA
                </span>

                <div className="pg-modal__visual-bottom">
                  <span>YOUR ROLE IN CONSERVATION</span>

                  <h3>
                    Small actions.
                    <br />
                    <em>Lasting impact.</em>
                  </h3>

                  <p>
                    Every person, organisation and contribution can help
                    strengthen the future of wildlife and communities.
                  </p>
                </div>
              </div>

              <div className="pg-modal__visual-number">
                {currentConfiguration.number}
              </div>
            </div>

            <div className="pg-modal__main">
              <button
                type="button"
                className="pg-modal__close"
                onClick={closeForm}
                aria-label="Close form"
              >
                <FiX />
              </button>

              <div className="pg-modal__heading">
                <span className="pg-modal__eyebrow">
                  <span />
                  {currentConfiguration.eyebrow}
                </span>

                <h2 id="pg-modal-title">
                  {currentConfiguration.title}
                </h2>

                <p>{currentConfiguration.description}</p>
              </div>

              {submissionMessage ? (
                <div className="pg-form-confirmation" role="status">
                  <div className="pg-form-confirmation__icon">
                    <FiCheckCircle />
                  </div>

                  <h3>One more step.</h3>

                  <p>{submissionMessage}</p>

                  <p className="pg-form-confirmation__email">
                    Enquiry destination: {EMAIL_ADDRESS}
                  </p>

                  <button
                    type="button"
                    onClick={closeForm}
                    className="pg-form-submit"
                  >
                    Close window
                    <FiArrowRight />
                  </button>
                </div>
              ) : (
                <form
                  className="pg-form"
                  onSubmit={handleSubmit}
                >
                  <div className="pg-form__grid">
                    {renderFormFields()}
                  </div>

                  <div className="pg-form__footer">
                    <p>
                      <span>*</span> Required fields
                    </p>

                    <button
                      type="submit"
                      className="pg-form-submit"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Preparing..." : currentConfiguration.button}
                      <FiSend />
                    </button>
                  </div>

                  <div className="pg-form__privacy">
                    <FiCheckCircle />
                    Your details will be included in an enquiry addressed to
                    Project Gorilla.
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default GetInvolved;
