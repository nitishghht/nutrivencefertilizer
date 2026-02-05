import React from "react";
import { Link } from "react-router-dom";
import "../../index.css";

const Nav = () => {
  // ✅ Function to close navbar on link click
  const handleLinkClick = () => {
    const navbar = document.getElementById("navbarNav");
    const bsCollapse = new window.bootstrap.Collapse(navbar, {
      toggle: false,
    });
    bsCollapse.hide();
  };

  return (
    <>
      <div className="nav w-100 fixed-top bg-white shadow-sm">
        <nav className="navbar navbar-expand-lg py-3 align-items-center w-100 nav-wrapper container-fluid px-3">
          {/* Left side (Mobile Toggle Button) */}
          <div className="d-flex align-items-center">
            <button
              className="navbar-toggler border-0"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>

          {/* Center Logo */}
          <div className="mx-auto text-center">
            <a href="#" className="navbar-brand m-0 p-0">
              <h2
                className="m-0 fw-bold"
                style={{ letterSpacing: "2px", fontSize: "1.3rem" }}
              >
                Nutrivence Fertilizer
              </h2>
            </a>
          </div>

          {/* Collapsible Menu */}
          <div
            className="collapse navbar-collapse justify-content-center mt-3 mt-lg-0"
            id="navbarNav"
          >
           <ul className="navbar-nav text-center w-100 d-grid d-lg-flex gap-3 align-items-center justify-content-center"
    style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
  <li className="nav-item">
    <Link to="/" className="nav-link fw-medium" onClick={handleLinkClick}>
      Home
    </Link>
  </li>
  <li className="nav-item">
    <Link to="/products" className="nav-link fw-medium" onClick={handleLinkClick}>
      Products
    </Link>
  </li>
  <li className="nav-item">
    <Link to="/results" className="nav-link fw-medium" onClick={handleLinkClick}>
      Results
    </Link>
  </li>
  <li className="nav-item">
    <Link to="/shop" className="nav-link fw-medium" onClick={handleLinkClick}>
      Shop
    </Link>
  </li>
  <li className="nav-item">
    <Link to="/about" className="nav-link fw-medium" onClick={handleLinkClick}>
      About Me
    </Link>
  </li>
  <li className="nav-item">
    <Link to="/why-us" className="nav-link fw-medium" onClick={handleLinkClick}>
      Why Us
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
    </>
  );
};

export default Nav;
