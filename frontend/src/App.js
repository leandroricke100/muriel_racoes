import React from "react";
import "./App.css";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import CategoriesSection from "./components/CategoriesSection";
import NeedsSection from "./components/NeedsSection";
import ProductsSection from "./components/ProductsSection";
import PharmacySection from "./components/PharmacySection";
import BenefitsSection from "./components/BenefitsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import EducationalSection from "./components/EducationalSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import { featuredProducts, weeklyOffers } from "./data/mock";

function App() {
  return (
    <div className="App">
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
        <NeedsSection />
        <ProductsSection 
          id="ofertas"
          title="Ofertas da Semana"
          subtitle="Aproveite os melhores preços"
          products={weeklyOffers}
        />
        <PharmacySection />
        <BenefitsSection />
        <TestimonialsSection />
        <EducationalSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
