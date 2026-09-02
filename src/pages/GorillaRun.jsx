import React from "react";

import { Link } from "react-router-dom";

import {
  FiArrowDown,
  FiArrowRight,
  FiArrowUpRight,
  FiCalendar,
  FiHeart,
  FiMapPin,
  FiUsers,
  FiActivity,
  FiGlobe,
} from "react-icons/fi";

import "./GorillaRun.css";

/* LOCAL IMAGES */
import runHeroImage from "../assets/run-hero.jpg";
import runStatementImage from "../assets/run-statement.jpg";
import runImpactMainImage from "../assets/run-impact-main.jpg";
import runImpactSmallImage from "../assets/run-impact-small.jpg";
import runOneImage from "../assets/run-one.jpg";
import runTwoImage from "../assets/run-two.jpg";
import runThreeImage from "../assets/run-three.jpg";
import runFinalImage from "../assets/run-final.jpg";

const eventPillars = [
  {
    number: "01",
    icon: FiHeart,
    title: "Raise Awareness",
    text: "Bring conservation closer to people through an experience that connects communities, visitors and supporters with Uganda's wildlife.",
  },
  {
    number: "02",
    icon: FiUsers,
    title: "Support Communities",
    text: "Help create opportunities for communities living alongside protected areas, including Batwa communities around Bwindi.",
  },
  {
    number: "03",
    icon: FiGlobe,
    title: "Protect Nature",
    text: "Support conservation education, environmental restoration and practical responses to human-wildlife conflict.",
  },
];

