import React from "react";

import { Link } from "react-router-dom";

import {
  FiArrowUpRight,
  FiArrowRight,
  FiHeart,
  FiShield,
  FiUsers,
  FiGlobe,
} from "react-icons/fi";

import "./About.css";

// ============================================================
// LOCAL IMAGES
// All images are stored inside src/assets/
// ============================================================

import aboutHeroImage from "../assets/about-hero.jpg";
import challengeImage from "../assets/challenge.jpg";
import founderImage from "../assets/founder.jpg";
import bwindiImage from "../assets/bwindi.jpg";
import kibaleImage from "../assets/kibale.jpg";
import aboutCtaImage from "../assets/about-cta.jpg";

const About = () => {
  return (
    <div className="about-page">

      {/* =====================================================
          HERO
      ====================================================== */}

      <section
        className="about-hero"
        style={{
          backgroundImage: `url(${aboutHeroImage})`,
        }}
      >
        <div className="about-hero-bg" />
        <div className="about-hero-overlay" />

        <div className="container about-hero-inner">

          <div className="about-hero-copy">

            <div className="about-kicker">
              <span />
              ABOUT PROJECT GORILLA
            </div>

            <h1>
              Conservation
              <br />
              <em>with people</em>
              <br />
              at the centre.
            </h1>

            <p>
              A conservation initiative creating practical solutions
              for communities and wildlife living alongside Uganda's
              protected forests.
            </p>

          </div>

          <div className="about-hero-bottom">
            <span>BWINDI</span>
            <span>KIBALE</span>
            <span>UGANDA</span>
          </div>

        </div>
      </section>


      {/* =====================================================
          INTRO
      ====================================================== */}

      <section className="about-intro section">

        <div className="container about-intro-grid">

          <div className="about-section-label">
            <span>01</span>
            <small>OUR STORY</small>
          </div>

          <div className="about-intro-content">

            <h2>
              Protecting the forest
              <br />
              means supporting the
              <br />
              <em>people around it.</em>
            </h2>

            <p>
              Project Gorilla was created around a simple belief:
              conservation works best when the communities living
              closest to wildlife are active participants and
              beneficiaries.
            </p>

            <p>
              Across Uganda, protected forests provide critical
              habitat for wildlife and support ecosystems that
              communities depend on. But the relationship between
              people and wildlife can become difficult when animals
              leave protected areas and damage crops, threaten
              livelihoods or create safety concerns.
            </p>

            <p>
              Project Gorilla works at this intersection — developing
              community-focused conservation solutions that create
              better outcomes for both people and wildlife.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          THE CHALLENGE
      ====================================================== */}

      <section className="about-challenge">

        <div
          className="about-challenge-image"
          style={{
            backgroundImage: `url(${challengeImage})`,
          }}
        />

        <div className="about-challenge-content">

          <div className="about-kicker dark-kicker">
            <span />
            THE CHALLENGE
          </div>

          <h2>
            When wildlife
            <br />
            and people
            <br />
            <em>collide.</em>
          </h2>

          <p>
            Communities adjacent to protected areas often carry
            significant conservation costs.
          </p>

          <p>
            Wildlife searching for food and water can move into
            farmland and community spaces, resulting in crop
            destruction, livestock losses, property damage and
            safety concerns.
          </p>

          <p>
            Without practical solutions, these experiences can
            weaken support for conservation and increase pressure
            on protected forests.
          </p>

          <Link
            to="/our-work"
            className="arrow-link"
          >
            How we respond
            <FiArrowUpRight />
          </Link>

        </div>

      </section>


      {/* =====================================================
          MISSION / VISION
      ====================================================== */}

      <section className="mission section">

        <div className="container">

          <div className="mission-heading">

            <div className="about-kicker dark-kicker">
              <span />
              WHAT DRIVES US
            </div>

            <h2>
              A different approach
              <br />
              to <em>conservation.</em>
            </h2>

          </div>


          <div className="mission-grid">

            <div className="mission-card">

              <span className="mission-number">
                01
              </span>

              <div className="mission-icon">
                <FiHeart />
              </div>

              <h3>
                Our Mission
              </h3>

              <p>
                To reduce human-wildlife conflict, strengthen
                community livelihoods and promote conservation
                through practical, inclusive and sustainable
                solutions.
              </p>

            </div>


            <div className="mission-card">

              <span className="mission-number">
                02
              </span>

              <div className="mission-icon">
                <FiGlobe />
              </div>

              <h3>
                Our Vision
              </h3>

              <p>
                A future where communities living alongside Uganda's
                protected areas prosper while wildlife and
                ecosystems are protected for generations to come.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          THREE PILLARS
      ====================================================== */}

      <section className="pillars section">

        <div className="container">

          <div className="pillars-heading">

            <div className="about-kicker">
              <span />
              OUR APPROACH
            </div>

            <h2>
              Three priorities.
              <br />
              <em>One purpose.</em>
            </h2>

          </div>


          <div className="pillars-grid">

            <article className="pillar">

              <div className="pillar-number">
                01
              </div>

              <div className="pillar-icon">
                <FiShield />
              </div>

              <h3>
                Wildlife &
                <br />
                Conservation
              </h3>

              <p>
                Protecting wildlife and strengthening coexistence
                through practical conservation interventions and
                human-wildlife conflict solutions.
              </p>

            </article>


            <article className="pillar">

              <div className="pillar-number">
                02
              </div>

              <div className="pillar-icon">
                <FiUsers />
              </div>

              <h3>
                Communities &
                <br />
                Livelihoods
              </h3>

              <p>
                Supporting sustainable livelihoods and creating
                economic opportunities for communities living
                alongside protected areas.
              </p>

            </article>


            <article className="pillar">

              <div className="pillar-number">
                03
              </div>

              <div className="pillar-icon">
                <FiHeart />
              </div>

              <h3>
                Education &
                <br />
                Future Generations
              </h3>

              <p>
                Inspiring young people through conservation
                education, environmental clubs and youth leadership.
              </p>

            </article>

          </div>

        </div>

      </section>


      {/* =====================================================
          FOUNDER
      ====================================================== */}

      <section className="founder">

        <div
          className="founder-image"
          style={{
            backgroundImage: `url(${founderImage})`,
          }}
        />

        <div className="founder-content">

          <div className="about-kicker">
            <span />
            LEADERSHIP
          </div>

          <h2>
            Meet
            <br />
            <em>Ronnie.</em>
          </h2>

          <div className="founder-role">
            Founder & Conservationist
          </div>

          <p>
            Project Gorilla is led by Ronnie, a young conservationist
            and founder of Bwindi Trails Expeditions Ltd.
          </p>

          <p>
            His work is rooted in a belief that conservation should
            deliver tangible benefits to the people living closest
            to Uganda's protected areas.
          </p>

          <p>
            Through Project Gorilla, he is bringing together
            conservation organisations, local leaders, schools,
            government agencies, development partners and tourism
            stakeholders to create lasting solutions.
          </p>

        </div>

      </section>


      {/* =====================================================
          BWINDI / KIBALE
      ====================================================== */}

      <section className="landscapes section">

        <div className="container">

          <div className="landscapes-heading">

            <div className="about-kicker dark-kicker">
              <span />
              WHERE WE WORK
            </div>

            <h2>
              Two landscapes.
              <br />
              <em>Shared responsibility.</em>
            </h2>

          </div>


          <div className="landscape-grid">

            {/* BWINDI */}

            <Link
              to="/our-work"
              className="landscape-card bwindi-card"
              style={{
                backgroundImage: `url(${bwindiImage})`,
              }}
            >

              <div className="landscape-overlay" />

              <div className="landscape-content">

                <span>01</span>

                <h3>
                  Bwindi
                </h3>

                <p>
                  Supporting communities and Batwa livelihoods
                  around one of Uganda's most important forests.
                </p>

                <div>
                  Explore
                  <FiArrowUpRight />
                </div>

              </div>

            </Link>


            {/* KIBALE */}

            <Link
              to="/our-work"
              className="landscape-card kibale-card"
              style={{
                backgroundImage: `url(${kibaleImage})`,
              }}
            >

              <div className="landscape-overlay" />

              <div className="landscape-content">

                <span>02</span>

                <h3>
                  Kibale
                </h3>

                <p>
                  Working with forest-edge communities and schools
                  to promote coexistence and conservation.
                </p>

                <div>
                  Explore
                  <FiArrowUpRight />
                </div>

              </div>

            </Link>

          </div>

        </div>

      </section>


      {/* =====================================================
          PARTNERS
      ====================================================== */}

      <section className="about-partners section">

        <div className="container partners-content">

          <div className="about-kicker dark-kicker">
            <span />
            PARTNERSHIPS
          </div>

          <h2>
            Conservation is
            <br />
            a <em>shared responsibility.</em>
          </h2>

          <p>
            We welcome partnerships with conservation organisations,
            government agencies, educational institutions, corporate
            sponsors, tourism stakeholders, development partners and
            individuals who share our commitment to people and
            wildlife.
          </p>

          <Link
            to="/get-involved"
            className="button button-dark"
          >
            Work With Us
            <FiArrowRight />
          </Link>

        </div>

      </section>


      {/* =====================================================
          CTA
      ====================================================== */}

      <section
        className="about-cta"
        style={{
          backgroundImage: `url(${aboutCtaImage})`,
        }}
      >

        <div className="about-cta-overlay" />

        <div className="container about-cta-content">

          <div className="about-kicker">
            <span />
            JOIN THE MOVEMENT
          </div>

          <h2>
            Together, we can
            <br />
            create a future where
            <br />
            <em>both thrive.</em>
          </h2>

          <Link
            to="/get-involved"
            className="button button-primary"
          >
            Get Involved
            <FiArrowUpRight />
          </Link>

        </div>

      </section>

    </div>
  );
};

export default About;

