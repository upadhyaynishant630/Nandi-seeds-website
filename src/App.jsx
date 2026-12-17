import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import FloatingSocial from "./component/FloatingSocial";
import ScrollToTop from "./component/ScrollToTop";
import ScrollAnimator from "./component/ScrollAnimator";

import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Dealers from "./pages/Dealers";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import { getProductBySlug } from "./data/products";
import { BIOLOGICAL_LABEL } from "./data/siteData";

import "./App.css";

function LegacyProductsRedirect() {
  const location = useLocation();
  const legacyCategory = new URLSearchParams(location.search).get("category");
  const isLegacyBiologicalPage =
    location.pathname === "/products" &&
    (legacyCategory === "Biology Seeds" || legacyCategory === BIOLOGICAL_LABEL);
  const legacySlug = location.pathname.split("/")[2];
  const legacyProduct = getProductBySlug(legacySlug);
  const targetBase =
    isLegacyBiologicalPage || legacyProduct?.category === BIOLOGICAL_LABEL
      ? "/biological"
      : "/seeds";
  const pathname = location.pathname.replace(/^\/products(?=\/|$)/, targetBase);

  return (
    <Navigate
      to={{ pathname, search: location.search, hash: location.hash }}
      replace
    />
  );
}

/* =========================================================
   App
   Root layout: global chrome (skip link, navbar, floating
   rail, footer) wrapped around the route table.
========================================================= */

function App() {
  return (
    <div className="app">
      {/* =================================================
          ACCESSIBILITY SKIP LINK
      ================================================= */}

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {/* =================================================
          RESET SCROLL ON ROUTE CHANGE
      ================================================= */}

      <ScrollToTop />
      <ScrollAnimator />

      {/* =================================================
          HEADER
      ================================================= */}

      <Navbar />

      {/* =================================================
          PAGE CONTENT
      ================================================= */}

      <main id="main" className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/seeds" element={<Products />} />
          <Route path="/biological" element={<Products isBiological />} />

          <Route path="/seeds/:slug" element={<ProductDetail />} />
          <Route path="/biological/:slug" element={<ProductDetail />} />
          <Route path="/products" element={<LegacyProductsRedirect />} />
          <Route path="/products/:slug" element={<LegacyProductsRedirect />} />

          <Route path="/agri-solutions" element={<Services />} />
          <Route
            path="/services"
            element={<Navigate to="/agri-solutions" replace />}
          />

          <Route path="/gallery" element={<Gallery />} />

          <Route path="/dealers" element={<Dealers />} />

          <Route path="/contact" element={<Contact />} />

          {/* =============================================
              FALLBACK
          ============================================= */}

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* =================================================
          FOOTER
      ================================================= */}

      <Footer />

      {/* =================================================
          FLOATING QUICK ACTIONS
      ================================================= */}

      <FloatingSocial />
    </div>
  );
}

export default App;
