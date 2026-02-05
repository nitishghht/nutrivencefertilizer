import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  // ✅ Add hero background style
  const heroStyle = {
    background:
      "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://via.placeholder.com/1920x600') center/cover no-repeat",
    backgroundAttachment: "fixed",
  };

  // Product data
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
      name: "Calcium Nitrate",
      category: "Specialty Fertilizers",
      description: "Provides calcium and nitrogen for strong cell walls",
      image:
        "https://via.placeholder.com/300x300/1f6332/ffffff?text=Calcium+Nitrate",
      features: ["Cell Strength", "Disease Resistant", "Quality Fruit"],
    },
    {
      id: 3,
      name: "Micronutrient Mix",
      category: "Micronutrients",
      description: "Complete blend of essential trace elements",
      image: "https://via.placeholder.com/300x300/3fa055/ffffff?text=Micro+Mix",
      features: ["Chelated Form", "Complete Nutrition", "Easy Absorption"],
    },
    {
      id: 4,
      name: "Organic Bio Fertilizer",
      category: "Organic Solutions",
      description: "100% organic, eco-friendly plant nutrition",
      image:
        "https://via.placeholder.com/300x300/2d8a47/ffffff?text=Bio+Organic",
      features: ["100% Organic", "Eco-Friendly", "Soil Health"],
    },
  ];

  const categories = [
    "All",
    "NPK Fertilizers",
    "Specialty Fertilizers",
    "Micronutrients",
    "Organic Solutions",
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? productsData
      : productsData.filter((p) => p.category === selectedCategory);

  return (
    <>
      {/* Hero Section */}
      <div className="hero">
        <Swiper
          slidesPerView={1}
          spaceBetween={0}
          modules={[Autoplay, EffectFade]}
          effect="fade"
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
        >
          <SwiperSlide>
            <div className="hero-wrap">
              <div className="hero-content text-center">
                <h5>Products of Interest</h5>
                <h1>Impactful & Clear</h1>
                <p>
                  Empowering Farmers with Innovative, Sustainable, and
                  High-Quality Plant Nutrition.
                </p>
                <Link
                  to="/contact"
                  className="btn hero-btn mt-3"
                  style={{
                    backgroundColor: "#28a745",
                    border: "none",
                    color: "#fff",
                    textDecoration: "none",
                  }}
                >
                  Contact Now
                </Link>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="hero-wrap hero-wrap4">
              <div className="hero-content text-center">
                <h5>Empowering Farmers</h5>
                <h1>Modern Plant Nutrition Solutions</h1>
                <p>
                  Through innovation and global expertise, Nutrivence enables
                  farmers to achieve higher yields and sustainable success in
                  every harvest.
                </p>
                <Link
                  to="/contact"
                  className="btn hero-btn mt-3"
                  style={{
                    backgroundColor: "#28a745",
                    border: "none",
                    color: "#fff",
                    textDecoration: "none",
                  }}
                >
                  Contact Now
                </Link>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      {/* About Hero Section */}
<div
  className="about-hero text-white text-center d-flex align-items-center justify-content-center"
  style={{
    minHeight: "70vh",
    background: "linear-gradient(135deg, #1b5e20 0%, #43a047 100%)",
    padding: "60px 20px",
    position: "relative",
    overflow: "hidden",
  }}
>
  {/* Animated overlay for subtle effect */}
  <div
    className="overlay"
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background:
        "radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, transparent 70%)",
      animation: "pulse 6s ease-in-out infinite",
    }}
  ></div>

  <div
    className="container position-relative"
    style={{
      zIndex: 2,
      animation: "fadeInUp 1.5s ease-in-out",
    }}
  >
    <h5
      className="text-uppercase mb-3"
      style={{ letterSpacing: "3px", fontSize: "15px", opacity: 0.9 }}
    >
      Who We Are
    </h5>
    <h1
      className="display-5 fw-bold mb-4"
      style={{
        lineHeight: "1.3",
        textShadow: "2px 2px 6px rgba(0,0,0,0.3)",
      }}
    >
      Nurturing Growth, Empowering Farmers,  
      <br /> Sustaining the Future.
    </h1>
    <p
      className="lead mx-auto"
      style={{
        maxWidth: "750px",
        fontSize: "18px",
        lineHeight: "1.8",
        opacity: 0.95,
      }}
    >
      At <strong>Nutrivence Fertilizer Pvt. Ltd.</strong>, we combine
      innovation and sustainability to deliver nutrient-rich fertilizers that
      boost soil health, increase yields, and support eco-friendly farming.
      Our mission is to make agriculture more efficient, resilient, and
      sustainable — one crop at a time.
    </p>

    <Link
      to="/products"
      className="btn btn-light mt-4 px-4 py-2 fw-semibold"
      style={{
        color: "#2e7d32",
        borderRadius: "30px",
        transition: "all 0.3s ease",
      }}
      onMouseOver={(e) => (e.target.style.backgroundColor = "#c8e6c9")}
      onMouseOut={(e) => (e.target.style.backgroundColor = "#fff")}
    >
      Explore Our Products
    </Link>
  </div>

  {/* Keyframe Animations */}
  <style>
    {`
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(40px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes pulse {
        0%, 100% {
          opacity: 0.6;
          transform: scale(1);
        }
        50% {
          opacity: 1;
          transform: scale(1.05);
        }
      }
    `}
  </style>
</div>

    </>
  );
};

export default Index;
