import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FiArrowUpRight,
  FiArrowRight,
  FiArrowLeft,
  FiHeart,
  FiUsers,
  FiBookOpen,
  FiShield,
} from "react-icons/fi";

import "./Home.css";

// ============================================================
// LOCAL IMAGES
// All images are stored inside src/assets/
// ============================================================

import hero1 from "../assets/hero-1.jpg";
import hero2 from "../assets/hero-2.jpg";
import hero3 from "../assets/hero-3.jpg";
import hero4 from "../assets/hero-4.jpg";
import hero5 from "../assets/hero-5.jpg";

import bwindiImage from "../assets/bwindi.jpg";
import kibaleImage from "../assets/kibale.jpg";
import gorillaRunImage from "../assets/gorilla-run.jpg";
import educationImage from "../assets/education.jpg";

// ============================================================
// HERO SLIDES
// ============================================================

const heroSlides = [
  {
    image: hero1,
    eyebrow: "PROJECT GORILLA",
    title: "Protecting Wildlife.",
    accent: "Empowering Communities.",
    description:
      "Building practical solutions for people and wildlife living alongside Uganda's protected forests.",
  },
  {
    image: hero2,
    eyebrow: "PEOPLE & CONSERVATION",
    title: "Conservation starts",
    accent: "with communities.",
    description:
      "Working alongside communities living near Uganda's protected forests to create sustainable opportunities.",
  },
  {
    image: hero3,
    eyebrow: "EDUCATION & FUTURE GENERATIONS",
    title: "Inspiring a generation",
    accent: "to protect nature.",
    description:
      "Supporting young people and schools to become active stewards of Uganda's extraordinary natural heritage.",
  },
  {
    image: hero4,
    eyebrow: "WILDLIFE & COEXISTENCE",
    title: "People and wildlife",
    accent: "can thrive together.",
    description:
      "Supporting practical approaches that reduce human-wildlife conflict and strengthen coexistence.",
  },
  {
    image: hero5,
    eyebrow: "THE GORILLA RUN",
    title: "Run for",
    accent: "something bigger.",
    description:
      "Bringing people together to raise awareness and support conservation and community development.",
  },
];

