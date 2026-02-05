import React from "react";

const WhyUs = () => {
  return (
    <div style={styles.container}>
      {/* Header Section */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Why Choose Nutrivence Fertilizer?</h1>
        <p style={styles.heroSubtitle}>
          We’re dedicated to improving crop yield and soil health with sustainable solutions
          that empower farmers and protect nature.
        </p>
      </div>

      {/* Core Values Section */}
      <div style={styles.contentWrapper}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>🌱 High-Quality Products</h3>
          <p style={styles.cardText}>
            Our fertilizers are scientifically formulated to deliver essential nutrients for
            maximum plant growth and long-term soil fertility.
          </p>
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>⚙️ Innovative Technology</h3>
          <p style={styles.cardText}>
            We integrate modern agricultural research and testing to produce solutions that
            are efficient, safe, and eco-friendly.
          </p>
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>🌾 Sustainable Growth</h3>
          <p style={styles.cardText}>
            We care about the environment. Our products are designed to reduce waste and
            improve soil structure without harming nature.
          </p>
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>🤝 Trusted by Farmers</h3>
          <p style={styles.cardText}>
            Our consistent results and transparent approach have earned the trust of farmers
            and agricultural experts across the country.
          </p>
        </div>
      </div>

      {/* CTA Section */}
      <div style={styles.ctaSection}>
        <h2 style={styles.ctaTitle}>Grow More. Sustain More. Achieve More.</h2>
        <p style={styles.ctaText}>
          Join thousands of farmers who trust Nutrivence for a greener and more productive
          tomorrow.
        </p>
        <a href="/contact" style={styles.ctaButton}>
          Contact Us
        </a>
      </div>
    </div>
  );
};

// Inline CSS (kept responsive and consistent with brand tone)
const styles = {
  container: {
    fontFamily: "'Poppins', sans-serif",
    backgroundColor: "#f6f9f4",
    color: "#1a1a1a",
    paddingTop: "100px",
  },
  hero: {
    textAlign: "center",
    padding: "60px 20px",
    background: "linear-gradient(rgba(50, 150, 50, 0.85), rgba(50, 150, 50, 0.7)), url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6') center/cover",
    color: "#fff",
  },
  heroTitle: {
    fontSize: "2.5rem",
    fontWeight: "700",
    marginBottom: "10px",
  },
  heroSubtitle: {
    fontSize: "1.1rem",
    maxWidth: "700px",
    margin: "0 auto",
    lineHeight: "1.6",
  },
  contentWrapper: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "30px",
    padding: "60px 40px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  card: {
    backgroundColor: "#fff",
    padding: "25px 20px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
    transition: "transform 0.3s ease",
  },
  cardTitle: {
    fontSize: "1.2rem",
    fontWeight: "600",
    color: "#2e7d32",
    marginBottom: "10px",
  },
  cardText: {
    fontSize: "0.95rem",
    lineHeight: "1.6",
    color: "#444",
  },
  ctaSection: {
    backgroundColor: "#2e7d32",
    textAlign: "center",
    color: "#fff",
    padding: "60px 20px",
  },
  ctaTitle: {
    fontSize: "2rem",
    fontWeight: "700",
    marginBottom: "15px",
  },
  ctaText: {
    fontSize: "1.1rem",
    maxWidth: "700px",
    margin: "0 auto 30px",
    lineHeight: "1.6",
  },
  ctaButton: {
    backgroundColor: "#fff",
    color: "#2e7d32",
    padding: "12px 30px",
    borderRadius: "25px",
    textDecoration: "none",
    fontWeight: "600",
    transition: "all 0.3s ease",
  },
};

// Small hover effect
styles.card[":hover"] = {
  transform: "translateY(-5px)",
};

export default WhyUs;
