import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar, Phone } from 'lucide-react';

export default function Navbar({ currentView, setView }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { label: 'Home', id: 'hero' },
    { label: 'Venues', id: 'venues' },
    { label: 'Pricing Calculator', id: 'booking-calculator' },
    { label: 'Location Map', id: 'location-map' },
    { label: 'Contact', id: 'contact' },
  ];

  // Track active section on scroll
  useEffect(() => {
    if (currentView !== 'client') return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  const handleLinkClick = (id) => {
    setIsOpen(false);
    setView('client');
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <nav className="sticky top-0 z-50 bg-stone-900 text-white border-b border-stone-800 shadow-md">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Left Links for Client View */}
        {currentView === 'client' ? (
          <div className="hidden md:flex items-center gap-6 h-full">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`text-sm font-semibold tracking-wide transition-colors h-full px-1 border-b-2 cursor-pointer flex items-center hover:text-gold-400 ${
                  activeSection === link.id ? 'border-gold-500 text-gold-400' : 'border-transparent text-stone-300'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-gold-500 font-serif italic font-bold">Utsav Greens Management Dashboard</span>
          </div>
        )}

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={() => handleLinkClick('booking-calculator')}
            className="flex items-center gap-2 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-600 text-stone-900 font-bold text-xs py-2 px-4 rounded-full shadow-lg border border-gold-400 cursor-pointer transition-all hover:scale-105"
          >
            <Calendar className="w-3.5 h-3.5" />
            Book / Check Price
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center justify-between w-full">
          <span className="text-gold-500 font-serif italic text-sm font-bold">
            {currentView === 'client' ? ' उत्सव ग्रीन्स' : 'Manager Panel'}
          </span>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1 hover:text-gold-500 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && currentView === 'client' && (
        <div className="md:hidden bg-stone-950 border-t border-stone-800 py-3 px-6 animate-fade-in-up">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`text-left text-sm py-2 font-semibold transition-colors cursor-pointer border-b border-stone-900 ${
                  activeSection === link.id ? 'text-gold-400' : 'text-stone-300'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleLinkClick('booking-calculator')}
              className="mt-2 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-gold-600 to-gold-500 text-stone-900 font-bold text-sm py-2.5 px-4 rounded-lg shadow-lg"
            >
              <Calendar className="w-4 h-4" />
              Book / Check Price
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
