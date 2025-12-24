import React from 'react';
import { ExternalLink } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-lg font-semibold">AiSteth</span>
            <span 
              className="text-xs px-2 py-0.5 rounded-full ml-2" 
              style={{ background: 'rgba(255, 255, 255, 0.2)' }}
            >
              RX
            </span>
          </div>
          
          <div className="flex items-center gap-6">
            <a 
              href="https://aisteth.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm"
            >
              Visit AiSteth.com
              <ExternalLink size={14} />
            </a>
          </div>
          
          <p className="text-sm" style={{ opacity: 0.7 }}>
            © {currentYear} AiSteth. All rights reserved.
          </p>
        </div>
        
        <div className="mt-6 pt-6" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <p className="text-xs" style={{ opacity: 0.5 }}>
            This is an invite-only program for Faculty members of Medical Colleges in India.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
