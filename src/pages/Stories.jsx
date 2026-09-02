import React from "react";

import { Link } from "react-router-dom";

import {
  FiArrowRight,
  FiArrowUpRight,
  FiBookOpen,
  FiCamera,
  FiGlobe,
  FiHeart,
  FiMapPin,
  FiUsers,
} from "react-icons/fi";

import "./Stories.css";

/* =========================================================
   LOCAL IMAGES
========================================================= */

import storiesHeroImage from "../assets/stories-hero.jpg";
import storyFeaturedImage from "../assets/story-featured.jpg";
import storyOneImage from "../assets/story-1.jpg";
import storyTwoImage from "../assets/story-2.jpg";
import storyThreeImage from "../assets/story-3.jpg";
import storyFourImage from "../assets/story-4.jpg";
import storyFiveImage from "../assets/story-5.jpg";
import storySixImage from "../assets/story-6.jpg";
import storiesRunImage from "../assets/stories-run.jpg";
import storiesShareImage from "../assets/stories-share.jpg";
import storiesFinalImage from "../assets/stories-final.jpg";

/* =========================================================
   FEATURED STORY
========================================================= */

const featuredStory = {
  category: "Community · Bwindi",
  date: "Project Gorilla Journal",
  title: "When the forest becomes part of the future",
  excerpt:
    "Around Bwindi, conservation is inseparable from the lives of the people who live beside the forest. Sustainable opportunity, cultural knowledge and community participation can help shape a future where protecting nature also creates hope for people.",
  image: storyFeaturedImage,
};

/* =========================================================
   STORIES
========================================================= */

const stories = [
  {
    number: "01",
    category: "Community",
    location: "Bwindi",
    title: "People at the edge of the forest",
    text:
      "Conservation begins with listening to the communities whose lives are connected to protected landscapes.",
    image: storyOneImage,
    icon: FiUsers,
  },
  {
    number: "02",
    category: "Education",
    location: "Kibale",
    title: "A classroom beyond the classroom",
    text:
      "Conservation education gives young people the knowledge and confidence to become stewards of the environments around them.",
    image: storyTwoImage,
    icon: FiBookOpen,
  },
  {
    number: "03",
    category: "Coexistence",
    location: "Kibale",
    title: "Learning to share the landscape",
    text:
      "When wildlife moves beyond protected boundaries, communities need practical ways to reduce conflict and protect their livelihoods.",
    image: storyThreeImage,
    icon: FiGlobe,
  },
  {
    number: "04",
    category: "Culture",
    location: "Bwindi",
    title: "A living connection to the forest",
    text:
      "The cultural knowledge of communities connected to Bwindi is part of the wider story of conservation and responsible tourism.",
    image: storyFourImage,
    icon: FiHeart,
  },
  {
    number: "05",
    category: "Movement",
    location: "Uganda",
    title: "Why we run for the wild",
    text:
      "Gorilla Run brings people together around a shared purpose: raising awareness and supporting conservation and communities.",
    image: storyFiveImage,
    icon: FiCamera,
  },
  {
    number: "06",
    category: "Conservation",
    location: "Forest landscapes",
    title: "Beyond the park boundary",
    text:
      "The future of wildlife depends on what happens both inside protected areas and in the communities that surround them.",
    image: storySixImage,
    icon: FiMapPin,
  },
];

/* =========================================================
   CATEGORIES
========================================================= */

const categories = [
  "All stories",
  "Community",
  "Conservation",
  "Education",
  "Coexistence",
  "Gorilla Run",
];

/* =========================================================
   STORIES PAGE
========================================================= */