const Home = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  // ==========================================================
  // AUTOMATIC HERO SLIDER
  // ==========================================================

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) =>
        current === heroSlides.length - 1 ? 0 : current + 1
      );
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const goToPrevious = () => {
    setActiveSlide((current) =>
      current === 0 ? heroSlides.length - 1 : current - 1
    );
  };

  const goToNext = () => {
    setActiveSlide((current) =>
      current === heroSlides.length - 1 ? 0 : current + 1
    );
  };

  const currentSlide = heroSlides[activeSlide];

  return (
    <div className="home">

      {/* ======================================================
          HERO
      ====================================================== */}

      <section className="hero">

        {/* HERO IMAGES */}

        <div className="hero-slides">

          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`hero-slide ${
                index === activeSlide ? "hero-slide-active" : ""
              }`}
              style={{
                backgroundImage: `url(${slide.image})`,
              }}
            />
          ))}

        </div>

        <div className="hero-overlay" />

        <div className="hero-content container">

          <p className="hero-eyebrow">
            {currentSlide.eyebrow}
          </p>

          <h1>
            {currentSlide.title}
            <br />
            <span>{currentSlide.accent}</span>
          </h1>

          <p className="hero-description">
            {currentSlide.description}
          </p>

          <div className="hero-actions">

            <Link
              to="/our-work"
              className="btn btn-primary"
            >
              Explore Our Work
              <FiArrowUpRight />
            </Link>

            <Link
              to="/gorilla-run"
              className="btn btn-outline"
            >
              Discover Gorilla Run
              <FiArrowRight />
            </Link>

          </div>

        </div>


        {/* HERO CONTROLS */}

        <div className="hero-controls">

          <button
            type="button"
            className="hero-control"
            onClick={goToPrevious}
            aria-label="Previous slide"
          >
            <FiArrowLeft />
          </button>

          <div className="hero-progress">

            {heroSlides.map((_, index) => (
              <button
                type="button"
                key={index}
                className={`hero-progress-item ${
                  index === activeSlide ? "active" : ""
                }`}
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              >
                <span>
                  0{index + 1}
                </span>
              </button>
            ))}

          </div>

          <button
            type="button"
            className="hero-control"
            onClick={goToNext}
            aria-label="Next slide"
          >
            <FiArrowRight />
          </button>

        </div>


        {/* SCROLL */}

        <div className="hero-scroll">
          <span>Scroll to explore</span>
          <div className="scroll-line" />
        </div>

      </section>


      {/* ======================================================
          INTRO
      ====================================================== */}

      <section className="home-intro section">

        <div className="container intro-grid">

          <div className="section-label">
            <span>01</span>
            <span>THE CHALLENGE</span>
          </div>

          <div className="intro-content">

            <h2>
              Conservation cannot succeed
              <em> without people.</em>
            </h2>

            <p>
              Communities living beside Uganda's protected forests carry many
              of the costs of conservation. When wildlife moves beyond park
              boundaries in search of food and water, families can lose crops,
              livestock, property and income.
            </p>

            <p>
              Project Gorilla works to create practical solutions that protect
              wildlife while improving the lives of the people who share these
              landscapes.
            </p>

            <Link
              to="/about"
              className="text-link"
            >
              Our story
              <FiArrowUpRight />
            </Link>

          </div>

        </div>

      </section>


      {/* ======================================================
          OUR WORK
      ====================================================== */}

      <section className="work-section section">

        <div className="container">

          <div className="section-heading">

            <div>

              <span className="eyebrow">
                WHAT WE DO
              </span>

              <h2>
                Creating change where
                <br />
                people meet wildlife.
              </h2>

            </div>

            <p>
              Our work brings conservation, communities, education and
              sustainable livelihoods together.
            </p>

          </div>


          <div className="work-grid">

            {/* 01 */}

            <article className="work-card">

              <div className="work-icon">
                <FiShield />
              </div>

              <span>01</span>

              <h3>
                Human-Wildlife Conflict
              </h3>

              <p>
                Supporting practical and sustainable solutions that reduce
                conflict between communities and wildlife.
              </p>

              <Link to="/our-work">
                Explore
                <FiArrowUpRight />
              </Link>

            </article>


            {/* 02 */}

            <article className="work-card">

              <div className="work-icon">
                <FiUsers />
              </div>

              <span>02</span>

              <h3>
                Community Empowerment
              </h3>

              <p>
                Creating sustainable economic opportunities for communities
                living alongside Uganda's protected areas.
              </p>

              <Link to="/our-work">
                Explore
                <FiArrowUpRight />
              </Link>

            </article>


            {/* 03 */}

            <article className="work-card">

              <div className="work-icon">
                <FiHeart />
              </div>

              <span>03</span>

              <h3>
                Batwa Communities
              </h3>

              <p>
                Supporting livelihoods, cultural tourism and community
                participation around Bwindi.
              </p>

              <Link to="/our-work">
                Explore
                <FiArrowUpRight />
              </Link>

            </article>


            {/* 04 */}

            <article className="work-card">

              <div className="work-icon">
                <FiBookOpen />
              </div>

              <span>04</span>

              <h3>
                Conservation Education
              </h3>

              <p>
                Inspiring schools and young people to become future
                environmental leaders and conservation stewards.
              </p>

              <Link to="/our-work">
                Explore
                <FiArrowUpRight />
              </Link>

            </article>

          </div>

        </div>

      </section>


      {/* ======================================================
          BWINDI
      ====================================================== */}

      <section className="location-feature bwindi-feature">

        <div
          className="location-image"
          style={{
            backgroundImage: `url(${bwindiImage})`,
          }}
        >
          <div className="image-overlay" />
        </div>

        <div className="location-content">

          <span className="eyebrow">
            BWINDI IMPENETRABLE NATIONAL PARK
          </span>

          <h2>
            Conservation that reaches
            <em> beyond the forest.</em>
          </h2>

          <p>
            Around Bwindi, Project Gorilla works to strengthen livelihoods and
            create opportunities for communities, including Batwa people whose
            lives and heritage are deeply connected to the forest.
          </p>

          <Link
            to="/our-work"
            className="text-link light"
          >
            Discover our Bwindi work
            <FiArrowUpRight />
          </Link>

        </div>

      </section>


      {/* ======================================================
          KIBALE
      ====================================================== */}

      <section className="location-feature kibale-feature">

        <div className="location-content">

          <span className="eyebrow">
            KIBALE NATIONAL PARK
          </span>

          <h2>
            Building a safer future for
            <em> communities and wildlife.</em>
          </h2>

          <p>
            From school conservation clubs to community awareness and
            practical human-wildlife conflict solutions, we are working with
            forest-edge communities to build coexistence.
          </p>

          <Link
            to="/our-work"
            className="text-link"
          >
            Explore our Kibale work
            <FiArrowUpRight />
          </Link>

        </div>

        <div
          className="location-image"
          style={{
            backgroundImage: `url(${kibaleImage})`,
          }}
        >
          <div className="image-overlay" />
        </div>

      </section>


      {/* ======================================================
          CONSERVATION EDUCATION
      ====================================================== */}

      <section className="education-feature">

        <div
          className="education-image"
          style={{
            backgroundImage: `url(${educationImage})`,
          }}
        />

        <div className="education-overlay" />

        <div className="container education-content">

          <span className="eyebrow">
            EDUCATION & FUTURE GENERATIONS
          </span>

          <h2>
            Conservation starts
            <br />
            with <em>what we teach.</em>
          </h2>

          <p>
            Inspiring schools and young people to understand, value and
            protect the natural world around them.
          </p>

          <Link
            to="/our-work"
            className="text-link light"
          >
            Explore our education work
            <FiArrowUpRight />
          </Link>

        </div>

      </section>


      {/* ======================================================
          GORILLA RUN
      ====================================================== */}

      <section className="gorilla-run-home section">

        <div className="container">

          <div
            className="gorilla-run-card"
            style={{
              backgroundImage: `url(${gorillaRunImage})`,
            }}
          >

            <div className="gorilla-run-overlay" />

            <div className="gorilla-run-content">

              <span className="eyebrow">
                ANNUAL FUNDRAISING EVENT
              </span>

              <h2>
                Run for
                <br />
                <em>something bigger.</em>
              </h2>

              <p>
                The Gorilla Run brings together communities, schools,
                businesses, conservation partners and wildlife enthusiasts to
                raise awareness and support projects around Bwindi and Kibale.
              </p>

              <Link
                to="/gorilla-run"
                className="btn btn-light"
              >
                Discover Gorilla Run
                <FiArrowUpRight />
              </Link>

            </div>

          </div>

        </div>

      </section>


      {/* ======================================================
          FINAL CTA
      ====================================================== */}

      <section className="final-cta section">

        <div className="container">

          <span className="eyebrow">
            THE FUTURE WE BELIEVE IN
          </span>

          <h2>
            People and wildlife
            <br />
            can <em>thrive together.</em>
          </h2>

          <p>
            Join us in building lasting solutions for communities and
            protecting Uganda's extraordinary wildlife.
          </p>

          <Link
            to="/get-involved"
            className="btn btn-primary"
          >
            Get Involved
            <FiArrowUpRight />
          </Link>

        </div>

      </section>

    </div>
  );
};

export default Home;

