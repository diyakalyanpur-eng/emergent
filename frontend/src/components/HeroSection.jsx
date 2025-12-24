import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { offerDetails } from '../data/mock';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-content fade-in-up">
        <div className="hero-badge">
          <Sparkles size={14} />
          <span>Limited Spots Available</span>
        </div>
        
        <h1 className="heading-hero" style={{ marginBottom: '1.5rem' }}>
          Top 100 Cardiologists &<br />Pulmonologists in India
        </h1>
        
        <p className="body-large" style={{ maxWidth: '600px', margin: '0 auto 1rem', color: 'var(--text-secondary)' }}>
          Join an exclusive clinical study for AI/ML applications in Healthcare.
          Be part of groundbreaking research with AiSteth Rx.
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <span className="font-mono text-sm px-3 py-1 rounded-full" style={{ background: 'var(--accent-blue-200)' }}>
            {offerDetails.studyDuration}
          </span>
          <span className="font-mono text-sm px-3 py-1 rounded-full" style={{ background: 'var(--accent-green-200)' }}>
            {offerDetails.patientTarget}
          </span>
          <span className="font-mono text-sm px-3 py-1 rounded-full" style={{ background: 'var(--accent-purple-200)' }}>
            Publication Ready
          </span>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#apply" className="btn-primary">
            Request Invitation
            <ArrowRight size={16} style={{ marginLeft: '0.5rem' }} />
          </a>
          <a href="#program" className="btn-secondary">
            Learn More
          </a>
        </div>
        
        <div className="mt-12 p-4 rounded-lg" style={{ background: 'rgba(255, 255, 255, 0.5)', backdropFilter: 'blur(4px)' }}>
          <p className="font-mono text-sm" style={{ color: 'var(--text-primary)' }}>
            <span style={{ fontWeight: '600' }}>Limited Offer:</span> {offerDetails.startDate} to {offerDetails.endDate}
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