function Stories() {
  return (
    <div className="stories-page">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section
        className="stories-hero"
        style={{
          backgroundImage: `url(${storiesHeroImage})`,
        }}
      >
        <div className="stories-hero__bg" />
        <div className="stories-hero__overlay" />

        <div className="stories-container stories-hero__content">

          <div className="stories-eyebrow">
            <span />
            Project Gorilla · Journal
          </div>

          <h1>
            Stories from
            <br />
            the
            <br />
            <em>movement.</em>
          </h1>

          <p>
            Conservation is more than a programme. It is a collection of
            people, places, experiences and decisions that shape the future of
            wildlife and communities.
          </p>

          <div className="stories-hero__actions">

            <a
              href="#featured"
              className="stories-btn stories-btn--light"
            >
              Read the stories
              <FiArrowRight />
            </a>

            <Link
              to="/get-involved"
              className="stories-btn stories-btn--outline"
            >
              Join the movement
              <FiArrowUpRight />
            </Link>

          </div>
        </div>

        <div className="stories-hero__bottom">

          <div>
            <span>01</span>
            <p>People</p>
          </div>

          <div>
            <span>02</span>
            <p>Places</p>
          </div>

          <div>
            <span>03</span>
            <p>Purpose</p>
          </div>

        </div>
      </section>

      {/* =====================================================
          INTRO
      ===================================================== */}

      <section className="stories-intro">

        <div className="stories-container stories-intro__grid">

          <div className="stories-section-number">
            <span>01</span>
            The journal
          </div>

          <div className="stories-intro__content">

            <span className="stories-kicker">
              Voices from the field
            </span>

            <h2>
              Every landscape
              <br />
              has a story.
              <br />
              <em>Every person does too.</em>
            </h2>

            <p className="stories-intro__lead">
              Project Gorilla works across the relationship between wildlife,
              communities and conservation. Our stories help make that
              relationship visible.
            </p>

            <p>
              From Bwindi to Kibale, from classrooms to forest edges, these are
              the places and ideas that shape the work.
            </p>

          </div>

        </div>

      </section>

      {/* =====================================================
          FEATURED STORY
      ===================================================== */}

      <section
        className="stories-featured"
        id="featured"
      >

        <div className="stories-container">

          <div className="stories-section-heading">

            <div>
              <span className="stories-kicker">
                Featured story
              </span>

              <h2>
                From the
                <br />
                <em>field.</em>
              </h2>
            </div>

            <p>
              A closer look at the people, landscapes and conservation
              challenges that sit at the heart of Project Gorilla.
            </p>

          </div>

          <article className="stories-featured__card">

            <div className="stories-featured__image">

              <img
                src={featuredStory.image}
                alt="Forest landscape around Bwindi"
                loading="lazy"
              />

              <div className="stories-featured__image-label">
                <span>Featured</span>
              </div>

            </div>

            <div className="stories-featured__content">

              <div className="stories-featured__meta">
                <span>{featuredStory.category}</span>
                <span>{featuredStory.date}</span>
              </div>

              <h3>
                {featuredStory.title}
              </h3>

              <p>
                {featuredStory.excerpt}
              </p>

              <button
                type="button"
                className="stories-read-link"
                onClick={() =>
                  document
                    .getElementById("story-grid")
                    ?.scrollIntoView({
                      behavior: "smooth",
                    })
                }
              >
                Explore more stories
                <FiArrowUpRight />
              </button>

              <div className="stories-featured__footer">
                <span>
                  Project Gorilla
                </span>

                <span>
                  Bwindi · Uganda
                </span>
              </div>

            </div>

          </article>

        </div>

      </section>

      {/* =====================================================
          CATEGORY BAR
      ===================================================== */}

      <section className="stories-category">

        <div className="stories-container">

          <div className="stories-category__inner">

            <span className="stories-category__label">
              Explore
            </span>

            <div className="stories-category__list">

              {categories.map((category, index) => (

                <button
                  type="button"
                  key={category}
                  className={
                    index === 0
                      ? "stories-category__item stories-category__item--active"
                      : "stories-category__item"
                  }
                >
                  {category}
                </button>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          STORY GRID
      ===================================================== */}

      <section
        className="stories-grid-section"
        id="story-grid"
      >

        <div className="stories-container">

          <div className="stories-grid-section__header">

            <div>

              <span className="stories-kicker">
                The journal
              </span>

              <h2>
                People.
                <br />
                Places.
                <br />
                <em>Perspective.</em>
              </h2>

            </div>

            <p>
              Explore stories that reveal the human side of conservation and
              the landscapes Project Gorilla is working to protect.
            </p>

          </div>

          <div className="stories-grid">

            {stories.map((story) => {

              const Icon = story.icon;

              return (
                <article
                  className="story-card"
                  key={story.number}
                >

                  <div className="story-card__image">

                    <img
                      src={story.image}
                      alt={story.title}
                      loading="lazy"
                    />

                    <div className="story-card__number">
                      {story.number}
                    </div>

                    <div className="story-card__icon">
                      <Icon />
                    </div>

                  </div>

                  <div className="story-card__content">

                    <div className="story-card__meta">

                      <span>
                        {story.category}
                      </span>

                      <span>
                        {story.location}
                      </span>

                    </div>

                    <h3>
                      {story.title}
                    </h3>

                    <p>
                      {story.text}
                    </p>

                    <button
                      type="button"
                      className="story-card__link"
                    >
                      Read story
                      <FiArrowUpRight />
                    </button>

                  </div>

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* =====================================================
          EDITORIAL STATEMENT
      ===================================================== */}

      <section
        className="stories-statement"
        style={{
          backgroundImage: `url(${storiesHeroImage})`,
        }}
      >

        <div className="stories-statement__bg" />
        <div className="stories-statement__overlay" />

        <div className="stories-container stories-statement__content">

          <span>
            The bigger story
          </span>

          <h2>
            Conservation
            <br />
            is a human
            <br />
            <em>story.</em>
          </h2>

          <p>
            Wildlife protection becomes stronger when communities have a voice
            in the future of the landscapes they share with wildlife.
          </p>

        </div>

        <div className="stories-statement__number">
          02
        </div>

      </section>

      {/* =====================================================
          STORY THEMES
      ===================================================== */}

      <section className="stories-themes">

        <div className="stories-container">

          <div className="stories-themes__heading">

            <span className="stories-kicker">
              What we listen for
            </span>

            <h2>
              Stories that
              <br />
              <em>matter.</em>
            </h2>

          </div>

          <div className="stories-themes__grid">

            <article>
              <span>01</span>
              <FiUsers />

              <h3>
                Community
              </h3>

              <p>
                The experiences, aspirations and ideas of people living
                alongside Uganda's protected landscapes.
              </p>
            </article>

            <article>
              <span>02</span>
              <FiGlobe />

              <h3>
                Conservation
              </h3>

              <p>
                The work of protecting wildlife, forests and biodiversity for
                generations to come.
              </p>
            </article>

            <article>
              <span>03</span>
              <FiBookOpen />

              <h3>
                Education
              </h3>

              <p>
                Young people discovering that conservation is not simply a
                subject, but a responsibility and opportunity.
              </p>
            </article>

            <article>
              <span>04</span>
              <FiHeart />

              <h3>
                Hope
              </h3>

              <p>
                Practical examples of people choosing coexistence, opportunity
                and a more sustainable future.
              </p>
            </article>

          </div>

        </div>

      </section>

      {/* =====================================================
          GORILLA RUN
      ===================================================== */}

      <section
        className="stories-run"
        style={{
          backgroundImage: `url(${storiesRunImage})`,
        }}
      >

        <div className="stories-run__bg" />
        <div className="stories-run__overlay" />

        <div className="stories-container stories-run__content">

          <span className="stories-kicker stories-kicker--light">
            One movement · many stories
          </span>

          <h2>
            Some stories
            <br />
            begin with a
            <br />
            <em>run.</em>
          </h2>

          <p>
            Gorilla Run brings together communities, visitors, businesses,
            schools and conservation supporters around a shared purpose.
          </p>

          <Link
            to="/gorilla-run"
            className="stories-btn stories-btn--light"
          >
            Discover Gorilla Run
            <FiArrowRight />
          </Link>

        </div>

      </section>

      {/* =====================================================
          SHARE YOUR STORY
      ===================================================== */}

      <section className="stories-share">

        <div className="stories-container stories-share__grid">

          <div className="stories-share__content">

            <span className="stories-kicker">
              Your voice matters
            </span>

            <h2>
              Have a story
              <br />
              to <em>share?</em>
            </h2>

            <p>
              Conservation is built from many voices. If you are working with
              communities, supporting wildlife, educating young people or
              creating opportunities around Uganda's protected landscapes, we
              would love to hear from you.
            </p>

            <Link
              to="/get-involved"
              className="stories-btn stories-btn--dark"
            >
              Start a conversation
              <FiArrowRight />
            </Link>

          </div>

          <div className="stories-share__visual">

            <div
              className="stories-share__visual-image"
              style={{
                backgroundImage: `url(${storiesShareImage})`,
              }}
            />

            <div className="stories-share__quote">

              <span>
                Project Gorilla
              </span>

              <p>
                People.
                <br />
                Wildlife.
                <br />
                <em>One future.</em>
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section
        className="stories-final"
        style={{
          backgroundImage: `url(${storiesFinalImage})`,
        }}
      >

        <div className="stories-final__bg" />
        <div className="stories-final__overlay" />

        <div className="stories-container stories-final__content">

          <span className="stories-kicker stories-kicker--light">
            The story continues
          </span>

          <h2>
            Be part of
            <br />
            what comes
            <br />
            <em>next.</em>
          </h2>

          <p>
            There is a role for everyone in building a future where people and
            wildlife can thrive together.
          </p>

          <div className="stories-final__actions">

            <Link
              to="/get-involved"
              className="stories-btn stories-btn--light"
            >
              Get involved
              <FiArrowRight />
            </Link>

            <Link
              to="/our-work"
              className="stories-btn stories-btn--outline"
            >
              Explore our work
              <FiArrowUpRight />
            </Link>

          </div>

        </div>

      </section>

      {/* =====================================================
          BOTTOM NAV
      ===================================================== */}

      <section className="stories-bottom">

        <div className="stories-container stories-bottom__inner">

          <p>
            Want to understand the work behind the stories?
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

export default Stories;