import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Navbar from './components/Navbar';
import HeroCarousel from './components/HeroCarousel';
import VenuesSection from './components/VenuesSection';
import BookingSystem from './components/BookingSystem';
import LocationMap from './components/LocationMap';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';
import { Calendar, MessageCircle } from 'lucide-react';

// Seed mock inquiries if LocalStorage is empty
const MOCK_INQUIRIES = [
  {
    id: '1717800000001',
    name: 'Ramesh Kumar Dwivedi',
    phone: '9876543210',
    email: 'ramesh.dwivedi@gmail.com',
    eventDate: '2026-11-20',
    eventType: 'wedding',
    guestCount: 500,
    venues: ['Grand Banquet Hall', 'Party Lawns', 'Rooms Package (4 Rooms)'],
    catering: 'Standard Buffet (₹450/plate)',
    decoration: 'Royal Celebration Decor',
    addons: ['DJ & Professional Sound System', 'Photography & Videography Pack'],
    totalEstimate: 395000,
    status: 'Confirmed',
    createdAt: '01/06/2026'
  },
  {
    id: '1717800000002',
    name: 'Sneha Gupta',
    phone: '9001122334',
    email: 'sneha.gupta@yahoo.com',
    eventDate: '2026-08-15',
    eventType: 'birthday',
    guestCount: 150,
    venues: ['Party Lawns'],
    catering: 'Premium Royal Buffet (₹750/plate)',
    decoration: 'Standard Elegant Decor',
    addons: ['DJ & Professional Sound System'],
    totalEstimate: 205000,
    status: 'Pending',
    createdAt: '04/06/2026'
  },
  {
    id: '1717800000003',
    name: 'Vikram Singh Bundela',
    phone: '8877665544',
    email: 'vikram.singh@outlook.com',
    eventDate: '2026-12-05',
    eventType: 'reception',
    guestCount: 300,
    venues: ['Grand Banquet Hall'],
    catering: 'Standard Buffet (₹450/plate)',
    decoration: 'Standard Elegant Decor',
    addons: ['Special Ambient Lighting & Pyro'],
    totalEstimate: 240000,
    status: 'Confirmed',
    createdAt: '05/06/2026'
  }
];

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });
  
  const [view, setView] = useState('client'); // 'client' or 'admin'
  
  const [inquiries, setInquiries] = useState(() => {
    const saved = localStorage.getItem('utsav_inquiries');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed parsing inquiries", e);
      }
    }
    // Seed and save mock database
    localStorage.setItem('utsav_inquiries', JSON.stringify(MOCK_INQUIRIES));
    return MOCK_INQUIRIES;
  });

  // Apply theme to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Sync inquiries to LocalStorage
  useEffect(() => {
    localStorage.setItem('utsav_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleAddInquiry = (newInquiry) => {
    setInquiries(prev => [newInquiry, ...prev]);
  };

  const handleUpdateStatus = (id, newStatus) => {
    setInquiries(prev => 
      prev.map(item => item.id === id ? { ...item, status: newStatus } : item)
    );
  };

  const handleDeleteInquiry = (id) => {
    setInquiries(prev => prev.filter(item => item.id !== id));
  };

  const scrollToBooking = () => {
    setView('client');
    setTimeout(() => {
      const el = document.getElementById('booking-calculator');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 transition-colors">
      
      {/* Header Panel */}
      <Header 
        theme={theme} 
        toggleTheme={toggleTheme} 
        currentView={view} 
        setView={setView} 
      />

      {/* Sticky Navigation Bar */}
      <Navbar 
        currentView={view} 
        setView={setView} 
      />

      {/* Primary Layout Switcher */}
      {view === 'client' ? (
        <>
          {/* Hero Carousel */}
          <HeroCarousel />

          {/* Venues, Rooms & Photo Gallery */}
          <VenuesSection />

          {/* Interactive Calculator and Inquiry form */}
          <BookingSystem onAddInquiry={handleAddInquiry} />

          {/* Location Map and directions */}
          <LocationMap />
        </>
      ) : (
        /* Owner Dashboard */
        <Dashboard 
          inquiries={inquiries} 
          onUpdateStatus={handleUpdateStatus} 
          onDeleteInquiry={handleDeleteInquiry} 
        />
      )}

      {/* Footer Details */}
      <Footer />

      {/* Floating Action Buttons */}
      {view === 'client' && (
        <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3.5">
          {/* Quick WhatsApp Support (Floating) */}
          <a
            href="https://api.whatsapp.com/send?phone=919415143258&text=Hello%20Utsav%20Greens%2C%20I%20am%20interested%20in%20booking%20your%20marriage%20hall%20or%20rooms."
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center border border-emerald-400 border-opacity-30 cursor-pointer"
            title="Chat on WhatsApp"
          >
            <MessageCircle className="w-6 h-6" />
          </a>

          {/* Floating Booking Balloon (from original page design) */}
          <button
            onClick={scrollToBooking}
            className="p-4 bg-gradient-to-r from-gold-600 to-gold-500 text-stone-950 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center border border-gold-400 cursor-pointer animate-float"
            title="Open Price Calculator"
          >
            <Calendar className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
}
