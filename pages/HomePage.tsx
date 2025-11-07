
import React from 'react';
import Hero from '../components/Hero';
import FeaturesSection from '../components/FeaturesSection';
import TestimonialsSection from '../components/TestimonialsSection';
import IntegrationsSection from '../components/IntegrationsSection';
import PricingPreviewSection from '../components/PricingPreviewSection';
import FinalCTA from '../components/FinalCTA';

const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <FeaturesSection />
      <TestimonialsSection />
      <PricingPreviewSection />
      <IntegrationsSection />
      <FinalCTA />
    </>
  );
};

export default HomePage;
