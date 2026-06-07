import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Heart } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-stone-950 text-stone-300 border-t border-stone-800 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
        {/* Brand Foyer: Col 1 */}
        <div className="md:col-span-5 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <img 
              src="/assets/logo.png" 
              alt="Utsav Greens Logo" 
              className="w-12 h-12 rounded-full border border-gold-500 bg-white p-0.5" 
            />
            <h3 className="font-serif text-xl font-bold text-white tracking-wide">
              Utsav Greens
            </h3>
          </div>
          <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
            उत्सव ग्रीन्स offers high-quality facilities for luxury weddings, receptions, birthday functions, and corporate meets in Bharatkoop, Chitrakoot. Enjoy spacious lawns, elegant banquets, and modern, well-furnished rooms.
          </p>
          {/* Socials */}
          <div className="flex items-center gap-3 mt-2">
            <a 
              href="https://www.facebook.com/61568294933132" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 bg-stone-900 rounded-full border border-stone-850 hover:border-gold-500 hover:text-gold-500 transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a 
              href="https://instagram.com/utsavgreens" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 bg-stone-900 rounded-full border border-stone-850 hover:border-gold-500 hover:text-gold-500 transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links: Col 2 */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <h4 className="text-sm font-serif font-bold text-white uppercase tracking-wider border-b border-stone-800 pb-2">
            Useful Links
          </h4>
          <ul className="text-xs flex flex-col gap-2.5">
            <li>
              <button 
                onClick={() => scrollToSection('hero')} 
                className="hover:text-gold-400 hover:underline text-left cursor-pointer"
              >
                Back to Top
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('venues')} 
                className="hover:text-gold-400 hover:underline text-left cursor-pointer"
              >
                Our Venues & Rooms
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('booking-calculator')} 
                className="hover:text-gold-400 hover:underline text-left cursor-pointer"
              >
                Live Booking Estimator
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('location-map')} 
                className="hover:text-gold-400 hover:underline text-left cursor-pointer"
              >
                Get Location & Directions
              </button>
            </li>
          </ul>
        </div>

        {/* Contact Info: Col 3 */}
        <div className="md:col-span-4 flex flex-col gap-4">
          <h4 className="text-sm font-serif font-bold text-white uppercase tracking-wider border-b border-stone-800 pb-2">
            Contact Details
          </h4>
          <ul className="text-xs flex flex-col gap-3.5">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
              <span>
                National Highway, Bharatkoop,<br />
                Chitrakoot, Uttar Pradesh - 210201
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
              <div>
                <p>+91 9415143258</p>
                <p className="mt-0.5">+91 9005379039</p>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
              <span>utsav.greens@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto border-t border-stone-850 pt-6 text-center text-[10px] text-stone-500 flex flex-col sm:flex-row justify-between items-center gap-3">
        <p>&copy; {new Date().getFullYear()} Utsav Greens - उत्सव ग्रीन्स. All Rights Reserved.</p>
        <p className="flex items-center gap-1">
          Designed with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> for Memorable Events.
        </p>
      </div>
    </footer>
  );
}
