import React from "react";

import { Link } from "react-router-dom";

import {
  FiArrowRight,
  FiArrowUpRight,
  FiActivity,
  FiBookOpen,
  FiHeart,
  FiUsers,
  FiGlobe,
  FiShield,
  FiTrendingUp,
} from "react-icons/fi";

import "./Impact.css";

/* LOCAL IMAGES */
import impactHeroImage from "../assets/impact-hero.jpg";
import impactStatementImage from "../assets/impact-statement.jpg";
import impactBwindiImage from "../assets/impact-bwindi.jpg";
import impactKibaleImage from "../assets/impact-kibale.jpg";
import impactRunImage from "../assets/impact-run.jpg";
import impactFinalImage from "../assets/impact-final.jpg";

const impactPillars = [
  {
    number: "01",
    icon: FiShield,
    title: "Wildlife",
    label: "Protecting what cannot speak for itself",
    text: "Project Gorilla supports conservation approaches that protect wildlife while recognising the needs of the communities living alongside protected forests.",
  },
  {
    number: "02",
    icon: FiUsers,
    title: "People",
    label: "Conservation that creates opportunity",
    text: "We work toward sustainable livelihoods, community participation and practical solutions that help people see conservation as an opportunity rather than a burden.",
  },
  {
    number: "03",
    icon: FiBookOpen,
    title: "Future",
    label: "Changing the next generation",
    text: "Through schools, youth engagement and conservation education, we help build a generation that understands the value of Uganda's forests and wildlife.",
  },
];

const impactAreas = [
  {
    number: "01",
    title: "Community livelihoods",
    text: "Supporting vulnerable households and forest-edge communities with sustainable economic opportunities that can strengthen resilience and reduce pressure on natural resources.",
    icon: FiTrendingUp,
  },
  {
    number: "02",
    title: "Conservation education",
    text: "Creating opportunities for communities and young people to understand wildlife, forests and the importance of protecting the landscapes they call home.",
    icon: FiBookOpen,
  },
  {
    number: "03",
    title: "Human-wildlife coexistence",
    text: "Supporting practical and sustainable approaches to human-wildlife conflict so that communities can live more safely alongside the animals sharing their landscape.",
    icon: FiActivity,
  },
  {
    number: "04",
    title: "Community ownership",
    text: "Building participation and local leadership so conservation becomes something communities help shape, rather than something that happens around them.",
    icon: FiUsers,
  },
];

