import React from "react";

const Contact = () => {
  return (
    <>
      {/* Hero Section */}
      <div
        className="hero hero-wrap d-flex align-items-center justify-content-center text-center"
        style={{
          background: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1500&q=80') center/cover no-repeat",
          height: "65vh",
          color: "white",
        }}
      >
        <div className="hero-content text-center">
          <h5 className="text-uppercase fw-semibold mb-2 text-light">
            Get in Touch
          </h5>
          <h1 className="fw-bold display-5">We’d Love to Hear from You</h1>
          <p className="mt-3 text-light">
            Have questions about our products or want to partner with us? <br />
            Reach out and our team will get back to you soon.
          </p>
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="contact-section py-5 my-5">
        <div className="container">
          <div className="section-title mb-5 text-center">
            <h2 className="fw-semibold fs-1">Contact Us</h2>
            <p className="text-muted">
              Fill out the form below and we’ll respond within 24 hours.
            </p>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-8 col-md-10">
              <form
  action="https://formspree.io/f/xpwovoqo"  // Replace with your endpoint
  method="POST"
  className="contact-form p-4 rounded-4 shadow-sm bg-white"
  style={{
    borderTop: "4px solid #2d8a47",
    transition: "0.3s",
  }}
>
  <div className="row">
    <div className="col-md-6 mb-4">
      <label className="form-label fw-semibold">Full Name</label>
      <input
        type="text"
        name="name"
        className="form-control p-3"
        placeholder="Enter your name"
        required
      />
    </div>

    <div className="col-md-6 mb-4">
      <label className="form-label fw-semibold">Email Address</label>
      <input
        type="email"
        name="email"
        className="form-control p-3"
        placeholder="Enter your email"
        required
      />
    </div>

    <div className="col-md-6 mb-4">
      <label className="form-label fw-semibold">Phone Number</label>
      <input
        type="text"
        name="phone"
        className="form-control p-3"
        placeholder="Enter your phone number"
      />
    </div>

    <div className="col-md-6 mb-4">
      <label className="form-label fw-semibold">Subject</label>
      <input
        type="text"
        name="subject"
        className="form-control p-3"
        placeholder="Enter subject"
      />
    </div>

    <div className="col-12 mb-4">
      <label className="form-label fw-semibold">Message</label>
      <textarea
        className="form-control p-3"
        name="message"
        rows="5"
        placeholder="Write your message..."
        required
      ></textarea>
    </div>

    <div className="col-12 text-center">
      <button
        type="submit"
        className="btn hero-btn px-5 py-3 fw-semibold"
        style={{
          backgroundColor: "#2d8a47",
          color: "#fff",
          borderRadius: "30px",
          transition: "0.3s",
        }}
        onMouseOver={(e) =>
          (e.target.style.backgroundColor = "#1f6332")
        }
        onMouseOut={(e) =>
          (e.target.style.backgroundColor = "#2d8a47")
        }
      >
        Send Message
      </button>
    </div>
  </div>
</form>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Info Section */}
     
    </>
  );
};

export default Contact;
