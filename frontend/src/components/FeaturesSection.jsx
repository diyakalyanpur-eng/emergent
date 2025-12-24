import React from 'react';
import { Stethoscope, FileText, Activity, Users } from 'lucide-react';
import { programFeatures } from '../data/mock';

const iconMap = {
  Stethoscope,
  FileText,
  Activity,
  Users
};

const accentColors = ['accent-pink', 'accent-blue', 'accent-green', 'accent-orange'];

const FeaturesSection = () => {
  return (
    <section id="program" className="section section-alt">
      <div className="container">
        <div className="text-center">
          <span className="font-mono text-sm" style={{ color: 'var(--text-muted)' }}>
            WHY JOIN
          </span>
          <h2 className="heading-1" style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>
            Be Part of Healthcare Innovation
          </h2>
          <p className="body-medium" style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--text-secondary)' }}>
            Bridge the gap between research, evidence-based medicine, and clinical practice
          </p>
        </div>
        
        <div className="feature-grid">
          {programFeatures.map((feature, index) => {
            const IconComponent = iconMap[feature.icon];
            return (
              <div key={feature.id} className={`feature-card ${accentColors[index % accentColors.length]}`}>
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-4" 
                  style={{ background: 'rgba(255, 255, 255, 0.6)' }}
                >
                  <IconComponent size={24} style={{ color: 'var(--text-primary)' }} />
                </div>
                <h3 className="heading-3" style={{ marginBottom: '0.5rem' }}>
                  {feature.title}
                </h3>
                <p className="body-small">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
