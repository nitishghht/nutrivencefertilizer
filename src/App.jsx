import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from "./Components/Nav/Nav";
import Home from "./Components/Pages/Index";
import Results from "./Components/Pages/Results";
import Shop from "./Components/Pages/Shop";
import About from "./Components/Pages/About";
import WhyUs from "./Components/Pages/WhyUs";
import Contact from "./Components/Pages/Contact";
import ProductDetailes from "./Components/Pages/ProductDetailes";
import Footer from "./Components/Footer/Footer";
import ScrollToTop from "./Components/Pages/ScrollToTop";

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductDetailes />} />
        <Route path="/results" element={<Results />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/Results" element={<Results />} />
        <Route path="/about" element={<About />} />
        <Route path="/why-us" element={<WhyUs />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
            < Footer />
    </Router>
  );
};

export default App;
