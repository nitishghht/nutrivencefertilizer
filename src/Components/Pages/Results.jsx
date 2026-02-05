import React from "react";

const Results = () => {
  const reviews = [
    {
      id: 1,
      name: "Rajesh Sharma",
      location: "Pune, Maharashtra",
      image:
        "https://randomuser.me/api/portraits/men/45.jpg",
      text: "After using Nutrivence NPK 19:19:19, my tomato yield increased by 40%. The plants are healthier and greener than ever!",
      rating: 5,
    },
    {
      id: 2,
      name: "Priya Patel",
      location: "Surat, Gujarat",
      image:
        "https://randomuser.me/api/portraits/women/47.jpg",
      text: "The Calcium Nitrate worked wonders on my flowers. Strong stems and vibrant colors. Highly recommended!",
      rating: 4,
    },
    {
      id: 3,
      name: "Arun Kumar",
      location: "Nashik, Maharashtra",
      image:
        "https://randomuser.me/api/portraits/men/51.jpg",
      text: "I’ve been using their micronutrient mix for two seasons. My crops are more uniform, and soil health has improved significantly.",
      rating: 5,
    },
    {
      id: 4,
      name: "Sunita Devi",
      location: "Indore, Madhya Pradesh",
      image:
        "https://randomuser.me/api/portraits/women/49.jpg",
      text: "Their organic bio-fertilizer is fantastic. It boosted soil fertility and made my vegetables more vibrant and healthy!",
      rating: 5,
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <div
        className="hero hero-wrap d-flex align-items-center justify-content-center text-center"
        style={{
          background:
            "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1518183214770-9cffbec72538?auto=format&fit=crop&w=1500&q=80') center/cover no-repeat",
          height: "65vh",
          color: "white",
        }}
      >
        <div className="hero-content text-center">
          <h5 className="text-uppercase fw-semibold mb-2 text-light">
            Our Customers Speak
          </h5>
          <h1 className="fw-bold display-5">Results & Reviews</h1>
          <p className="mt-3 text-light">
            Real feedback from farmers and growers who trust Nutrivence for
            quality results.
          </p>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="section-title text-center mb-5">
            <h2 className="fw-semibold fs-1 text-success">What Farmers Say</h2>
            <p className="text-muted">
              See how Nutrivence Fertilizer is transforming agriculture across
              India.
            </p>
          </div>

          <div className="row justify-content-center">
            {reviews.map((review) => (
              <div key={review.id} className="col-md-6 col-lg-4 mb-4">
                <div
                  className="card shadow-sm border-0 h-100"
                  style={{
                    borderTop: "4px solid #2d8a47",
                    borderRadius: "15px",
                    transition: "0.3s",
                  }}
                >
                  <div className="card-body text-center p-4">
                    <img
                      src={review.image}
                      alt={review.name}
                      className="rounded-circle mb-3"
                      width="80"
                      height="80"
                      style={{ objectFit: "cover" }}
                    />
                    <h5 className="fw-bold">{review.name}</h5>
                    <p className="text-muted mb-1">{review.location}</p>

                    {/* Star Rating */}
                    <div className="mb-3">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <span key={i} style={{ color: "#f7b500", fontSize: "1.2rem" }}>
                          ★
                        </span>
                      ))}
                    </div>

                    <p className="text-muted fst-italic">"{review.text}"</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="py-5 text-white text-center"
        style={{
          background:
            "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1500&q=80') center/cover no-repeat",
        }}
      >
        <div className="container">
          <h2 className="fw-bold mb-3">Join the Nutrivence Community</h2>
          <p className="mb-4 fs-5">
            Experience the power of quality fertilizers trusted by thousands of
            farmers across India.
          </p>
          <a
            href="/shop"
            className="btn px-5 py-3 fw-semibold"
            style={{
              backgroundColor: "#2d8a47",
              color: "#fff",
              borderRadius: "30px",
              transition: "0.3s",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#1f6332")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#2d8a47")}
          >
            Explore Products
          </a>
        </div>
      </section>
    </>
  );
};

export default Results;
