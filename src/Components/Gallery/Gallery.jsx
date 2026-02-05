// src/Pages/GalleryPage/GalleryPage.jsx
import React from "react";
import LightGallery from "lightgallery/react";

// Import LightGallery styles
import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";
import "lightgallery/css/lg-autoplay.css";
import "lightgallery/css/lg-fullscreen.css";
import "lightgallery/css/lg-share.css";
import "lightgallery/css/lg-rotate.css";

// Import LightGallery plugins
import lgThumbnail from "lightgallery/plugins/thumbnail";
import lgZoom from "lightgallery/plugins/zoom";
import lgAutoplay from "lightgallery/plugins/autoplay";
import lgFullscreen from "lightgallery/plugins/fullscreen";
import lgShare from "lightgallery/plugins/share";
import lgRotate from "lightgallery/plugins/rotate";

// Import product images
import Product_2 from "../../Products/Product-2.png";
import Product_3 from "../../Products/Product-3.png";
import Product_4 from "../../Products/Product-4.png";
import Product_5 from "../../Products/Product-5.png";
import Product_6 from "../../Products/Product-6.png";
import Product_7 from "../../Products/Product-7.png";
import Product_8 from "../../Products/Product-8.png";
import Product_9 from "../../Products/Product-9.png";
import Product_10 from "../../Products/Product-10.png";

// Image array
const images = [
  { src: Product_2, alt: "Product 2" },
  { src: Product_3, alt: "Product 3" },
  { src: Product_4, alt: "Product 4" },
  { src: Product_5, alt: "Product 5" },
  { src: Product_6, alt: "Product 6" },
  { src: Product_7, alt: "Product 7" },
  { src: Product_8, alt: "Product 8" },
  { src: Product_9, alt: "Product 9" },
  { src: Product_10, alt: "Product 10" },
];

const GalleryPage = () => {
  const onInit = () => {
    console.log("lightGallery has been initialized");
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1 style={{ marginBottom: "30px", color: "#2d8a47" }}>
        Product Image Gallery
      </h1>
      <LightGallery
        onInit={onInit}
        speed={500}
        plugins={[lgThumbnail, lgZoom, lgAutoplay, lgFullscreen, lgRotate, lgShare]}
      >
        {images.map((image, index) => (
          <a href={image.src} key={index}>
            <img
              src={image.src}
              alt={image.alt}
              style={{
                width: "180px",
                height: "180px",
                objectFit: "cover",
                margin: "8px",
                borderRadius: "8px",
                cursor: "pointer",
                boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
                transition: "transform 0.3s",
              }}
              onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />
          </a>
        ))}
      </LightGallery>
    </div>
  );
};

export default GalleryPage;
