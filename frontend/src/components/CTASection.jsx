import React, { useState } from 'react';
import { offerDetails } from '../data/mock';
import { Clock, Send, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

const CTASection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    institution: '',
    specialization: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Mock submission - simulates API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Store in localStorage for mock purposes
    const submissions = JSON.parse(localStorage.getItem('aisteth_submissions') || '[]');
    submissions.push({ ...formData, timestamp: new Date().toISOString() });
    localStorage.setItem('aisteth_submissions', JSON.stringify(submissions));
    
    setLoading(false);
    setSubmitted(true);
    toast.success('Your invitation request has been submitted!');
  };

  return (
    <section id="apply" className="section">
      <div className="container">
        {/* Limited Offer Box */}
        <div className="offer-box">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Clock size={20} style={{ color: 'var(--accent-orange-400)' }} />
            <span className="font-mono text-sm" style={{ color: 'var(--text-muted)' }}>LIMITED TIME OFFER</span>
          </div>
          <h2 className="heading-1" style={{ marginBottom: '0.5rem' }}>
            Only {offerDetails.spots} Spots Available
          </h2>
          <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
            For Top Cardiologists & Pulmonologists in Medical Colleges across India
          </p>
          <div className="offer-dates">
            <div className="date-badge">
              <span className="body-small" style={{ color: 'var(--text-muted)' }}>From</span>
              <p className="heading-3" style={{ margin: 0 }}>{offerDetails.startDate}</p>
            </div>
            <span className="heading-2" style={{ color: 'var(--text-muted)' }}>→</span>
            <div className="date-badge">
              <span className="body-small" style={{ color: 'var(--text-muted)' }}>Until</span>
              <p className="heading-3" style={{ margin: 0 }}>{offerDetails.endDate}</p>
            </div>
          </div>
        </div>
        
        {/* Registration Form */}
        <div className="text-center" style={{ marginTop: '4rem' }}>
          <h2 className="heading-1" style={{ marginBottom: '1rem' }}>
            Request Your Invitation
          </h2>
          <p className="body-medium" style={{ maxWidth: '500px', margin: '0 auto 2rem', color: 'var(--text-secondary)' }}>
            Fill in your details and we'll review your application for the clinical study program
          </p>
        </div>
        
        {!submitted ? (
          <form className="invite-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="form-input"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              className="form-input"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="institution"
              placeholder="Medical College / Institution"
              className="form-input"
              value={formData.institution}
              onChange={handleChange}
              required
            />
            <select
              name="specialization"
              className="form-input"
              value={formData.specialization}
              onChange={handleChange}
              required
              style={{ cursor: 'pointer' }}
            >
              <option value="" disabled>Select Specialization</option>
              <option value="cardiology">Cardiology</option>
              <option value="pulmonology">Pulmonology</option>
              <option value="both">Both</option>
            </select>
            <button 
              type="submit" 
              className="btn-primary" 
              disabled={loading}
              style={{ marginTop: '0.5rem', opacity: loading ? 0.7 : 1 }}
            >
              {loading ? (
                'Submitting...'
              ) : (
                <>
                  Submit Request
                  <Send size={16} style={{ marginLeft: '0.5rem' }} />
                </>
              )}
            </button>
          </form>
        ) : (
          <div 
            className="invite-form text-center p-8 rounded-lg" 
            style={{ background: 'var(--accent-green-200)' }}
          >
            <CheckCircle size={48} style={{ color: 'var(--text-primary)', margin: '0 auto 1rem' }} />
            <h3 className="heading-2" style={{ marginBottom: '0.5rem' }}>
              Application Received!
            </h3>
            <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
              Thank you for your interest. We'll review your application and get back to you soon.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default CTASection;
