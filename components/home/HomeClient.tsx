"use client";

import HeroSection from "./sections/HeroSection";
import TrustBar from "./sections/TrustBar";
import ValueProps from "./sections/ValueProps";
import CategoryGrid from "./sections/CategoryGrid";
import WelcomeSection from "./sections/WelcomeSection";
import BrandsSection from "./sections/BrandsSection";
import BestSellersSection from "./sections/BestSellersSection";
import TestimonialsSection from "./sections/TestimonialsSection";
import FinalCTA from "./sections/FinalCTA";

export default function HomeClient() {
  return (
    <div className="bg-black text-white">
      <HeroSection />
      <TrustBar />
      <ValueProps />
      <CategoryGrid />
      <WelcomeSection />
      <BrandsSection />
      {/* <BestSellersSection /> */}
      <TestimonialsSection />
      <FinalCTA />
    </div>
  );
}