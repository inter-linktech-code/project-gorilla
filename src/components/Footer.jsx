import { Link } from "react-router-dom";

import {
  FiArrowUpRight,
  FiInstagram,
  FiFacebook,
  FiTwitter,
} from "react-icons/fi";

import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      {/* =====================================================
          FOOTER MAIN
          ===================================================== */}

      <div className="footer-main container">

        <div className="footer-intro">

          <span className="footer-kicker">
            PROJECT GORILLA
          </span>

          <h2>
            A future where
            <br />
            people and wildlife
            <br />
            <em>thrive together.</em>
          </h2>

          <Link
            to="/get-involved"
            className="footer-action"
          >
            Join the movement
            <FiArrowUpRight />
          </Link>

        </div>


        {/* =====================================================
            FOOTER LINKS
            ===================================================== */}

        <div className="footer-links">

          <div>
            <span className="footer-label">
              Explore
            </span>

            <Link to="/about">
              About
            </Link>

            <Link to="/our-work">
              Our Work
            </Link>

            <Link to="/gorilla-run">
              Gorilla Run
            </Link>

            <Link to="/impact">
              Our Impact
            </Link>
          </div>


          <div>
            <span className="footer-label">
              Connect
            </span>

            <Link to="/stories">
              Stories
            </Link>

            <Link to="/get-involved">
              Get Involved
            </Link>

            <Link to="/contact">
              Contact
            </Link>
          </div>

        </div>

      </div>


      {/* =====================================================
          FOOTER BOTTOM
          ===================================================== */}

      <div className="footer-bottom container">

        <span className="footer-copyright">
          © {new Date().getFullYear()} Project Gorilla.
          <br className="footer-mobile-break" />
          {" "}All rights reserved.
        </span>


        {/* =====================================================
            SOCIALS
            ===================================================== */}

        <div className="footer-socials">

          <a
            href="#"
            aria-label="Instagram"
          >
            <FiInstagram />
          </a>

          <a
            href="#"
            aria-label="Facebook"
          >
            <FiFacebook />
          </a>

          <a
            href="#"
            aria-label="Twitter"
          >
            <FiTwitter />
          </a>

        </div>


        {/* =====================================================
            FOUNDING ORGANISATION
            ===================================================== */}

        <span className="footer-founded">
          Founded by Bwindi Trails Expeditions Ltd.
        </span>


        {/* =====================================================
            POWERED BY
            ===================================================== */}

        <span className="footer-powered">
          Powered by{" "}

          <a
            href="https://inter-linktech.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            INTER-LINK TECH
            <FiArrowUpRight />
          </a>
        </span>

      </div>

    </footer>
  );
}

export default Footer;