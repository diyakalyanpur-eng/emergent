import React from 'react';
import { teamStructure } from '../data/mock';

const accentColors = ['accent-pink', 'accent-blue', 'accent-green'];

const TeamSection = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="text-center">
          <span className="font-mono text-sm" style={{ color: 'var(--text-muted)' }}>
            YOUR TEAM
          </span>
          <h2 className="heading-1" style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>
            Build Your Research Team
          </h2>
          <p className="body-medium" style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--text-secondary)' }}>
            Each participating institution enrolls a complete research team
          </p>
        </div>
        
        <div className="team-grid">
          {teamStructure.map((member, index) => (
            <div key={member.role} className={`team-card feature-card ${accentColors[index % accentColors.length]}`}>
              <div className="team-count">
                {String(member.count).padStart(2, '0')}
              </div>
              <h3 className="heading-3" style={{ marginTop: '0.5rem', marginBottom: '0.25rem' }}>
                {member.role}
              </h3>
              <p className="body-small">
                {member.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="text-center" style={{ marginTop: '2rem' }}>
          <p className="body-small font-mono" style={{ color: 'var(--text-muted)' }}>
            Total Team Size: 5 Members per Institution
          </p>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
