import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";

// Swiper Imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "bootstrap/dist/css/bootstrap.min.css";

const ProductsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  // All Product Ranges Added (A–F)
  const products = [
    { id: 1, name: "VencePrime 19:19:19", category: "NPK Range", description: "Balanced nutrient formula for all crops.", features: ["Premium NPK Blend", "Fast Solubility", "Macro Nutrient Support"] },
    { id: 2, name: "VencePrime 20:20:20", category: "NPK Range", description: "Uniform nutrient supply for plant growth.", features: ["High Purity", "Equal NPK Ratio", "Crop Booster"] },
    { id: 3, name: "VencePrime 13:40:13", category: "NPK Range", description: "Ideal for boosting root and flower development.", features: ["High Phosphorus", "Early Growth Support"] },

    { id: 4, name: "VenceSol 00:52:34", category: "Water Soluble Fertilizer", description: "Helps in fruit and flower formation.", features: ["Chloride Free", "Fast Absorption"] },
    { id: 5, name: "VenceSol 12:61:00", category: "Water Soluble Fertilizer", description: "Boosts flowering and early plant energy.", features: ["High P Content", "Fully Water Soluble"] },
    { id: 6, name: "VenceSol Calcium Nitrate", category: "Water Soluble Fertilizer", description: "Improves fruit quality and reduces blossom drop.", features: ["High Calcium", "Low Salt Index"] },

    { id: 7, name: "VenceFlow BioGrow", category: "Liquid Fertilizer", description: "Organic liquid formula for overall growth.", features: ["Organic Origin", "Root Enhancer"] },
    { id: 8, name: "VenceFlow Humic+", category: "Liquid Fertilizer", description: "Enhances soil health and nutrient uptake.", features: ["Humic Acid", "Improves Soil Structure"] },
    { id: 9, name: "VenceFlow AminoBoost", category: "Liquid Fertilizer", description: "Amino-rich formula for stress resistance.", features: ["Amino Acids", "Stress Relief"] },

    { id: 10, name: "VenceMicro Zn 12%", category: "Micronutrient Fertilizer", description: "Corrects zinc deficiency in crops.", features: ["High Zinc", "Fast Action"] },
    { id: 11, name: "VenceMicro Fe 13%", category: "Micronutrient Fertilizer", description: "Prevents chlorosis and boosts greenness.", features: ["Chelated Iron", "Improves Chlorophyll"] },
    { id: 12, name: "VenceMicro MultiMix", category: "Micronutrient Fertilizer", description: "Multi-nutrient support for crop development.", features: ["Zn + Fe + Mn + B Mix"] },

    { id: 13, name: "VenceBio Humic Granules", category: "Organic & Bio Fertilizer", description: "Improves soil fertility naturally.", features: ["Humic Rich", "Eco-Friendly"] },
    { id: 14, name: "VenceBio Seaweed Liquid", category: "Organic & Bio Fertilizer", description: "Promotes natural plant growth hormones.", features: ["Seaweed Extract", "Organic Booster"] },

    { id: 15, name: "VenceXcel Polysulphate", category: "Specialty Fertilizer", description: "High-performance multi-nutrient product.", features: ["K + Mg + Ca + S", "Slow Release"] },
    { id: 16, name: "VenceXcel Booster Mix", category: "Specialty Fertilizer", description: "Premium crop growth enhancer.", features: ["High Performance", "Advanced Formula"] },
    { id: 17, name: "VenceXcel Yield+", category: "Specialty Fertilizer", description: "Maximizes yield with optimized nutrient supply.", features: ["Premium Blend", "Yield Improvement"] },
  ];

  // Unique categories
  const uniqueCategories = useMemo(() => {
    const base = ["All"];
    const categories = [...new Set(products.map((p) => p.category))];
    return [...base, ...categories];
  }, []);

  // Filter
  const filteredProducts = useMemo(() => {
    return selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  // Card Styling
  const cardStyle = {
    minHeight: "260px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "center",
    textAlign: "center",
    padding: "15px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    background: "#fff",
  };

  return (
    <>
      {/* HERO SECTION */}
      <div className="hero">
        <Swiper
          slidesPerView={1}
          effect="fade"
          loop={true}
          autoplay={{ delay: 3000 }}
          modules={[Autoplay, EffectFade]}
        >
          <SwiperSlide>
            <div className="hero-wrap">
              <div className="hero-content text-center">
                <h5>Products of Interest</h5>
                <h1>Impactful & Clear</h1>
                <p>Empowering Farmers with Sustainable Plant Nutrition.</p>
                <Link to="/contact" className="btn btn-success mt-3">Contact Now</Link>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="hero-wrap hero-wrap4">
              <div className="hero-content text-center">
                <h5>Empowering Farmers</h5>
                <h1>Modern Plant Nutrition Solutions</h1>
                <p>Innovation that boosts farmer productivity.</p>
                <Link to="/about" className="btn btn-success mt-3">About Us</Link>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      {/* WHO WE ARE SECTION */}
      <div
  className="about-hero text-white text-center d-flex align-items-center justify-content-center"
  style={{
    minHeight: "70vh",
    background: "linear-gradient(135deg, #1b5e20 0%, #43a047 100%)",
    padding: "60px 20px",
    position: "relative",
  }}
>
  <div className="container position-relative" style={{ zIndex: 2 }}>
    {/* Heading */}
    <h5
      className="text-uppercase mb-3"
      style={{ letterSpacing: "3px", fontSize: "42px" }}
    >
      Who We Are
    </h5>

    <h1 className="display-5 fw-bold mb-4">
      Nurturing Growth, Empowering Farmers,
      <br />
      Sustaining the Future.
    </h1>

    <p
      className="lead mx-auto mb-4"
      style={{ maxWidth: "750px", opacity: 0.95 }}
    >
      At <strong>Nutrivence Fertilizer Pvt. Ltd.</strong>, we combine innovation
      and sustainability to deliver nutrient-rich fertilizers that enhance soil
      health, improve crop quality, and increase agricultural yields.
    </p>

    {/* Value Highlights */}
    <div className="row justify-content-center text-center mb-4">
      <div className="col-12 col-md-4 mb-3">
        <h6 className="fw-bold">🌱 Sustainable Solutions</h6>
        <p className="small mb-0">
          Eco-friendly formulations for long-term soil fertility.
        </p>
      </div>
      <div className="col-12 col-md-4 mb-3">
        <h6 className="fw-bold">🚜 Farmer-Centric Approach</h6>
        <p className="small mb-0">
          Designed to maximize yield and crop performance.
        </p>
      </div>
      <div className="col-12 col-md-4 mb-3">
        <h6 className="fw-bold">🔬 Research Driven</h6>
        <p className="small mb-0">
          Backed by innovation, testing, and quality assurance.
        </p>
      </div>
    </div>

    {/* CTA Buttons */}
      <Link
        to="/about"
        className="btn btn-outline-light px-4 py-2 fw-semibold"
      >
        Learn More About Us
      </Link>
    </div>
  </div>

      {/* PRODUCT LIST */}
      <div className="container py-5">
        <div className="text-center mb-4">
          <h3 className="fw-bold">Our Product Ranges</h3>
        </div>

        {/* Category Buttons */}
       {/* Category Buttons */}
<div className="text-center mb-4 d-flex flex-wrap justify-content-center">
  {uniqueCategories.map((cat) => (
    <button
      key={cat}
      className={`btn mx-2 mb-3 ${
        selectedCategory === cat ? "btn-primary" : "btn-outline-primary"
      }`}
      onClick={() => setSelectedCategory(cat)}
    >
      {cat}
    </button>
  ))}
</div>


        {/* Product Cards */}
        <div className="row g-4">
          {filteredProducts.map((product) => (
            <div key={product.id} className="col-lg-3 col-md-4 col-sm-6">
              <div style={cardStyle}>
                <h5 className="fw-bold">{product.name}</h5>
                <small className="text-muted">{product.category}</small>
                <p>{product.description}</p>

                <ul style={{ textAlign: "left" }}>
                  {product.features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ProductsPage;
