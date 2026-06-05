import React from 'react';
import Hero from './Hero';
import Services from './Services';
import ProjectsSection from './ProjectsSection';
import AboutUs from './AboutUs';
import QuoteCalculator from './QuoteCalculator';
import Testimonials from './Testimonials';

interface HomeProps {
  onOpenQuote: (initialType?: string) => void;
}

export default function Home({ onOpenQuote }: HomeProps) {
  return (
    <>
      <Hero onOpenQuote={onOpenQuote} />
      <Services onOpenQuote={onOpenQuote} />
      <ProjectsSection onOpenQuote={onOpenQuote} limit={6} />
      <Testimonials />
      <QuoteCalculator />
      <AboutUs />
    </>
  );
}