function Impact() {
  return (
    <div className="impact-page">

      {/* HERO */}
      <section
        className="impact-hero"
        style={{
          backgroundImage: `url(${impactHeroImage})`,
        }}
      >
        <div className="impact-hero__bg" />
        <div className="impact-hero__overlay" />

        <div className="impact-container impact-hero__content">
          <div className="impact-eyebrow">
            <span />
            Project Gorilla · Impact
          </div>

          <h1>
            Conservation
            <br />
            should be
            <br />
            <em>felt.</em>
          </h1>

          <p>
            Protecting wildlife matters. But lasting conservation also means
            improving the lives of the people who live closest to protected
            forests.
          </p>

          <div className="impact-hero__actions">
            <a
              href="#impact-story"
              className="impact-btn impact-btn--light"
            >
              Explore our impact
              <FiArrowRight />
            </a>

            <Link
              to="/get-involved"
              className="impact-btn impact-btn--outline"
            >
              Be part of it
              <FiArrowUpRight />
            </Link>
          </div>
        </div>

        <div className="impact-hero__bottom">
          <div>
            <span>01</span>
            <p>Wildlife</p>
          </div>

          <div>
            <span>02</span>
            <p>Communities</p>
          </div>

          <div>
            <span>03</span>
            <p>Future</p>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section
        className="impact-intro"
        id="impact-story"
      >
        <div className="impact-container impact-intro__grid">
          <div className="impact-section-number">
            <span>01</span>
            The bigger picture
          </div>

          <div className="impact-intro__content">
            <span className="impact-kicker">
              Conservation with purpose
            </span>

            <h2>
              Protecting
              <br />
              nature starts
              <br />
              with <em>people.</em>
            </h2>

            <p className="impact-intro__lead">
              The future of Uganda's protected forests depends on more than
              protecting boundaries. It depends on building relationships
              between wildlife, communities and the people responsible for
              their shared future.
            </p>

            <p>
              Project Gorilla works at this intersection. Our approach connects
              conservation education, community livelihoods, responsible
              tourism and practical human-wildlife conflict solutions.
            </p>

            <p>
              The goal is simple: create conditions where protecting wildlife
              and improving community wellbeing become mutually reinforcing
              goals.
            </p>
          </div>
        </div>
      </section>

      {/* THREE PILLARS */}
      <section className="impact-pillars">
        <div className="impact-container">

          <div className="impact-section-heading">
            <div>
              <span className="impact-kicker">
                Our impact framework
              </span>

              <h2>
                Three priorities.
                <br />
                <em>One shared future.</em>
              </h2>
            </div>

            <p>
              Every part of Project Gorilla is connected by the belief that
              conservation works best when wildlife protection and human
              wellbeing move forward together.
            </p>
          </div>

          <div className="impact-pillars__grid">
            {impactPillars.map((pillar) => {
              const Icon = pillar.icon;

              return (
                <article
                  className="impact-pillar"
                  key={pillar.number}
                >
                  <div className="impact-pillar__top">
                    <span>{pillar.number}</span>

                    <div className="impact-pillar__icon">
                      <Icon />
                    </div>
                  </div>

                  <span className="impact-pillar__label">
                    {pillar.label}
                  </span>

                  <h3>{pillar.title}</h3>

                  <p>{pillar.text}</p>

                  <div className="impact-pillar__line" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* STATEMENT IMAGE */}
      <section
        className="impact-statement"
        style={{
          backgroundImage: `url(${impactStatementImage})`,
        }}
      >
        <div className="impact-statement__bg" />
        <div className="impact-statement__overlay" />

        <div className="impact-container impact-statement__content">
          <span>Our belief</span>

          <h2>
            When people
            <br />
            benefit from
            <br />
            conservation,
            <br />
            <em>conservation grows.</em>
          </h2>

          <p>
            Stronger communities can become stronger partners in protecting
            the landscapes and wildlife they live alongside.
          </p>
        </div>

        <div className="impact-statement__number">
          02
        </div>
      </section>

      {/* IMPACT AREAS */}
      <section className="impact-areas">
        <div className="impact-container">

          <div className="impact-section-heading impact-section-heading--areas">
            <div>
              <span className="impact-kicker">
                Where change happens
              </span>

              <h2>
                From intention
                <br />
                to <em>action.</em>
              </h2>
            </div>

            <p>
              Our work focuses on practical areas where conservation,
              livelihoods and education can reinforce one another.
            </p>
          </div>

          <div className="impact-areas__grid">
            {impactAreas.map((area) => {
              const Icon = area.icon;

              return (
                <article
                  className="impact-area"
                  key={area.number}
                >
                  <div className="impact-area__number">
                    {area.number}
                  </div>

                  <div className="impact-area__icon">
                    <Icon />
                  </div>

                  <h3>{area.title}</h3>

                  <p>{area.text}</p>

                  <div className="impact-area__arrow">
                    <FiArrowUpRight />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BWINDI */}
      <section className="impact-landscape impact-landscape--bwindi">
        <div
          className="impact-landscape__image"
          style={{
            backgroundImage: `url(${impactBwindiImage})`,
          }}
        />

        <div className="impact-landscape__content">
          <span className="impact-landscape__number">
            03
          </span>

          <span className="impact-kicker impact-kicker--light">
            Bwindi Impenetrable National Park
          </span>

          <h2>
            People living
            <br />
            beside the
            <br />
            <em>forest.</em>
          </h2>

          <p>
            Around Bwindi, Project Gorilla focuses on the relationship between
            conservation and the communities whose lives are deeply connected
            to the forest.
          </p>

          <p>
            This includes supporting Batwa communities, creating sustainable
            livelihood opportunities, strengthening community participation
            and promoting responsible tourism that recognises local people as
            important partners in conservation.
          </p>

          <Link
            to="/our-work"
            className="impact-landscape__link"
          >
            Explore our work
            <FiArrowUpRight />
          </Link>
        </div>
      </section>

      {/* KIBALE */}
      <section className="impact-landscape impact-landscape--kibale">

        <div className="impact-landscape__content">
          <span className="impact-landscape__number">
            04
          </span>

          <span className="impact-kicker">
            Kibale National Park
          </span>

          <h2>
            Helping
            <br />
            communities
            <br />
            <em>coexist.</em>
          </h2>

          <p>
            Around Kibale, wildlife can move beyond protected boundaries and
            into farms, gardens and community spaces.
          </p>

          <p>
            Project Gorilla supports conservation education and practical
            approaches to human-wildlife conflict, with particular attention
            to schools and communities affected by crop raids, damaged gardens
            and concerns around safety.
          </p>

          <Link
            to="/our-work"
            className="impact-landscape__link impact-landscape__link--dark"
          >
            Discover the approach
            <FiArrowUpRight />
          </Link>
        </div>

        <div
          className="impact-landscape__image"
          style={{
            backgroundImage: `url(${impactKibaleImage})`,
          }}
        />
      </section>

      {/* GORILLA RUN CONNECTION */}
      <section
        className="impact-run"
        style={{
          backgroundImage: `url(${impactRunImage})`,
        }}
      >
        <div className="impact-run__bg" />
        <div className="impact-run__overlay" />

        <div className="impact-container impact-run__content">
          <span className="impact-kicker impact-kicker--light">
            Movement creates momentum
          </span>

          <h2>
            Run for the wild.
            <br />
            <em>Give back.</em>
          </h2>

          <p>
            Gorilla Run turns participation into a platform for conservation
            awareness, community support and fundraising. It brings together
            people who want to do more than watch from the sidelines.
          </p>

          <div className="impact-run__features">
            <div>
              <FiActivity />
              <span>Participate</span>
            </div>

            <div>
              <FiUsers />
              <span>Connect</span>
            </div>

            <div>
              <FiHeart />
              <span>Support</span>
            </div>

            <div>
              <FiGlobe />
              <span>Protect</span>
            </div>
          </div>

          <Link
            to="/gorilla-run"
            className="impact-btn impact-btn--light"
          >
            Discover Gorilla Run
            <FiArrowRight />
          </Link>
        </div>
      </section>

      {/* IMPACT PRINCIPLE */}
      <section className="impact-principle">
        <div className="impact-container impact-principle__grid">

          <div className="impact-principle__visual">
            <div className="impact-principle__circle">
              <span>Wildlife</span>
              <span>People</span>
              <span>Future</span>
            </div>

            <div className="impact-principle__center">
              <FiGlobe />
              <span>
                One
                <br />
                future
              </span>
            </div>
          </div>

          <div className="impact-principle__content">
            <span className="impact-kicker">
              The Project Gorilla principle
            </span>

            <h2>
              Impact is not
              <br />
              a number.
              <br />
              It's a <em>relationship.</em>
            </h2>

            <p>
              Real conservation is built over time. It grows through trust,
              participation, education and opportunities that make protecting
              nature meaningful to the people who live closest to it.
            </p>

            <p>
              That is the kind of impact Project Gorilla is working to build:
              practical, community-centred and designed for the long term.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section
        className="impact-final"
        style={{
          backgroundImage: `url(${impactFinalImage})`,
        }}
      >
        <div className="impact-final__bg" />
        <div className="impact-final__overlay" />

        <div className="impact-container impact-final__content">
          <span className="impact-kicker impact-kicker--light">
            The next chapter
          </span>

          <h2>
            Help create a
            <br />
            future where
            <br />
            people and wildlife
            <br />
            <em>thrive together.</em>
          </h2>

          <p>
            Whether you run, sponsor, partner, volunteer or support the work,
            your contribution can become part of something larger.
          </p>

          <div className="impact-final__actions">
            <Link
              to="/get-involved"
              className="impact-btn impact-btn--light"
            >
              Get involved
              <FiArrowRight />
            </Link>

            <Link
              to="/our-work"
              className="impact-btn impact-btn--outline"
            >
              Explore our work
              <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </section>

      {/* BOTTOM NAV */}
      <section className="impact-bottom">
        <div className="impact-container impact-bottom__inner">
          <p>
            Want to see how the work happens?
          </p>

          <Link to="/our-work">
            Explore Project Gorilla
            <FiArrowUpRight />
          </Link>
        </div>
      </section>

    </div>
  );
}

export default Impact;