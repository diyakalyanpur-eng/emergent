import React from 'react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header-nav">
      <div className="flex items-center gap-2">
        <span className="text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
          AiSteth
        </span>
        <span className="text-xs font-mono px-2 py-0.5 rounded-full" style={{ background: 'var(--accent-pink-200)' }}>
          RX
        </span>
      </div>
      
      <nav className="hidden md:flex items-center gap-6">
        <a href="#program" className="body-small hover:opacity-70 transition-opacity" style={{ textDecoration: 'none' }}>
          Program
        </a>
        <a href="#enrollment" className="body-small hover:opacity-70 transition-opacity" style={{ textDecoration: 'none' }}>
          Enrollment
        </a>
        <a href="#apply" className="btn-primary">
          Request Invite
        </a>
      </nav>
      
      <button 
        className="md:hidden p-2" 
        onClick={() => setMenuOpen(!menuOpen)}
        style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
      
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white p-4 md:hidden shadow-lg">
          <nav className="flex flex-col gap-4">
            <a href="#program" className="body-medium" onClick={() => setMenuOpen(false)}>Program</a>
            <a href="#enrollment" className="body-medium" onClick={() => setMenuOpen(false)}>Enrollment</a>
            <a href="#apply" className="btn-primary w-full" onClick={() => setMenuOpen(false)}>Request Invite</a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