function GorillaRun() {
  return (
    <div className="gorilla-run-page">

      {/* HERO */}
      <section
        className="gorilla-run-hero"
        style={{
          backgroundImage: `url(${runHeroImage})`,
        }}
      >
        <div className="gorilla-run-hero__bg" />
        <div className="gorilla-run-hero__overlay" />

        <div className="gorilla-run-container gorilla-run-hero__content">

          <div className="gorilla-run-eyebrow">
            <span />
            Project Gorilla presents
          </div>

          <h1>
            Run for
            <br />
            <em>the wild.</em>
          </h1>

          <p>
            An annual movement bringing people together to raise awareness,
            support communities and protect Uganda's natural heritage.
          </p>

          <div className="gorilla-run-hero__actions">

            <a
              href="#event"
              className="gorilla-run-btn gorilla-run-btn--light"
            >
              Discover the run
              <FiArrowDown />
            </a>

            <Link
              to="/get-involved"
              className="gorilla-run-btn gorilla-run-btn--outline"
            >
              Join the movement
              <FiArrowUpRight />
            </Link>

          </div>
        </div>

        <div className="gorilla-run-hero__bottom">

          <div>
            <FiMapPin />
            <span>Uganda · East Africa</span>
          </div>

          <div>
            <FiActivity />
            <span>Conservation · Community · Action</span>
          </div>

        </div>
      </section>

      {/* INTRO */}
      <section className="gorilla-run-intro" id="event">

        <div className="gorilla-run-container gorilla-run-intro__grid">

          <div className="gorilla-run-label">
            <span>01</span>
            The movement
          </div>

          <div className="gorilla-run-intro__content">

            <span className="gorilla-run-kicker">
              More than a run
            </span>

            <h2>
              Every step
              <br />
              carries a
              <br />
              <em>purpose.</em>
            </h2>

            <p className="gorilla-run-intro__lead">
              Gorilla Run is an annual fundraising and conservation awareness
              event created to bring people together around a shared
              responsibility: protecting wildlife while creating better
              opportunities for the communities living alongside it.
            </p>

            <p>
              Conservation partners, tourists, local communities, schools,
              businesses, wildlife enthusiasts and individuals can come
              together through one experience that turns participation into
              purpose.
            </p>

            <p>
              Funds raised through the initiative can support community
              development around Bwindi, conservation education and schools
              around Kibale, sustainable livelihoods, environmental restoration
              and practical human-wildlife conflict interventions.
            </p>

          </div>
        </div>
      </section>

      {/* STATEMENT IMAGE */}
      <section
        className="gorilla-run-statement"
        style={{
          backgroundImage: `url(${runStatementImage})`,
        }}
      >
        <div className="gorilla-run-statement__bg" />

        <div className="gorilla-run-container gorilla-run-statement__content">

          <span>One movement.</span>

          <h2>
            For the forest.
            <br />
            For communities.
            <br />
            <em>For the future.</em>
          </h2>

        </div>

        <div className="gorilla-run-statement__number">
          02
        </div>
      </section>

      {/* THREE PILLARS */}
      <section className="gorilla-run-pillars">

        <div className="gorilla-run-container">

          <div className="gorilla-run-section-heading">

            <div>

              <span className="gorilla-run-kicker">
                Why we run
              </span>

              <h2>
                Movement with
                <em> meaning.</em>
              </h2>

            </div>

            <p>
              The Gorilla Run connects participation with tangible
              conservation and community priorities.
            </p>

          </div>

          <div className="gorilla-run-pillars__grid">

            {eventPillars.map((pillar) => {

              const Icon = pillar.icon;

              return (
                <article
                  className="gorilla-run-pillar"
                  key={pillar.number}
                >

                  <div className="gorilla-run-pillar__top">

                    <span>{pillar.number}</span>

                    <div className="gorilla-run-pillar__icon">
                      <Icon />
                    </div>

                  </div>

                  <h3>{pillar.title}</h3>

                  <p>{pillar.text}</p>

                  <div className="gorilla-run-pillar__line" />

                </article>
              );
            })}

          </div>
        </div>
      </section>

      {/* WHERE IMPACT GOES */}
      <section className="gorilla-run-impact">

        <div className="gorilla-run-container gorilla-run-impact__grid">

          <div className="gorilla-run-impact__image">

            <div
              className="gorilla-run-impact__image-main"
              style={{
                backgroundImage: `url(${runImpactMainImage})`,
              }}
            />

            <div
              className="gorilla-run-impact__image-small"
              style={{
                backgroundImage: `url(${runImpactSmallImage})`,
              }}
            />

            <div className="gorilla-run-impact__tag">

              <span>03</span>

              Where your support goes

            </div>

          </div>

          <div className="gorilla-run-impact__content">

            <span className="gorilla-run-kicker">
              Turning participation into impact
            </span>

            <h2>
              Your run can
              <em> reach further.</em>
            </h2>

            <p className="gorilla-run-impact__lead">
              Every contribution can help strengthen the relationship between
              people, wildlife and the protected landscapes they share.
            </p>

            <div className="gorilla-run-impact__list">

              <div>
                <span>01</span>

                <div>
                  <strong>Batwa development</strong>

                  <p>
                    Supporting sustainable opportunities for communities
                    around Bwindi.
                  </p>
                </div>
              </div>

              <div>
                <span>02</span>

                <div>
                  <strong>Conservation education</strong>

                  <p>
                    Supporting schools, conservation clubs and environmental
                    awareness around Kibale.
                  </p>
                </div>
              </div>

              <div>
                <span>03</span>

                <div>
                  <strong>Livelihoods</strong>

                  <p>
                    Helping vulnerable households explore sustainable economic
                    alternatives.
                  </p>
                </div>
              </div>

              <div>
                <span>04</span>

                <div>
                  <strong>Human-wildlife coexistence</strong>

                  <p>
                    Supporting practical approaches to reducing conflict
                    around protected areas.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* EVENT EXPERIENCE */}
      <section className="gorilla-run-experience">

        <div className="gorilla-run-container">

          <div className="gorilla-run-experience__header">

            <div>

              <span className="gorilla-run-kicker">
                The experience
              </span>

              <h2>
                Come for the
                <em> run.</em>
                <br />
                Stay for the
                <em> cause.</em>
              </h2>

            </div>

            <p>
              Gorilla Run is designed to bring together people from different
              backgrounds around a common conservation purpose.
            </p>

          </div>

          <div className="gorilla-run-experience__cards">

            <div className="gorilla-run-experience__card">

              <div
                className="gorilla-run-experience__card-image image-one"
                style={{
                  backgroundImage: `url(${runOneImage})`,
                }}
              />

              <div className="gorilla-run-experience__card-content">

                <span>01</span>

                <h3>Run</h3>

                <p>
                  Take part in an energetic experience built around
                  conservation awareness and collective action.
                </p>

              </div>

            </div>

            <div className="gorilla-run-experience__card">

              <div
                className="gorilla-run-experience__card-image image-two"
                style={{
                  backgroundImage: `url(${runTwoImage})`,
                }}
              />

              <div className="gorilla-run-experience__card-content">

                <span>02</span>

                <h3>Connect</h3>

                <p>
                  Meet communities, conservation partners, schools, businesses
                  and people who share a passion for nature.
                </p>

              </div>

            </div>

            <div className="gorilla-run-experience__card">

              <div
                className="gorilla-run-experience__card-image image-three"
                style={{
                  backgroundImage: `url(${runThreeImage})`,
                }}
              />

              <div className="gorilla-run-experience__card-content">

                <span>03</span>

                <h3>Give</h3>

                <p>
                  Turn your participation into support for conservation,
                  education and sustainable community development.
                </p>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* EVENT DETAILS */}
      <section className="gorilla-run-details">

        <div className="gorilla-run-container">

          <div className="gorilla-run-details__box">

            <div className="gorilla-run-details__intro">

              <span className="gorilla-run-kicker">
                Event information
              </span>

              <h2>
                The next
                <em> chapter.</em>
              </h2>

              <p>
                Event dates, registration details and participation information
                will be announced by Project Gorilla as preparations for the
                next Gorilla Run are confirmed.
              </p>

            </div>

            <div className="gorilla-run-details__items">

              <div>
                <FiCalendar />

                <span>
                  <small>Date</small>
                  To be announced
                </span>
              </div>

              <div>
                <FiMapPin />

                <span>
                  <small>Location</small>
                  Uganda
                </span>
              </div>

              <div>
                <FiUsers />

                <span>
                  <small>Participation</small>
                  Open to supporters
                </span>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section
        className="gorilla-run-final"
        style={{
          backgroundImage: `url(${runFinalImage})`,
        }}
      >

        <div className="gorilla-run-final__bg" />

        <div className="gorilla-run-container gorilla-run-final__content">

          <span className="gorilla-run-kicker gorilla-run-kicker--light">
            Be part of the story
          </span>

          <h2>
            Run with
            <br />
            <em>purpose.</em>
          </h2>

          <p>
            Join a growing movement working toward a future where people and
            wildlife can thrive side by side.
          </p>

          <div className="gorilla-run-final__actions">

            <Link
              to="/get-involved"
              className="gorilla-run-btn gorilla-run-btn--light"
            >
              Get involved
              <FiArrowRight />
            </Link>

            <Link
              to="/our-work"
              className="gorilla-run-final__secondary"
            >
              Explore our work
              <FiArrowUpRight />
            </Link>

          </div>

        </div>
      </section>

    </div>
  );
}

export default GorillaRun;