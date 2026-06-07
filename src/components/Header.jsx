import React from 'react';
import { Phone, Mail, Facebook, Instagram, Sun, Moon, LayoutDashboard } from 'lucide-react';

export default function Header({ theme, toggleTheme, currentView, setView }) {
  return (
    <header className="emerald-gradient-bg text-white py-4 px-6 border-b border-gold-600 border-opacity-30">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Logo and Brand Banner */}
        <div className="flex items-center gap-4">
          <img 
            src="/assets/logo.png" 
            alt="Utsav Greens Logo" 
            className="w-16 h-16 md:w-20 md:h-20 object-contain rounded-full border-2 border-gold-500 bg-white p-0.5" 
          />
          <div className="flex flex-col">
            <img 
              src="/assets/utsav-greens-banner.png" 
              alt="Utsav Greens" 
              className="h-10 md:h-14 object-contain filter brightness-110" 
            />
            <span className="text-gold-400 font-serif italic text-sm md:text-base mt-0.5 tracking-wider text-center md:text-left">
               उत्सव ग्रीन्स — Your Perfect Celebration Destination
            </span>
          </div>
        </div>

        {/* Contact and Utility Info */}
        <div className="flex flex-col items-center md:items-end gap-3">
          {/* Contact Details */}
          <div className="hidden lg:flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2 text-stone-200">
              <Phone className="w-4 h-4 text-gold-500" />
              <div>
                <p className="font-semibold text-white">+91 9415143258</p>
                <p className="text-xs">+91 9005379039</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-stone-200">
              <Mail className="w-4 h-4 text-gold-500" />
              <div>
                <p className="font-semibold text-white">utsav.greens@gmail.com</p>
                <p className="text-xs">Bharatkoop, Chitrakoot</p>
              </div>
            </div>
          </div>

          {/* Socials & Theme Toggle & Dashboard Link */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <a 
                href="https://www.facebook.com/61568294933132" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-stone-800 bg-opacity-40 rounded-full border border-stone-700 hover:border-gold-500 hover:text-gold-500 transition-colors"
                title="Facebook Page"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="https://instagram.com/utsavgreens" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-stone-800 bg-opacity-40 rounded-full border border-stone-700 hover:border-gold-500 hover:text-gold-500 transition-colors"
                title="Instagram Page"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>

            {/* Vertical Separator */}
            <div className="h-6 w-px bg-stone-700"></div>

            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2 bg-stone-800 bg-opacity-40 rounded-full border border-stone-700 hover:border-gold-500 hover:text-gold-500 text-stone-200 transition-colors cursor-pointer"
              title={theme === 'light' ? 'Dark Luxury Theme' : 'Light Theme'}
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            {/* Dashboard Navigation */}
            <button
              onClick={() => setView(currentView === 'client' ? 'admin' : 'client')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                currentView === 'admin' 
                  ? 'bg-gold-500 text-stone-900 border-gold-400 hover:bg-gold-400' 
                  : 'bg-stone-800 bg-opacity-40 text-stone-200 border-stone-700 hover:border-gold-500 hover:text-gold-500'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              {currentView === 'admin' ? 'Exit Dashboard' : 'Owner Area'}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
