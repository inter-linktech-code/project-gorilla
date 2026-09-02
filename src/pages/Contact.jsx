import React from "react";
import { Link } from "react-router-dom";

import {
  FiArrowRight,
  FiArrowUpRight,
  FiGlobe,
  FiHeart,
  FiMail,
  FiMapPin,
  FiMessageCircle,
  FiPhone,
  FiUsers,
} from "react-icons/fi";

import "./Contact.css";

const contactReasons = [
  {
    number: "01",
    icon: FiHeart,
    title: "Support",
    text:
      "Ask us how you can contribute to conservation, community livelihoods, education or human-wildlife coexistence.",
  },
  {
    number: "02",
    icon: FiUsers,
    title: "Partner",
    text:
      "Explore collaboration opportunities with Project Gorilla as an organisation, school, business, institution or development partner.",
  },
  {
    number: "03",
    icon: FiGlobe,
    title: "Sponsor",
    text:
      "Support Gorilla Run and the wider conservation movement through corporate sponsorship or strategic support.",
  },
];

function Contact() {
  return (
    <div className="contact-page">

      {/* =====================================================
          HERO
          ===================================================== */}

      <section className="contact-hero">

        <div className="contact-hero__bg" />
        <div className="contact-hero__overlay" />

        <div className="contact-container contact-hero__content">

          <div className="contact-eyebrow">
            <span />
            Project Gorilla · Contact
          </div>

          <h1>
            Start a
            <br />
            <em>conversation.</em>
          </h1>

          <p>
            Conservation is built through relationships. Whether you want to
            support the work, explore a partnership, sponsor Gorilla Run or
            simply learn more, we would love to hear from you.
          </p>

          <div className="contact-hero__actions">

            <a
              href="#contact-details"
              className="contact-btn contact-btn--light"
            >
              Get in touch
              <FiArrowRight />
            </a>

            <Link
              to="/get-involved"
              className="contact-btn contact-btn--outline"
            >
              Get involved
              <FiArrowUpRight />
            </Link>

          </div>

        </div>

        <div className="contact-hero__bottom">

          <div>
            <span>01</span>
            <p>Connect</p>
          </div>

          <div>
            <span>02</span>
            <p>Collaborate</p>
          </div>

          <div>
            <span>03</span>
            <p>Contribute</p>
          </div>

        </div>

      </section>


      {/* =====================================================
          INTRO
          ===================================================== */}

      <section className="contact-intro">

        <div className="contact-container contact-intro__grid">

          <div className="contact-section-number">
            <span>01</span>
            Let's connect
          </div>

          <div className="contact-intro__content">

            <span className="contact-kicker">
              Every conversation can start something
            </span>

            <h2>
              Good conservation
              <br />
              starts with
              <br />
              <em>good relationships.</em>
            </h2>

            <p className="contact-intro__lead">
              Project Gorilla works across communities, conservation,
              education and responsible tourism. We believe lasting change
              comes from people working together around shared priorities.
            </p>

            <p>
              Tell us what you are interested in and we will help direct your
              enquiry to the right conversation.

            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          CONTACT DETAILS
          ===================================================== */}

      <section
        className="contact-details"
        id="contact-details"
      >

        <div className="contact-container">

          <div className="contact-details__heading">

            <span className="contact-kicker contact-kicker--light">
              Reach out
            </span>

            <h2>
              Let's talk about
              <br />
              <em>what comes next.</em>
            </h2>

          </div>


          <div className="contact-details__grid">

            {/* EMAIL */}

            <a
              href="mailto:info@projectgorilla.org"
              className="contact-detail-card"
            >

              <div className="contact-detail-card__top">
                <span>01</span>

                <div className="contact-detail-card__icon">
                  <FiMail />
                </div>
              </div>

              <span className="contact-detail-card__label">
                Email
              </span>

              <h3>
                info@projectgorilla.org
              </h3>

              <p>
                General enquiries, partnerships, sponsorship and conservation
                support.
              </p>

              <div className="contact-detail-card__link">
                Send an email
                <FiArrowUpRight />
              </div>

            </a>


            {/* WHATSAPP */}

            <a
              href="https://wa.me/"
              target="_blank"
              rel="noreferrer"
              className="contact-detail-card"
            >

              <div className="contact-detail-card__top">
                <span>02</span>

                <div className="contact-detail-card__icon">
                  <FiMessageCircle />
                </div>
              </div>

              <span className="contact-detail-card__label">
                WhatsApp
              </span>

              <h3>
                Start a conversation
              </h3>

              <p>
                For quick enquiries, introductions and conversations about
                getting involved.
              </p>

              <div className="contact-detail-card__link">
                Open WhatsApp
                <FiArrowUpRight />
              </div>

            </a>


            {/* LOCATION */}

            <div className="contact-detail-card contact-detail-card--static">

              <div className="contact-detail-card__top">
                <span>03</span>

                <div className="contact-detail-card__icon">
                  <FiMapPin />
                </div>
              </div>

              <span className="contact-detail-card__label">
                Focus
              </span>

              <h3>
                Bwindi & Kibale
              </h3>

              <p>
                Project Gorilla works with communities and partners around
                Uganda's protected forest landscapes, including Bwindi and
                Kibale.
              </p>

              <div className="contact-detail-card__location">
                Uganda · East Africa
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          WHY CONTACT
          ===================================================== */}

      <section className="contact-reasons">

        <div className="contact-container">

          <div className="contact-reasons__heading">

            <div>

              <span className="contact-kicker">
                What can we help with?
              </span>

              <h2>
                Find the right
                <br />
                <em>conversation.</em>
              </h2>

            </div>

            <p>
              You do not need to know exactly where to start. Tell us what
              interests you and we can take the conversation from there.
            </p>

          </div>


          <div className="contact-reasons__grid">

            {contactReasons.map((reason) => {
              const Icon = reason.icon;

              return (
                <article
                  className="contact-reason"
                  key={reason.number}
                >

                  <div className="contact-reason__top">

                    <span>
                      {reason.number}
                    </span>

                    <Icon />

                  </div>

                  <h3>
                    {reason.title}
                  </h3>

                  <p>
                    {reason.text}
                  </p>

                  <Link to="/get-involved">
                    Explore options
                    <FiArrowUpRight />
                  </Link>

                </article>
              );
            })}

          </div>

        </div>

      </section>


      {/* =====================================================
          LANDSCAPE STATEMENT
          ===================================================== */}

      <section className="contact-statement">

        <div className="contact-statement__bg" />
        <div className="contact-statement__overlay" />

        <div className="contact-container contact-statement__content">

          <span>
            Where the work begins
          </span>

          <h2>
            The forest
            <br />
            connects us
            <br />
            <em>all.</em>
          </h2>

          <p>
            From Bwindi to Kibale, Project Gorilla is focused on strengthening
            the relationship between people, wildlife and protected
            landscapes.
          </p>

        </div>

        <div className="contact-statement__number">
          02
        </div>

      </section>


      {/* =====================================================
          PROJECT AREAS
          ===================================================== */}

      <section className="contact-areas">

        <div className="contact-container">

          <div className="contact-areas__header">

            <span className="contact-kicker">
              Where we work
            </span>

            <h2>
              Connected
              <br />
              landscapes.
            </h2>

          </div>


          <div className="contact-areas__grid">

            <article className="contact-area">

              <div className="contact-area__image contact-area__image--bwindi" />

              <div className="contact-area__content">

                <span>
                  01 · Southwestern Uganda
                </span>

                <h3>
                  Bwindi
                </h3>

                <p>
                  Supporting community livelihoods, cultural participation,
                  conservation awareness and a stronger relationship between
                  people and the forest.
                </p>

                <Link to="/our-work">
                  Explore our work
                  <FiArrowUpRight />
                </Link>

              </div>

            </article>


            <article className="contact-area">

              <div className="contact-area__image contact-area__image--kibale" />

              <div className="contact-area__content">

                <span>
                  02 · Western Uganda
                </span>

                <h3>
                  Kibale
                </h3>

                <p>
                  Supporting schools and forest-edge communities through
                  conservation education, youth engagement and practical
                  approaches to human-wildlife coexistence.
                </p>

                <Link to="/our-work">
                  Explore our work
                  <FiArrowUpRight />
                </Link>

              </div>

            </article>

          </div>

        </div>

      </section>


      {/* =====================================================
          FINAL CTA
          ===================================================== */}

      <section className="contact-final">

        <div className="contact-final__bg" />
        <div className="contact-final__overlay" />

        <div className="contact-container contact-final__content">

          <span className="contact-kicker contact-kicker--light">
            The next step
          </span>

          <h2>
            Have a question?
            <br />
            <em>Let's talk.</em>
          </h2>

          <p>
            Whether you are ready to partner or simply curious about the work,
            every meaningful conservation journey begins with a conversation.
          </p>

          <div className="contact-final__actions">

            <a
              href="mailto:info@projectgorilla.org"
              className="contact-btn contact-btn--light"
            >
              <FiMail />
              Send an email
              <FiArrowRight />
            </a>

            <Link
              to="/get-involved"
              className="contact-btn contact-btn--outline"
            >
              Get involved
              <FiArrowUpRight />
            </Link>

          </div>

        </div>

      </section>


      {/* =====================================================
          BOTTOM NAV
          ===================================================== */}

      <section className="contact-bottom">

        <div className="contact-container contact-bottom__inner">

          <p>
            Protecting wildlife. Empowering communities.
          </p>

          <Link to="/">
            Return home
            <FiArrowUpRight />
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Contact;