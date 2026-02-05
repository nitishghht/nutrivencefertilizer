import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import "./Footer.css"; // ✅ We'll create this CSS file below

const Footer = () => {
  return (
    <footer
      className="footer text-white pt-5"
      style={{ backgroundColor: "#2b5329", overflow: "hidden" }}
    >
      <div className="container pb-4">
        <div className="row gy-4 justify-content-center text-center">
          {/* Company Info */}
          <div className="footer-col col-md-4">
            <h4 className="fw-bold mb-3">Nutrivence Fertilizer Pvt. Ltd.</h4>
            <p className="text-white-50 mb-3">
              At Nutrivence, we enrich soil health and boost crop productivity
              with innovative, sustainable, and eco-friendly fertilizer
              solutions designed for long-term agricultural growth.
            </p>

            <div className="d-flex align-items-center justify-content-center gap-3 mt-3">
              <a href="#" className="social-icon">
                <FaFacebookF />
              </a>
              <a href="#" className="social-icon">
                <FaInstagram />
              </a>
              <a href="#" className="social-icon">
                <FaLinkedinIn />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col col-md-4">
            <h5 className="fw-semibold mb-3 text-uppercase">Quick Links</h5>
            <ul className="list-unstyled d-flex flex-column align-items-center gap-2">
              {[
                { name: "Home", path: "/" },
                { name: "Why Us", path: "/why-us" },
                { name: "Products", path: "/products" },
                { name: "Reviews", path: "/results" },
                { name: "Contact", path: "/contact" },
              ].map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-white-50 text-decoration-none fw-medium footer-link"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-col col-md-4">
            <h5 className="fw-semibold mb-3 text-uppercase">Contact Us</h5>
            <p className="mb-2 text-white-50">
              <FaMapMarkerAlt className="me-2 text-success" />
              Mumbai, Maharashtra, India
            </p>
            <p className="mb-2 text-white-50">
              <FaEnvelope className="me-2 text-success" /> info@nutrivence.com
            </p>
            <p className="text-white-50">
              <FaPhoneAlt className="me-2 text-success" /> +91 98765 43210
            </p>

            <form className="mt-3">
              <input
                type="email"
                placeholder="Subscribe for updates"
                className="form-control mb-3 p-3 rounded-3 border-0 text-center footer-input"
              />
              <button type="submit" className="btn w-100 fw-semibold rounded-3 py-2 footer-btn">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div
        className="text-center py-3 mt-4"
        style={{
          backgroundColor: "#234421",
          fontSize: "14px",
          letterSpacing: "0.5px",
        }}
      >
        <small className="text-white-50">
          © {new Date().getFullYear()} Nutrivence Fertilizer Pvt. Ltd. | Designed
          with ❤️ by the Nutrivence Web Team
        </small>
      </div>
    </footer>
  );
};

export default Footer;
