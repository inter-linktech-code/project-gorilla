import React from "react";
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
} from "react-icons/fi";

import "./GetInvolved.css";

const pathways = [
  {
    number: "01",
    icon: FiActivity,
    title: "Run",
    label: "Join Gorilla Run",
    text: "Take part in an annual experience that brings people together for wildlife, communities and conservation.",
    link: "/gorilla-run",
    linkText: "Discover the run",
  },
  {
    number: "02",
    icon: FiBriefcase,
    title: "Sponsor",
    label: "Support the movement",
    text: "Help fund Gorilla Run and the conservation and community initiatives that grow around it.",
    link: "#contact",
    linkText: "Become a sponsor",
  },
  {
    number: "03",
    icon: FiLink,
    title: "Partner",
    label: "Build something meaningful",
    text: "Work with Project Gorilla as a conservation organisation, school, business, institution or development partner.",
    link: "#contact",
    linkText: "Partner with us",
  },
  {
    number: "04",
    icon: FiHeart,
    title: "Support",
    label: "Give with purpose",
    text: "Your contribution can help strengthen community livelihoods, conservation education and human-wildlife coexistence.",
    link: "#contact",
    linkText: "Support the work",
  },
  {
    number: "05",
    icon: FiUsers,
    title: "Volunteer",
    label: "Give your time",
    text: "Bring your skills, experience, network or energy to a growing conservation movement.",
    link: "#contact",
    linkText: "Get involved",
  },
];

function GetInvolved() {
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

                  {pathway.link.startsWith("#") ? (
                    <a
                      href={pathway.link}
                      className="get-involved-pathway__link"
                    >
                      {pathway.linkText}
                      <FiArrowUpRight />
                    </a>
                  ) : (
                    <Link
                      to={pathway.link}
                      className="get-involved-pathway__link"
                    >
                      {pathway.linkText}
                      <FiArrowUpRight />
                    </Link>
                  )}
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
            <a
              href="mailto:info@projectgorilla.org"
              className="get-involved-btn get-involved-btn--light"
            >
              <FiMail />
              Send an email
              <FiArrowRight />
            </a>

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
    </div>
  );
}

export default GetInvolved;

