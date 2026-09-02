import React from "react";

import { Link } from "react-router-dom";

import {
  FiArrowRight,
  FiArrowUpRight,
  FiBookOpen,
  FiGlobe,
  FiHeart,
  FiHome,
  FiShield,
  FiUsers,
} from "react-icons/fi";

import "./OurWork.css";

/* LOCAL IMAGES */
import workHeroImage from "../assets/work-hero.jpg";
import workBwindiImage from "../assets/work-bwindi.jpg";
import workKibaleImage from "../assets/work-kibale.jpg";
import communityOneImage from "../assets/community-1.jpg";
import communityTwoImage from "../assets/community-2.jpg";
import workEducationImage from "../assets/work-education.jpg";

const workAreas = [
  {
    number: "01",
    icon: FiShield,
    title: "Wildlife & Conservation",
    text: "We support practical conservation approaches that protect wildlife while helping communities understand the value of the ecosystems around them.",
    points: [
      "Community conservation awareness",
      "Biodiversity protection",
      "Environmental restoration",
      "Responsible tourism advocacy",
    ],
  },
  {
    number: "02",
    icon: FiUsers,
    title: "Communities & Livelihoods",
    text: "Conservation is strongest when communities have sustainable ways to earn, grow and build better futures without depending on protected forests.",
    points: [
      "Alternative livelihood opportunities",
      "Community-based tourism",
      "Vulnerable household support",
      "Local enterprise development",
    ],
  },
  {
    number: "03",
    icon: FiHome,
    title: "Human-Wildlife Coexistence",
    text: "We work with communities living beside protected areas to explore practical and sustainable responses to human-wildlife conflict.",
    points: [
      "Conflict awareness and prevention",
      "Community engagement",
      "Practical mitigation measures",
      "Peaceful coexistence initiatives",
    ],
  },
  {
    number: "04",
    icon: FiBookOpen,
    title: "Education & Future Generations",
    text: "We invest in young people because lasting conservation begins with a generation that understands, values and protects nature.",
    points: [
      "School conservation programs",
      "Environmental education",
      "Conservation clubs",
      "Youth leadership and stewardship",
    ],
  },
];

