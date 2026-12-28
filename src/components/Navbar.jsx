
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  FiArrowUpRight,
  FiChevronDown,
  FiMenu,
  FiX,
  FiHeart,
  FiGlobe,
  FiUsers,
  FiBriefcase,
} from "react-icons/fi";

import logo from "../assets/logo.png";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const [partnerOpen, setPartnerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  const closeMenu = () => {
    setMenuOpen(false);
    setWorkOpen(false);
  };

  const closePartner = () => {
    setPartnerOpen(false);
  };

  useEffect(() => {
    closeMenu();
    closePartner();
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow =
      menuOpen || partnerOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, partnerOpen]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setPartnerOpen(false);
        setMenuOpen(false);
        setWorkOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const workLinks = [
    {
      label: "Conservation Programmes",
      description: "Explore our conservation initiatives.",
      path: "/our-work",
      number: "01",
    },
    {
      label: "Our Impact",
      description: "Discover the difference we aim to make.",
      path: "/impact",
      number: "02",
    },
    {
      label: "Gorilla Run",
      description: "Move for conservation and awareness.",
      path: "/gorilla-run",
      number: "03",
    },
  ];

  const mainLinks = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Stories", path: "/stories" },
    { label: "Contact", path: "/contact" },
  ];

  const partnershipOptions = [
    {
      icon: <FiBriefcase />,
      title: "Corporate Partnerships",
      description:
        "Work with Project Gorilla on long-term conservation and community initiatives.",
    },
    {
      icon: <FiHeart />,
      title: "Conservation Sponsorship",
      description:
        "Support programmes that promote gorilla conservation and habitat awareness.",
    },
    {
      icon: <FiUsers />,
      title: "Community Partnerships",
      description:
        "Help strengthen community participation, education and local engagement.",
    },
    {
      icon: <FiGlobe />,
      title: "Strategic & Institutional Partners",
      description:
        "Explore opportunities for collaboration, expertise and shared objectives.",
    },
  ];

  return (
    <header
      className={`navbar ${scrolled ? "navbar-scrolled" : ""} ${
        menuOpen ? "navbar-open" : ""
      }`}
    >
      <div className="navbar-inner">
        {/* BRAND */}

        <Link
          to="/"
          className="navbar-logo"
          onClick={closeMenu}
          aria-label="Project Gorilla home"
        >
          <img
            src={logo}
            alt="Project Gorilla emblem"
            className="navbar-logo-image"
          />

          <span className="logo-text">
            <strong>PROJECT</strong>
            <span>GORILLA</span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}

        <nav className="desktop-nav" aria-label="Primary navigation">
          {mainLinks.slice(0, 2).map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {link.label}
            </NavLink>
          ))}

          {/* OUR WORK DROPDOWN */}

          <div
            className={`nav-dropdown ${workOpen ? "nav-dropdown-open" : ""}`}
            onMouseEnter={() => setWorkOpen(true)}
            onMouseLeave={() => setWorkOpen(false)}
          >
            <button
              type="button"
              className={`nav-link nav-dropdown-trigger ${
                workLinks.some((link) => location.pathname === link.path)
                  ? "active"
                  : ""
              }`}
              onClick={() => setWorkOpen((previous) => !previous)}
              aria-expanded={workOpen}
              aria-haspopup="true"
            >
              Our Work
              <FiChevronDown />
            </button>

            <div className="nav-dropdown-menu">
              <div className="dropdown-heading">
                <span>OUR WORK</span>
                <p>Explore our conservation efforts.</p>
              </div>

              {workLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `dropdown-link ${isActive ? "active" : ""}`
                  }
                >
                  <span className="dropdown-number">{link.number}</span>

                  <span className="dropdown-link-content">
                    <strong>{link.label}</strong>
                    <small>{link.description}</small>
                  </span>

                  <FiArrowUpRight />
                </NavLink>
              ))}
            </div>
          </div>

          {mainLinks.slice(2).map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* DESKTOP ACTIONS */}

        <div className="navbar-actions">
          <Link
            to="/get-involved"
            className="navbar-cta"
            onClick={closeMenu}
          >
            <span>Get Involved</span>
            <FiArrowUpRight />
          </Link>

          <button
            type="button"
            className="navbar-partner-cta"
            onClick={() => setPartnerOpen(true)}
          >
            <span>Partner With Us</span>
            <FiArrowUpRight />
          </button>
        </div>

        {/* MOBILE MENU BUTTON */}

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}

      <div
        className={`mobile-menu ${
          menuOpen ? "mobile-menu-visible" : ""
        }`}
      >
        <div className="mobile-menu-inner">
          <div className="mobile-menu-label">
            <span />
            Explore Project Gorilla
          </div>

          <nav className="mobile-nav" aria-label="Mobile navigation">
            {mainLinks.slice(0, 2).map((link, index) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `mobile-nav-link ${isActive ? "active" : ""}`
                }
              >
                <span className="mobile-nav-number">
                  0{index + 1}
                </span>
                <span>{link.label}</span>
                <FiArrowUpRight />
              </NavLink>
            ))}

            {/* MOBILE OUR WORK */}

            <div className="mobile-work-group">
              <button
                type="button"
                className="mobile-nav-link mobile-work-trigger"
                onClick={() => setWorkOpen((previous) => !previous)}
                aria-expanded={workOpen}
              >
                <span className="mobile-nav-number">03</span>
                <span>Our Work</span>
                <FiChevronDown
                  className={workOpen ? "chevron-rotated" : ""}
                />
              </button>

              <div
                className={`mobile-work-links ${
                  workOpen ? "mobile-work-links-open" : ""
                }`}
              >
                {workLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `mobile-work-link ${isActive ? "active" : ""}`
                    }
                  >
                    {link.label}
                    <FiArrowUpRight />
                  </NavLink>
                ))}
              </div>
            </div>

            {mainLinks.slice(2).map((link, index) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `mobile-nav-link ${isActive ? "active" : ""}`
                }
              >
                <span className="mobile-nav-number">
                  0{index + 4}
                </span>
                <span>{link.label}</span>
                <FiArrowUpRight />
              </NavLink>
            ))}
          </nav>

          <Link
            to="/get-involved"
            className="mobile-menu-cta"
            onClick={closeMenu}
          >
            <span>Get Involved</span>
            <FiArrowUpRight />
          </Link>

          <button
            type="button"
            className="mobile-partner-cta"
            onClick={() => {
              setMenuOpen(false);
              setPartnerOpen(true);
            }}
          >
            <span>Partner With Us</span>
            <FiArrowUpRight />
          </button>

          <div className="mobile-menu-footer">
            <span>Protecting wildlife.</span>
            <span>Empowering communities.</span>
          </div>
        </div>
      </div>

      {/* PARTNERSHIP POP-UP */}

      {partnerOpen && (
        <div
          className="partner-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closePartner();
            }
          }}
        >
          <section
            className="partner-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="partner-modal-title"
          >
            <button
              type="button"
              className="partner-modal-close"
              onClick={closePartner}
              aria-label="Close partnership window"
            >
              <FiX />
            </button>

            <div className="partner-modal-content">
              <div className="partner-modal-eyebrow">
                <span />
                PARTNERSHIPS & COLLABORATION
              </div>

              <h2 id="partner-modal-title">
                Be part of something
                <span> bigger.</span>
              </h2>

              <p className="partner-modal-intro">
                Meaningful conservation work takes collective effort.
                We welcome organisations, businesses and institutions
                interested in supporting the Project Gorilla mission.
              </p>

              <div className="partnership-options">
                {partnershipOptions.map((option) => (
                  <div className="partnership-option" key={option.title}>
                    <div className="partnership-option-icon">
                      {option.icon}
                    </div>

                    <div>
                      <h3>{option.title}</h3>
                      <p>{option.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="partner-modal-bottom">
                <div>
                  <strong>Interested in working together?</strong>
                  <span>
                    Let's start a conversation about your organisation's
                    goals and how we can collaborate.
                  </span>
                </div>

                <Link
                  to="/contact"
                  className="partner-modal-button"
                  onClick={closePartner}
                >
                  Discuss a Partnership
                  <FiArrowUpRight />
                </Link>
              </div>

              <p className="partner-modal-note">
                Every partnership begins with a conversation.
              </p>
            </div>
          </section>
        </div>
      )}
    </header>
  );
}

export default Navbar;
