// src/App.jsx
import React from "react";
import Navbar from "./components/Navbar";
import HeroSlider from "./components/HeroSlider";
import IconFeatures from "./components/IconFeatures";
import BlogSection from "./components/BlogSection";
import Testimonials from "./components/Testimonials";
import StatsSection from "./components/StatsSection";
import PortfolioSection from "./components/PortfolioSection";
import TeamSection from "./components/TeamSection";
import ProductsSection from "./components/ProductsSection";
import ClientsSection from "./components/ClientsSection";
import Footer from "./components/Footer";import SolutionsSection from "./components/SolutionsSection";





const App = () => {
  return (
    <div className="app">
      <Navbar />
      <main>
        <HeroSlider />
        <IconFeatures />
        <BlogSection />
        <Testimonials />
        <PortfolioSection />
        <StatsSection />
        <TeamSection />
        <ProductsSection />
        <ClientsSection />
        <SolutionsSection /> {/* our clients strip */}
      </main>
      <Footer />
    </div>
  );
};

export default App;
