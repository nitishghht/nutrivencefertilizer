import React, { useState } from "react";

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const productsData = [
    {
      id: 1,
      name: "NPK Fertilizer 19:19:19",
      category: "NPK Fertilizers",
      description: "Balanced nutrient formula for optimal plant growth",
      image: "https://via.placeholder.com/300x300/2d8a47/ffffff?text=NPK+19:19:19",
      features: ["Water Soluble", "Fast Acting", "All Crops"],
    },
    {
      id: 2,
      name: "NPK Fertilizer 12:32:16",
      category: "NPK Fertilizers",
      description: "High phosphorus content for root development",
      image: "https://via.placeholder.com/300x300/3fa055/ffffff?text=NPK+12:32:16",
      features: ["Root Growth", "Flowering", "Premium Quality"],
    },
    {
      id: 3,
      name: "Calcium Nitrate",
      category: "Specialty Fertilizers",
      description: "Provides calcium and nitrogen for strong cell walls",
      image: "https://via.placeholder.com/300x300/1f6332/ffffff?text=Calcium+Nitrate",
      features: ["Cell Strength", "Disease Resistant", "Quality Fruit"],
    },
    {
      id: 4,
      name: "Magnesium Sulphate",
      category: "Specialty Fertilizers",
      description: "Essential for chlorophyll production and photosynthesis",
      image: "https://via.placeholder.com/300x300/2d8a47/ffffff?text=MgSO4",
      features: ["Chlorophyll Boost", "Enzyme Activation", "Organic"],
    },
    {
      id: 5,
      name: "Potassium Nitrate",
      category: "Specialty Fertilizers",
      description: "Water-soluble potassium source for all crops",
      image: "https://via.placeholder.com/300x300/3fa055/ffffff?text=KNO3",
      features: ["High Potassium", "Fruit Quality", "Stress Tolerance"],
    },
    {
      id: 6,
      name: "Micronutrient Mix",
      category: "Micronutrients",
      description: "Complete blend of essential trace elements",
      image: "https://via.placeholder.com/300x300/1f6332/ffffff?text=Micro+Mix",
      features: ["Chelated Form", "Complete Nutrition", "Easy Absorption"],
    },
    {
      id: 7,
      name: "Zinc Sulphate",
      category: "Micronutrients",
      description: "Corrects zinc deficiency in crops",
      image: "https://via.placeholder.com/300x300/2d8a47/ffffff?text=ZnSO4",
      features: ["Growth Hormone", "Enzyme Cofactor", "Yield Boost"],
    },
    {
      id: 8,
      name: "Iron Chelate",
      category: "Micronutrients",
      description: "Prevents iron chlorosis in plants",
      image: "https://via.placeholder.com/300x300/3fa055/ffffff?text=Fe-EDTA",
      features: ["Chlorosis Prevention", "Chelated", "Long Lasting"],
    },
    {
      id: 9,
      name: "Organic Bio Fertilizer",
      category: "Organic Solutions",
      description: "100% organic, eco-friendly plant nutrition",
      image: "https://via.placeholder.com/300x300/1f6332/ffffff?text=Bio+Organic",
      features: ["100% Organic", "Eco-Friendly", "Soil Health"],
    },
    {
      id: 10,
      name: "Vermicompost",
      category: "Organic Solutions",
      description: "Premium quality earthworm castings",
      image: "https://via.placeholder.com/300x300/2d8a47/ffffff?text=Vermicompost",
      features: ["Rich Humus", "Beneficial Microbes", "Natural"],
    },
  ];

  const categories = [
    "All",
    "NPK Fertilizers",
    "Specialty Fertilizers",
    "Micronutrients",
    "Organic Solutions",
  ];

  const filteredProducts = productsData.filter(
    (product) =>
      selectedCategory === "All" || product.category === selectedCategory
  );

  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Our Product Range</h1>
        <p style={styles.heroSubtitle}>
          Explore our wide range of fertilizers and crop nutrition products for
          better growth, yield, and sustainability.
        </p>
      </div>

      {/* Category Filter */}
      <div style={styles.filterSection}>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            style={{
              ...styles.filterButton,
              ...(selectedCategory === category ? styles.activeButton : {}),
            }}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div style={styles.productsGrid}>
        {filteredProducts.map((product) => (
          <div key={product.id} style={styles.card}>
            <img src={product.image} alt={product.name} style={styles.image} />
            <div style={styles.cardBody}>
              <h3 style={styles.productTitle}>{product.name}</h3>
              <p style={styles.description}>{product.description}</p>
              <div style={styles.features}>
                {product.features.map((feature, idx) => (
                  <span key={idx} style={styles.featureBadge}>
                    {feature}
                  </span>
                ))}
              </div>
              <button style={styles.buyButton}>Contact for Pricing</button>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div style={styles.ctaSection}>
        <h2 style={styles.ctaTitle}>Looking for Bulk Orders?</h2>
        <p style={styles.ctaText}>
          Get in touch with our sales team for bulk pricing, distribution
          opportunities, and customized fertilizer solutions.
        </p>
        <a href="/contact" style={styles.ctaButton}>
          Contact Us
        </a>
      </div>
    </div>
  );
};

// Inline CSS styles
const styles = {
  container: {
    fontFamily: "'Poppins', sans-serif",
    backgroundColor: "#f5f9f4",
    color: "#1a1a1a",
  },
  hero: {
    background:
      "linear-gradient(rgba(45,138,71,0.9), rgba(31,99,50,0.9)), url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6') center/cover",
    color: "#fff",
    textAlign: "center",
    padding: "100px 20px 80px",
  },
  heroTitle: {
    fontSize: "2.5rem",
    fontWeight: "700",
  },
  heroSubtitle: {
    fontSize: "1.1rem",
    maxWidth: "700px",
    margin: "20px auto 0",
    lineHeight: "1.6",
  },
  filterSection: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "10px",
    padding: "30px 10px",
  },
  filterButton: {
    border: "1px solid #2d8a47",
    backgroundColor: "white",
    color: "#2d8a47",
    padding: "10px 18px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "500",
    transition: "all 0.3s ease",
  },
  activeButton: {
    backgroundColor: "#2d8a47",
    color: "white",
  },
  productsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "25px",
    padding: "40px 30px",
  },
  card: {
    background: "white",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
    overflow: "hidden",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  image: {
    width: "100%",
    height: "240px",
    objectFit: "cover",
  },
  cardBody: {
    padding: "20px",
  },
  productTitle: {
    fontSize: "1.2rem",
    fontWeight: "600",
    color: "#2d8a47",
  },
  description: {
    fontSize: "0.95rem",
    color: "#555",
    margin: "10px 0",
  },
  features: {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px",
    marginBottom: "15px",
  },
  featureBadge: {
    background: "#f1f5f2",
    color: "#2d8a47",
    padding: "5px 10px",
    borderRadius: "4px",
    fontSize: "12px",
    fontWeight: "500",
  },
  buyButton: {
    background: "linear-gradient(135deg, #2d8a47, #1f6332)",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: "10px 20px",
    cursor: "pointer",
    fontWeight: "600",
    width: "100%",
  },
  ctaSection: {
    backgroundColor: "#2d8a47",
    color: "white",
    textAlign: "center",
    padding: "80px 20px",
  },
  ctaTitle: {
    fontSize: "2rem",
    fontWeight: "700",
  },
  ctaText: {
    fontSize: "1.1rem",
    maxWidth: "700px",
    margin: "20px auto",
    lineHeight: "1.6",
  },
  ctaButton: {
    display: "inline-block",
    backgroundColor: "#fff",
    color: "#2d8a47",
    padding: "12px 30px",
    borderRadius: "25px",
    textDecoration: "none",
    fontWeight: "600",
  },
};

export default Shop;
