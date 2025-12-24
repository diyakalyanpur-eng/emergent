import React from 'react';
import { enrollmentSteps } from '../data/mock';
import { CheckCircle } from 'lucide-react';

const EnrollmentSteps = () => {
  return (
    <section id="enrollment" className="section section-alt">
      <div className="container">
        <div className="text-center">
          <span className="font-mono text-sm" style={{ color: 'var(--text-muted)' }}>
            HOW IT WORKS
          </span>
          <h2 className="heading-1" style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>
            Your Path to Publication
          </h2>
          <p className="body-medium" style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--text-secondary)' }}>
            From application to research publication in 5 simple steps
          </p>
        </div>
        
        <div className="steps-container" style={{ maxWidth: '700px', margin: '3rem auto 0' }}>
          {enrollmentSteps.map((step, index) => (
            <div 
              key={step.step} 
              className="step-item"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="step-number">
                {step.step}
              </div>
              <div>
                <h3 className="heading-3" style={{ marginBottom: '0.25rem' }}>
                  {step.title}
                </h3>
                <p className="body-small" style={{ margin: 0 }}>
                  {step.description}
                </p>
              </div>
              {index < enrollmentSteps.length - 1 && (
                <CheckCircle 
                  size={20} 
                  className="hidden md:block ml-auto" 
                  style={{ color: 'var(--accent-green-200)', opacity: 0.6 }} 
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EnrollmentSteps;
