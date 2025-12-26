import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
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
import { featuredProducts, weeklyOffers } from "./data/mock";

const HomePage = () => {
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
        />
        <ProductsSection 
          id="ofertas"
          title="Ofertas da Semana"
          subtitle="Aproveite os melhores preços"
          products={weeklyOffers}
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
