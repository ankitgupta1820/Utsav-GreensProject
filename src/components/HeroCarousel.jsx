import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

const slides = [
  {
    image: '/assets/carousel1.jpg',
    title: 'Welcome to Utsav Greens',
    titleHindi: 'उत्सव ग्रीन्स में आपका स्वागत है',
    description: 'A grand celebration venue offering modern banquet halls, wedding lawns, luxury rooms, and shops.'
  },
  {
    image: '/assets/carousel2.jpg',
    title: 'Grand Banquet & Marriage Hall',
    titleHindi: 'शानदार विवाह एवं बैंक्वेट हॉल',
    description: 'Elegantly designed indoor space to accommodate hundreds of guests for weddings, receptions, and corporate meets.'
  },
  {
    image: '/assets/carousel3.jpg',
    title: 'Beautiful Celebration Lawns',
    titleHindi: 'मनमोहक पार्टी लॉन',
    description: 'Spacious outdoor lawns with gorgeous landscaping, perfect for magnificent open-air events and grand celebrations.'
  },
  {
    image: '/assets/carousel4.jpg',
    title: 'Comfortable Luxury Rooms',
    titleHindi: 'सुविधाजनक एवं आधुनिक कमरे',
    description: 'Well-furnished rooms with premium amenities for a relaxing and peaceful stay for you and your guests.'
  },
  {
    image: '/assets/carousel5.jpg',
    title: 'Elegantly Decorated Mandaps',
    titleHindi: 'सजे हुए विवाह मंडप',
    description: 'Exquisite custom decorations and stages tailormade to create beautiful, lifelong wedding memories.'
  },
  {
    image: '/assets/carousel6.jpg',
    title: 'Apartments & Shops',
    titleHindi: 'अपार्टमेंट्स एवं कमर्शियल शॉप्स',
    description: 'Located prime at Bharatkoop, Chitrakoot, offering modern spaces for both short and long term stays.'
  }
];

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Autoplay
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 4500);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const scrollToBooking = () => {
    const el = document.getElementById('booking-calculator');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToVenues = () => {
    const el = document.getElementById('venues');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative w-full h-[65vh] md:h-[80vh] overflow-hidden bg-stone-950">
      {/* Slides Container */}
      <div className="relative w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {/* Dark Overlay for Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/60 to-transparent z-10" />
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-[4500ms]"
              style={{ transform: index === currentIndex ? 'scale(1)' : 'scale(1.05)' }}
            />
          </div>
        ))}
      </div>

      {/* Luxury Content Overlaid */}
      <div className="absolute inset-0 flex items-center justify-center z-20 px-6">
        <div className="text-center max-w-4xl mx-auto flex flex-col items-center gap-4 md:gap-6 animate-fade-in-up">
          <span className="text-gold-500 font-serif italic text-lg md:text-2xl tracking-widest uppercase border-b border-gold-500/40 pb-1.5 px-6">
            उत्सव ग्रीन्स भरतकूप
          </span>
          <h1 className="text-4xl md:text-6xl text-white font-serif font-extrabold leading-tight drop-shadow-md">
            {slides[currentIndex].title}
          </h1>
          <h2 className="text-2xl md:text-4xl text-gold-100 font-serif font-bold italic opacity-95">
            {slides[currentIndex].titleHindi}
          </h2>
          <p className="text-stone-300 text-sm md:text-lg max-w-2xl text-center leading-relaxed drop-shadow">
            {slides[currentIndex].description}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-3">
            <button
              onClick={scrollToBooking}
              className="btn-gold shadow-gold w-48 py-3.5 text-sm uppercase tracking-wider font-semibold cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              Check Availability
            </button>
            <button
              onClick={scrollToVenues}
              className="btn-outline text-white border-white hover:bg-white/10 w-48 py-3.5 text-sm uppercase tracking-wider font-semibold cursor-pointer"
            >
              Explore Venues
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Chevrons */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-stone-900/50 hover:bg-gold-500 hover:text-stone-950 text-white border border-stone-800 transition-all cursor-pointer hidden md:flex"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-stone-900/50 hover:bg-gold-500 hover:text-stone-950 text-white border border-stone-800 transition-all cursor-pointer hidden md:flex"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
              index === currentIndex ? 'bg-gold-500 w-6' : 'bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
