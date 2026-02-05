import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../index.css";
import Logo from "../../Logo.jpeg"; // Adjust path if Nav.jsx is elsewhere

const Nav = () => {
  const [isCollapsed, setIsCollapsed] = useState(true);

  const toggleNavbar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const handleLinkClick = () => {
    // Close navbar on mobile when link is clicked
    if (!isCollapsed) {
      setIsCollapsed(true);
    }
  };

  return (
    <div className="nav w-100 fixed-top bg-white shadow-sm">
      <nav className="navbar navbar-expand-lg py-3 align-items-center w-100 nav-wrapper container-fluid px-3">
        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={toggleNavbar}
          aria-controls="navbarNav"
          aria-expanded={!isCollapsed}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Logo and Brand */}
        <div className="mx-auto text-center">
          <Link to="/" className="navbar-brand d-flex align-items-center gap-2">
            <img
              src={Logo}
              alt="Brand Logo"
              style={{ height: "40px", width: "40px", objectFit: "contain" }}
            />
            <h2 className="m-0 fw-bold" style={{ letterSpacing: "2px", fontSize: "1.3rem" }}>
              Nutrivence Fertilizer
            </h2>
          </Link>
        </div>

        {/* Navbar Links */}
        <div
          className={`collapse navbar-collapse justify-content-center mt-3 mt-lg-0 ${
            isCollapsed ? "" : "show"
          }`}
          id="navbarNav"
        >
          <ul
            className="navbar-nav text-center w-100 d-grid d-lg-flex gap-3 align-items-center justify-content-center"
            style={{ gridTemplateColumns: "repeat(2, 1fr)" }}
          >
            <li className="nav-item">
              <Link to="/" className="nav-link fw-medium" onClick={handleLinkClick}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/about" className="nav-link fw-medium" onClick={handleLinkClick}>
                About Me
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/contact" className="nav-link fw-medium" onClick={handleLinkClick}>
                Contact Me
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Nav;
