import React from 'react';
import { Navbar, Hero, TrustStrip } from './components/HeaderSections';
import { ProblemSolution, Services, WhyChooseUs, Process } from './components/ContentSections';
import { CostEstimator, CaseStudies, About, Testimonials, LeadCapture, FinalCTA, Footer } from './components/ConversionSections';

function App() {
  return (
    <div className="antialiased text-brand-charcoal">
      <Navbar />
      
      <main>
        <Hero />
        <TrustStrip />
        <ProblemSolution />
        <Services />
        <WhyChooseUs />
        <Process />
        <CostEstimator />
        <CaseStudies />
        <About />
        <Testimonials />
        <LeadCapture />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  );
}

export default App;
