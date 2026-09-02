import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  FiArrowUpRight,
  FiMenu,
  FiX,
} from "react-icons/fi";

import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  const closeMenu = () => {
    setMenuOpen(false);
  };

  useEffect(() => {
    closeMenu();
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
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const navLinks = [
    {
      label: "About",
      path: "/about",
    },
    {
      label: "Our Work",
      path: "/our-work",
    },
    {
      label: "Gorilla Run",
      path: "/gorilla-run",
    },
    {
      label: "Impact",
      path: "/impact",
    },
    {
      label: "Stories",
      path: "/stories",
    },
  ];

  return (
    <header
      className={`navbar ${
        scrolled ? "navbar-scrolled" : ""
      } ${menuOpen ? "navbar-open" : ""}`}
    >
      <div className="navbar-inner">

        {/* =====================================================
            LOGO
            ===================================================== */}

        <Link
          to="/"
          className="navbar-logo"
          onClick={closeMenu}
          aria-label="Project Gorilla home"
        >
          <span className="logo-mark">
            PG
          </span>

          <span className="logo-text">
            <strong>PROJECT</strong>
            <span>GORILLA</span>
          </span>
        </Link>


        {/* =====================================================
            DESKTOP NAVIGATION
            ===================================================== */}

        <nav
          className="desktop-nav"
          aria-label="Primary navigation"
        >
          {navLinks.map((link) => (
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


        {/* =====================================================
            DESKTOP CTA
            ===================================================== */}

        <Link
          to="/get-involved"
          className="navbar-cta"
          onClick={closeMenu}
        >
          <span>Get Involved</span>
          <FiArrowUpRight />
        </Link>


        {/* =====================================================
            MOBILE MENU BUTTON
            ===================================================== */}

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={
            menuOpen
              ? "Close navigation"
              : "Open navigation"
          }
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

      </div>


      {/* =====================================================
          MOBILE NAVIGATION
          ===================================================== */}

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

          <nav
            className="mobile-nav"
            aria-label="Mobile navigation"
          >
            {navLinks.map((link, index) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `mobile-nav-link ${
                    isActive ? "active" : ""
                  }`
                }
              >
                <span className="mobile-nav-number">
                  0{index + 1}
                </span>

                <span>
                  {link.label}
                </span>

                <FiArrowUpRight />
              </NavLink>
            ))}

            <NavLink
              to="/contact"
              onClick={closeMenu}
              className={({ isActive }) =>
                `mobile-nav-link ${
                  isActive ? "active" : ""
                }`
              }
            >
              <span className="mobile-nav-number">
                06
              </span>

              <span>Contact</span>

              <FiArrowUpRight />
            </NavLink>
          </nav>


          <Link
            to="/get-involved"
            className="mobile-menu-cta"
            onClick={closeMenu}
          >
            <span>
              Get Involved
            </span>

            <FiArrowUpRight />
          </Link>


          <div className="mobile-menu-footer">
            <span>
              Protecting wildlife.
            </span>

            <span>
              Empowering communities.
            </span>
          </div>

        </div>

      </div>

    </header>
  );
}

export default Navbar;