function OurWork() {
  return (
    <div className="our-work-page">

      {/* HERO */}
      <section
        className="work-hero"
        style={{ backgroundImage: `url(${workHeroImage})` }}
      >
        <div className="work-hero__overlay" />

        <div className="work-container work-hero__content">
          <div className="work-eyebrow">
            <span />
            Our Work
          </div>

          <h1>
            Conservation
            <em> in action.</em>
          </h1>

          <p>
            We connect wildlife conservation with the people and communities
            living alongside Uganda's protected forests.
          </p>

          <div className="work-hero__actions">
            <Link
              to="/get-involved"
              className="work-btn work-btn--light"
            >
              Get Involved
              <FiArrowUpRight />
            </Link>

            <a href="#focus" className="work-text-link">
              Explore our work
              <FiArrowRight />
            </a>
          </div>
        </div>

        <div className="work-hero__location">
          <FiGlobe />
          <span>Bwindi · Kibale · Uganda</span>
        </div>

        <div className="work-hero__scroll">
          <span>Scroll to explore</span>
          <div />
        </div>
      </section>

      {/* INTRO */}
      <section className="work-intro" id="focus">
        <div className="work-container work-intro__grid">

          <div className="work-section-label">
            <span>01</span>
            Our approach
          </div>

          <div className="work-intro__content">
            <h2>
              Protecting nature means
              <em> supporting people.</em>
            </h2>

            <p className="work-intro__lead">
              Project Gorilla takes a community-centred approach to
              conservation. We believe protected areas cannot thrive in
              isolation from the people who live around them.
            </p>

            <p>
              Communities near Uganda's forests often experience the costs of
              conservation first-hand. Crop destruction, livestock losses,
              damaged gardens and limited economic opportunities can create
              difficult relationships between people, wildlife and protected
              areas.
            </p>

            <p>
              Our work is designed to create practical opportunities for
              communities to participate in conservation while building more
              resilient livelihoods.
            </p>
          </div>
        </div>
      </section>

      {/* WORK AREAS */}
      <section className="work-areas">
        <div className="work-container">

          <div className="work-section-heading">
            <div>
              <span className="work-kicker">What we do</span>

              <h2>
                Four areas of
                <em> action.</em>
              </h2>
            </div>

            <p>
              Our programs bring conservation, community development,
              education and responsible tourism together.
            </p>
          </div>

          <div className="work-areas__grid">
            {workAreas.map((area) => {
              const Icon = area.icon;

              return (
                <article className="work-card" key={area.number}>

                  <div className="work-card__top">
                    <span>{area.number}</span>

                    <div className="work-card__icon">
                      <Icon />
                    </div>
                  </div>

                  <h3>{area.title}</h3>

                  <p>{area.text}</p>

                  <ul>
                    {area.points.map((point) => (
                      <li key={point}>
                        <span />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="work-card__line" />

                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BWINDI */}
      <section className="work-place work-place--bwindi">

        <div
          className="work-place__image"
          style={{ backgroundImage: `url(${workBwindiImage})` }}
        />

        <div className="work-container work-place__grid">

          <div className="work-place__content">

            <div className="work-place__eyebrow">
              <span>02</span>
              Bwindi Impenetrable
            </div>

            <h2>
              Forest.
              <br />
              Community.
              <br />
              <em>Future.</em>
            </h2>

            <p>
              Around Bwindi Impenetrable National Park, conservation is closely
              connected to the lives and livelihoods of communities living
              beside the forest.
            </p>

            <p>
              Project Gorilla supports approaches that create opportunities
              for local people to participate in conservation and benefit from
              responsible tourism.
            </p>

            <div className="work-place__highlights">

              <div>
                <strong>01</strong>
                <span>Batwa community development</span>
              </div>

              <div>
                <strong>02</strong>
                <span>Community-based tourism</span>
              </div>

              <div>
                <strong>03</strong>
                <span>Sustainable livelihoods</span>
              </div>

            </div>

            <Link to="/impact" className="work-place__link">
              Explore our impact
              <FiArrowUpRight />
            </Link>

          </div>
        </div>

        <div className="work-place__caption">
          <span>BWINDI</span>
          <p>Where conservation meets community</p>
        </div>

      </section>

      {/* KIBALE */}
      <section className="work-place work-place--kibale">

        <div
          className="work-place__image"
          style={{ backgroundImage: `url(${workKibaleImage})` }}
        />

        <div className="work-container work-place__grid">

          <div className="work-place__content">

            <div className="work-place__eyebrow">
              <span>03</span>
              Kibale National Park
            </div>

            <h2>
              Growing
              <br />
              a culture of
              <br />
              <em>conservation.</em>
            </h2>

            <p>
              Communities and schools around Kibale experience daily
              interactions with wildlife, including crop raids and damage to
              school gardens.
            </p>

            <p>
              Our work focuses on conservation education, youth engagement and
              practical approaches that can help communities live more
              peacefully alongside wildlife.
            </p>

            <div className="work-place__highlights">

              <div>
                <strong>01</strong>
                <span>School conservation education</span>
              </div>

              <div>
                <strong>02</strong>
                <span>Youth conservation leadership</span>
              </div>

              <div>
                <strong>03</strong>
                <span>Human-wildlife conflict awareness</span>
              </div>

            </div>

            <Link to="/get-involved" className="work-place__link">
              Support this work
              <FiArrowUpRight />
            </Link>

          </div>
        </div>

        <div className="work-place__caption">
          <span>KIBALE</span>
          <p>Investing in the next generation</p>
        </div>

      </section>

      {/* COMMUNITY */}
      <section className="community-section">

        <div className="work-container community-section__grid">

          <div className="community-section__visual">

            <div
              className="community-image community-image--one"
              style={{
                backgroundImage: `url(${communityOneImage})`,
              }}
            />

            <div
              className="community-image community-image--two"
              style={{
                backgroundImage: `url(${communityTwoImage})`,
              }}
            />

            <div className="community-badge">
              <FiHeart />
              <span>People at the heart of conservation</span>
            </div>

          </div>

          <div className="community-section__content">

            <span className="work-kicker">
              Community first
            </span>

            <h2>
              Conservation should create
              <em> opportunity.</em>
            </h2>

            <p className="community-section__lead">
              The long-term protection of Uganda's natural heritage depends on
              communities having meaningful reasons to protect it.
            </p>

            <p>
              We therefore support pathways that can strengthen household
              resilience, expand sustainable economic opportunities and create
              greater participation in conservation and tourism.
            </p>

            <div className="community-stats">

              <div>
                <strong>01</strong>
                <span>Livelihoods</span>
                <p>
                  Creating sustainable economic opportunities.
                </p>
              </div>

              <div>
                <strong>02</strong>
                <span>Participation</span>
                <p>
                  Giving communities a stronger voice in conservation.
                </p>
              </div>

              <div>
                <strong>03</strong>
                <span>Ownership</span>
                <p>
                  Building local responsibility for natural heritage.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="education-section">

        <div
          className="education-section__image"
          style={{
            backgroundImage: `url(${workEducationImage})`,
          }}
        />

        <div className="work-container education-section__content">

          <span className="work-kicker work-kicker--light">
            The next generation
          </span>

          <h2>
            Teach today.
            <br />
            <em>Protect tomorrow.</em>
          </h2>

          <p>
            Conservation education helps young people understand the
            ecosystems around them and become active stewards of their
            communities and environment.
          </p>

          <Link
            to="/gorilla-run"
            className="work-btn work-btn--light"
          >
            Discover Gorilla Run
            <FiArrowUpRight />
          </Link>

        </div>
      </section>

      {/* CTA */}
      <section className="work-final-cta">

        <div className="work-container">

          <div className="work-final-cta__inner">

            <div>
              <span className="work-kicker">
                Be part of the movement
              </span>

              <h2>
                The work continues
                <em> with you.</em>
              </h2>

              <p>
                Whether you are a conservation partner, business, school,
                traveller or individual, there is a place for you in the
                Project Gorilla movement.
              </p>
            </div>

            <Link
              to="/get-involved"
              className="work-final-cta__button"
            >
              Get involved
              <FiArrowRight />
            </Link>

          </div>
        </div>
      </section>

    </div>
  );
}

export default OurWork;