import React from 'react';
import { Toaster } from 'sonner';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import TeamSection from '../components/TeamSection';
import EnrollmentSteps from '../components/EnrollmentSteps';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';
import '../styles/aisteth.css';

const LandingPage = () => {
  return (
    <div className="page-container">
      <Toaster position="top-center" richColors />
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <TeamSection />
        <EnrollmentSteps />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;
