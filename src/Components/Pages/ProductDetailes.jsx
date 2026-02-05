import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const ProductDetails = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // Sample product data - replace with your Products.json import
  const productsData = [
    {
      id: 1,
      name: "NPK Fertilizer 19:19:19",
      category: "NPK Fertilizers",
      description: "Balanced nutrient formula for optimal plant growth",
      image:
        "https://via.placeholder.com/300x300/2d8a47/ffffff?text=NPK+19:19:19",
      features: ["Water Soluble", "Fast Acting", "All Crops"],
    },
    {
      id: 2,
      name: "NPK Fertilizer 12:32:16",
      category: "NPK Fertilizers",
      description: "High phosphorus content for root development",
      image:
        "https://via.placeholder.com/300x300/3fa055/ffffff?text=NPK+12:32:16",
      features: ["Root Growth", "Flowering", "Premium Quality"],
    },
    {
      id: 3,
      name: "Calcium Nitrate",
      category: "Specialty Fertilizers",
      description: "Provides calcium and nitrogen for strong cell walls",
      image:
        "https://via.placeholder.com/300x300/1f6332/ffffff?text=Calcium+Nitrate",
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
      image:
        "https://via.placeholder.com/300x300/1f6332/ffffff?text=Bio+Organic",
      features: ["100% Organic", "Eco-Friendly", "Soil Health"],
    },
    {
      id: 10,
      name: "Vermicompost",
      category: "Organic Solutions",
      description: "Premium quality earthworm castings",
      image:
        "https://via.placeholder.com/300x300/2d8a47/ffffff?text=Vermicompost",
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

  const filteredProducts = productsData.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      {/* Hero Section */}
      <div className="products-hero text-white text-center py-5" style={heroStyle}>
        <div className="container">
          <h5
            className="text-uppercase mb-3"
            style={{ letterSpacing: "2px", fontSize: "14px" }}
          >
            Our Products
          </h5>
          <h1 className="display-4 fw-semibold mb-4">
            Premium Plant Nutrition Solutions
          </h1>
          <p className="lead mx-auto" style={{ maxWidth: "700px" }}>
            Discover our comprehensive range of high-quality fertilizers and
            plant nutrition products designed to maximize crop yields and
            promote sustainable agriculture.
          </p>
        </div>
      </div>

      {/* Filter Section (Removed Search Bar as per your earlier request) */}
      <section className="py-4 bg-light">
        <div className="container">
          <div className="d-flex flex-wrap gap-2 justify-content-center">
            {categories.map((category) => (
              <button
                key={category}
                className={`btn ${
                  selectedCategory === category
                    ? "btn-primary"
                    : "btn-outline-secondary"
                }`}
                onClick={() => setSelectedCategory(category)}
                style={
                  selectedCategory === category
                    ? activeButtonStyle
                    : inactiveButtonStyle
                }
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-5">
        <div className="container">
          <div className="row mb-4">
            <div className="col-12 text-center">
              <h3 className="fw-semibold">
                {selectedCategory === "All"
                  ? "All Products"
                  : selectedCategory}
              </h3>
              <p className="text-muted">
                Showing {filteredProducts.length} products
              </p>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-5">
              <p className="text-muted">
                No products found matching your criteria.
              </p>
            </div>
          ) : (
            <div className="row g-4">
              {filteredProducts.map((product) => (
                <div key={product.id} className="col-lg-4 col-md-6">
                  <div className="card h-100 border-0 shadow-sm product-card">
                    <div className="product-image-wrapper">
                      <img
                        src={product.image}
                        className="card-img-top"
                        alt={product.name}
                        style={imageStyle}
                      />
                      <div className="product-overlay" style={overlayStyle}>
                        <button
                          className="btn btn-light"
                          style={viewButtonStyle}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                    <div className="card-body">
                      <span className="badge mb-2" style={categoryBadgeStyle}>
                        {product.category}
                      </span>
                      <h4 className="fw-semibold mb-3">{product.name}</h4>
                      <p className="text-muted mb-3">{product.description}</p>
                      <div className="d-flex flex-wrap gap-2">
                        {product.features.map((feature, idx) => (
                          <span
                            key={idx}
                            className="badge"
                            style={featureBadgeStyle}
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="card-footer bg-transparent border-0 pt-0 pb-3">
                      <button className="btn w-100" style={contactButtonStyle}>
                        Contact for Pricing
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5 bg-light">
        <div className="container text-center">
          <h2 className="fw-semibold mb-3">
            Need Help Choosing the Right Product?
          </h2>
          <p className="text-muted mb-4 mx-auto" style={{ maxWidth: "600px" }}>
            Our team of agricultural experts is here to help you select the best
            fertilizers and nutrition solutions for your specific crops and soil
            conditions.
          </p>
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <a href="#" className="btn btn-lg" style={primaryButtonStyle}>
              Contact Us
            </a>
            <a href="#" className="btn btn-lg btn-outline-secondary">
              Download Catalog
            </a>
          </div>
        </div>
      </section>

      {/* Internal CSS */}
      <style>{`
        .product-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          overflow: hidden;
        }
        .product-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15) !important;
        }
        .product-image-wrapper {
          position: relative;
          overflow: hidden;
        }
        .product-overlay {
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .product-card:hover .product-overlay {
          opacity: 1;
        }
        .btn-outline-secondary {
          border-color: #2d8a47;
          color: #2d8a47;
        }
        .btn-outline-secondary:hover {
          background-color: #2d8a47;
          border-color: #2d8a47;
          color: white;
        }
        @media (max-width: 768px) {
          .display-4 {
            font-size: 1.8rem;
          }
          .card-body h4 {
            font-size: 1rem;
          }
        }
      `}</style>
    </>
  );
};

// Inline style objects
const heroStyle = {
  background:
    "linear-gradient(135deg, rgba(45, 138, 71, 0.95) 0%, rgba(31, 99, 50, 0.95) 100%)",
  minHeight: "400px",
  display: "flex",
  alignItems: "center",
};

const activeButtonStyle = {
  background: "linear-gradient(135deg, #2d8a47 0%, #1f6332 100%)",
  border: "none",
  color: "white",
  padding: "8px 20px",
  borderRadius: "6px",
  fontWeight: "500",
};

const inactiveButtonStyle = {
  padding: "8px 20px",
  borderRadius: "6px",
  fontWeight: "500",
};

const imageStyle = {
  height: "280px",
  objectFit: "cover",
  width: "100%",
};

const overlayStyle = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: "rgba(45, 138, 71, 0.9)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const viewButtonStyle = {
  fontWeight: "600",
  padding: "10px 30px",
};

const categoryBadgeStyle = {
  background: "rgba(45, 138, 71, 0.1)",
  color: "#2d8a47",
  padding: "6px 12px",
  fontSize: "12px",
  fontWeight: "600",
  borderRadius: "4px",
};

const featureBadgeStyle = {
  background: "#f8f9fa",
  color: "#666",
  padding: "4px 10px",
  fontSize: "11px",
  fontWeight: "500",
  borderRadius: "4px",
};

const contactButtonStyle = {
  background: "linear-gradient(135deg, #2d8a47 0%, #1f6332 100%)",
  color: "white",
  border: "none",
  padding: "10px 20px",
  borderRadius: "6px",
  fontWeight: "600",
};

const primaryButtonStyle = {
  background: "linear-gradient(135deg, #2d8a47 0%, #1f6332 100%)",
  color: "white",
  border: "none",
  padding: "14px 40px",
  borderRadius: "8px",
  fontWeight: "600",
  transition: "all 0.3s ease",
};

export default ProductDetails;
