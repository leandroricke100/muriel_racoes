import React, { useState, useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import CategoriesSection from "./components/CategoriesSection";
import ProductsSection from "./components/ProductsSection";
import PharmacySection from "./components/PharmacySection";
import BenefitsSection from "./components/BenefitsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import AdminLogin from "./components/admin/AdminLogin";
import AdminDashboard from "./components/admin/AdminDashboard";
import { featuredProducts as mockFeatured, weeklyOffers as mockOffers } from "./data/mock";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${BACKEND_URL}/api/products`);
        if (response.data && response.data.length > 0) {
          setProducts(response.data);
        } else {
          // Use mock data if no products in DB
          setProducts([...mockFeatured, ...mockOffers]);
        }
      } catch (err) {
        console.log('Using mock data');
        setProducts([...mockFeatured, ...mockOffers]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Split products for display
  const featuredProducts = products.slice(0, 6);
  const weeklyOffers = products.slice(6, 10).length > 0 ? products.slice(6, 10) : products.slice(0, 4);

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <CategoriesSection />
        <ProductsSection 
          id="mais-vendidos"
          title="Mais Vendidos"
          subtitle="Os produtos favoritos dos nossos clientes"
          products={featuredProducts}
          loading={loading}
        />
        <ProductsSection 
          id="ofertas"
          title="Ofertas da Semana"
          subtitle="Aproveite os melhores preços"
          products={weeklyOffers}
          loading={loading}
        />
        <PharmacySection />
        <BenefitsSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
