import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Contact from "./Contact";

const About = () => {
  return (
    <>
      {/* Hero Section */}
      <div className="about-hero text-white text-center py-5" style={heroStyle}>
        <div className="container">
          <h5 className="text-uppercase mb-3" style={{ letterSpacing: "2px", fontSize: "14px" }}>
            About Us
          </h5>
          <h1 className="display-4 fw-semibold mb-4">
            Empowering Farmers with Innovative Solutions
          </h1>
          <p className="lead mx-auto" style={{ maxWidth: "700px" }}>
            Nutrivence Fertilizer Pvt. Ltd. is dedicated to transforming Indian
            agriculture through sustainable, high-quality plant nutrition solutions
            that drive growth and prosperity.
          </p>
        </div>
      </div>

      {/* Story Section */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <h3 className="fw-semibold mb-4" style={{ color: "#2d8a47" }}>
                Our Story
              </h3>
              <p className="mb-3">
                Founded with a vision to revolutionize Indian agriculture, Nutrivence
                Fertilizer Pvt. Ltd. has grown from a passionate idea into a trusted
                partner for farmers across the nation. Our journey began with a simple
                commitment: to provide innovative, sustainable, and effective plant
                nutrition solutions.
              </p>
              <p className="mb-3">
                Through years of research, development, and dedication, we've
                established ourselves as leaders in the fertilizer industry. Our
                products are designed with both the farmer and the environment in mind,
                ensuring optimal crop yields while maintaining ecological balance.
              </p>
              <p>
                Today, we continue to innovate, bringing global expertise to local
                fields, and empowering farmers to achieve sustainable success in every
                harvest.
              </p>
            </div>
            <div className="col-lg-6">
              <div
                className="rounded p-5 text-center"
                style={{
                  background: "linear-gradient(135deg, #3fa055 0%, #2d8a47 100%)",
                  boxShadow: "0 10px 30px rgba(45, 138, 71, 0.15)",
                }}
              >
                <svg
                  viewBox="0 0 400 300"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ maxWidth: "100%", height: "auto" }}
                >
                  <rect
                    x="50"
                    y="100"
                    width="80"
                    height="150"
                    fill="rgba(255,255,255,0.3)"
                    rx="8"
                  />
                  <rect
                    x="160"
                    y="70"
                    width="80"
                    height="180"
                    fill="rgba(255,255,255,0.5)"
                    rx="8"
                  />
                  <rect
                    x="270"
                    y="120"
                    width="80"
                    height="130"
                    fill="rgba(255,255,255,0.4)"
                    rx="8"
                  />
                  <circle cx="200" cy="50" r="30" fill="rgba(255,255,255,0.6)" />
                  <path
                    d="M 200 30 L 210 50 L 200 70 L 190 50 Z"
                    fill="rgba(255,255,255,0.8)"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-semibold mb-3">Our Core Values</h2>
            <p className="text-muted">The principles that guide everything we do</p>
          </div>
          <div className="row g-4">
            {values.map((value, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <div className="card h-100 border-0 shadow-sm value-card">
                  <div className="card-body text-center p-4">
                    <div
                      className="value-icon mx-auto mb-3"
                      style={iconStyle}
                    >
                      <div
                        dangerouslySetInnerHTML={{ __html: value.icon }}
                      />
                    </div>
                    <h4 className="fw-semibold mb-3">{value.title}</h4>
                    <p className="text-muted mb-0">{value.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-semibold mb-3">Mission & Vision</h2>
            <p className="text-muted">Driving our purpose and future direction</p>
          </div>
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="p-4 rounded h-100" style={missionStyle}>
                <h3 className="fw-semibold mb-3" style={{ color: "#2d8a47" }}>
                  Our Mission
                </h3>
                <p>
                  To empower Indian farmers with innovative, sustainable, and
                  high-quality plant nutrition solutions that maximize crop yields,
                  enhance soil health, and contribute to food security. We are committed
                  to delivering excellence through continuous research, development, and
                  customer-focused service, ensuring every farmer has access to products
                  that transform their agricultural practices and livelihoods.
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="p-4 rounded h-100" style={visionStyle}>
                <h3 className="fw-semibold mb-3" style={{ color: "#2d8a47" }}>
                  Our Vision
                </h3>
                <p>
                  To be India's most trusted and innovative fertilizer company, recognized
                  globally for sustainable agricultural solutions. We envision a future
                  where every farmer achieves optimal productivity through environmentally
                  responsible practices, where our products set industry standards for
                  quality and effectiveness, and where Indian agriculture thrives with
                  prosperity, sustainability, and technological advancement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-5 text-white" style={statsStyle}>
        <div className="container">
          <div className="row text-center">
            {stats.map((stat, index) => (
              <div key={index} className="col-lg-3 col-md-6 mb-4 mb-lg-0">
                <h3 className="display-4 fw-bold">{stat.number}</h3>
                <p className="mb-0">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-semibold mb-3">Meet Our Leadership Team</h2>
            <p className="text-muted">Experts dedicated to agricultural excellence</p>
          </div>
          <div className="row g-4">
            {team.map((member, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <div className="card border-0 shadow-sm team-card">
                  <div style={teamImageStyle}>
                    <svg
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                      style={{ width: "100px", height: "100px", fill: "white" }}
                    >
                      <path
                        d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <circle
                        cx="12"
                        cy="7"
                        r="4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                  <div className="card-body text-center">
                    <h4 className="fw-semibold mb-2">{member.name}</h4>
                    <p className="text-muted mb-0">{member.position}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5 text-center">
        <div className="container">
          <h2 className="fw-semibold mb-3">Ready to Transform Your Farming?</h2>
          <p className="text-muted mb-4 mx-auto" style={{ maxWidth: "600px" }}>
            Join thousands of farmers who trust Nutrivence for their plant nutrition
            needs. Let's grow together towards a sustainable and prosperous future.
          </p>
          <Link href={Contact} className="btn btn-lg" style={buttonStyle}>
            Contact Us Today
          </Link>
        </div>
      </section>

      {/* Custom Styles */}
      <style>{`
        .value-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .value-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15) !important;
        }
        .team-card {
          transition: transform 0.3s ease;
        }
        .team-card:hover {
          transform: translateY(-8px);
        }
      `}</style>
    </>
  );
};

// Styles
const heroStyle = {
  background: "linear-gradient(135deg, rgba(45, 138, 71, 0.95) 0%, rgba(31, 99, 50, 0.95) 100%)",
  minHeight: "400px",
  display: "flex",
  alignItems: "center",
};

const iconStyle = {
  width: "70px",
  height: "70px",
  background: "linear-gradient(135deg, #3fa055 0%, #2d8a47 100%)",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const missionStyle = {
  background: "linear-gradient(135deg, rgba(45, 138, 71, 0.05) 0%, rgba(45, 138, 71, 0.1) 100%)",
  borderLeft: "4px solid #2d8a47",
};

const visionStyle = {
  background: "linear-gradient(135deg, rgba(31, 99, 50, 0.05) 0%, rgba(31, 99, 50, 0.1) 100%)",
  borderLeft: "4px solid #1f6332",
};

const statsStyle = {
  background: "linear-gradient(135deg, #2d8a47 0%, #1f6332 100%)",
};

const teamImageStyle = {
  height: "280px",
  background: "linear-gradient(135deg, #3fa055 0%, #2d8a47 100%)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const buttonStyle = {
  background: "linear-gradient(135deg, #2d8a47 0%, #1f6332 100%)",
  color: "white",
  border: "none",
  padding: "14px 40px",
  borderRadius: "8px",
  fontWeight: "600",
  transition: "all 0.3s ease",
};

// Data
const values = [
  {
    icon: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style="width: 35px; height: 35px; fill: white;"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
    title: "Innovation",
    description:
      "Continuously developing cutting-edge solutions that meet the evolving needs of modern agriculture.",
  },
  {
    icon: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style="width: 35px; height: 35px; fill: white;"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" fill="none" stroke="currentColor" stroke-width="2"/><polyline points="22 4 12 14.01 9 11.01" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
    title: "Quality",
    description:
      "Maintaining the highest standards in every product, ensuring consistent excellence and reliability.",
  },
  {
    icon: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style="width: 35px; height: 35px; fill: white;"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
    title: "Sustainability",
    description:
      "Committed to environmentally responsible practices that protect our planet for future generations.",
  },
  {
    icon: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style="width: 35px; height: 35px; fill: white;"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="7" r="4" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
    title: "Partnership",
    description:
      "Building strong relationships with farmers, understanding their challenges, and growing together.",
  },
  {
    icon: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style="width: 35px; height: 35px; fill: white;"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
    title: "Integrity",
    description:
      "Operating with transparency, honesty, and ethical business practices in all our dealings.",
  },
  {
    icon: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style="width: 35px; height: 35px; fill: white;"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><polyline points="12 6 12 12 16 14" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
    title: "Excellence",
    description:
      "Striving for perfection in every aspect of our business, from product development to customer service.",
  },
];

const stats = [
  { number: "15+", label: "Years of Experience" },
  { number: "50,000+", label: "Happy Farmers" },
  { number: "100+", label: "Product Range" },
  { number: "25+", label: "States Covered" },
];

const team = [
  { name: "Rajesh Kumar", position: "Chief Executive Officer" },
  { name: "Dr. Priya Sharma", position: "Head of Research & Development" },
  { name: "Amit Patel", position: "Director of Operations" },
];

export default About;