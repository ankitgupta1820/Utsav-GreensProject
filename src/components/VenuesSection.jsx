import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Eye, Sparkles } from 'lucide-react';

const categories = [
  { id: 'all', label: 'Show All' },
  { id: 'hall', label: 'Grand Hall' },
  { id: 'lawn', label: 'Party Lawns' },
  { id: 'room', label: 'Rooms' },
  { id: 'apartment', label: 'Apartments' },
  { id: 'birthday', label: 'Birthdays' },
];

const venueItems = [
  // Marriage Hall
  {
    image: '/assets/marriagehall1.jpg',
    category: 'hall',
    title: 'Imperial Banquet Hall',
    description: 'Elegantly furnished hall with grand lighting, air conditioning, and a massive seating area.',
    capacity: '500+ Guests',
    amenities: ['Centralized AC', 'Bridal Room', 'VIP Seating', 'Premium Lighting']
  },
  {
    image: '/assets/marriagehall2.jpg',
    category: 'hall',
    title: 'Royal Marriage Stage',
    description: 'Beautifully decorated elevated stage setup tailored to match your specific wedding theme.',
    capacity: 'Stage Setup',
    amenities: ['Theme Customization', 'Professional Lighting', 'Floral Setup']
  },
  {
    image: '/assets/marriagehall3.jpg',
    category: 'hall',
    title: 'Indoor Banquet Dining',
    description: 'Dedicated buffet and sit-down dining arrangement to treat guests to royal cuisines.',
    capacity: '300 Dining Seats',
    amenities: ['Buffet Stations', 'Serving Staff Support', 'Clean Cutlery Provided']
  },
  {
    image: '/assets/marriagehall4.jpg',
    category: 'hall',
    title: 'Luxurious Guest Reception Area',
    description: 'Warm and welcoming entry foyer styled with traditional artwork and soft seating.',
    capacity: '100+ Lounge Capacity',
    amenities: ['Welcome Drinks Area', 'Air Conditioned', 'Soft Music System']
  },

  // Party Lawns
  {
    image: '/assets/partylawn1.jpg',
    category: 'lawn',
    title: 'Emerald Garden Lawn',
    description: 'Lush green open lawn layout with spectacular evening illumination, ideal for outdoor receptions.',
    capacity: '1000+ Guests',
    amenities: ['Manicured Grass', 'Staged Deck', 'Outdoor Catering Space', 'Fairy Lights Setup']
  },
  {
    image: '/assets/partylawn2.jpg',
    category: 'lawn',
    title: 'Pathway & Canopy Lawn',
    description: 'Grand red-carpet pathways lined with beautiful ornamental flower beds and light columns.',
    capacity: 'Passage Area',
    amenities: ['Red Carpet Foyer', 'Selfie Booth Spot', 'Grand Archway Entry']
  },
  {
    image: '/assets/partylawn3.jpg',
    category: 'lawn',
    title: 'Vibrant Evening Lawn Decoration',
    description: 'The lawn transform into a magical wonderland with colorful lighting and floral arches at night.',
    capacity: '800 Reception Seats',
    amenities: ['Professional Lighting', 'DJ Sound Setup Space', 'Vibrant Flowers']
  },
  {
    image: '/assets/partylawn4.jpg',
    category: 'lawn',
    title: 'Cozy Gazebo Seating',
    description: 'Comfortable VIP lounge setups under luxury white domes spread across the lawn perimeter.',
    capacity: '20 VIP Cabanas',
    amenities: ['Sofas Provided', 'Fan cooling', 'Personalized Service Available']
  },

  // Rooms
  {
    image: '/assets/room1.jpg',
    category: 'room',
    title: 'Luxury Honeymoon Suite',
    description: 'Specially decorated room featuring a king-sized bed, ambient lighting, and modern attached bathroom.',
    capacity: '2-3 Guests',
    amenities: ['King Bed', 'Attached Washroom', 'Air Conditioning', 'Flat Screen TV']
  },
  {
    image: '/assets/room2.jpg',
    category: 'room',
    title: 'Executive Family Room',
    description: 'Spacious double bed layout with ample storage, desk, and comfy seating for visiting relatives.',
    capacity: '4 Guests',
    amenities: ['Double Beds', 'Air Conditioning', 'Coffee Station', 'Geyser']
  },
  {
    image: '/assets/room3.jpg',
    category: 'room',
    title: 'Deluxe Couple Room',
    description: 'Cozy and quiet rooms providing essential comforts, clean linens, and daily housekeeping.',
    capacity: '2 Guests',
    amenities: ['Queen Bed', 'Attached Bath', 'Power Backup', 'Free Wifi']
  },
  {
    image: '/assets/room4.jpg',
    category: 'room',
    title: 'Standard Guest Room',
    description: 'Neat and well-maintained rooms for guests looking for a comfortable overnight stay during events.',
    capacity: '2-3 Guests',
    amenities: ['Double Bed', 'Clean Linens', 'Attached Bath', 'Room Service']
  },

  // Apartments
  {
    image: '/assets/apartment1.jpg',
    category: 'apartment',
    title: 'Premium 2BHK Apartment',
    description: 'Fully furnished apartments offering maximum independence, complete with kitchen and living lounge.',
    capacity: '6 Guests',
    amenities: ['2 Bedrooms', 'Private Kitchen', 'Living Room Sofa', 'Refrigerator']
  },
  {
    image: '/assets/apartment2.jpg',
    category: 'apartment',
    title: 'Furnished Suite Studio',
    description: 'Spacious open-concept living and sleeping area, highly suited for corporate stays or wedding hosts.',
    capacity: '3 Guests',
    amenities: ['Studio Layout', 'Work Desk', 'Sofa Set', 'Balcony Access']
  },
  {
    image: '/assets/apartment3.jpg',
    category: 'apartment',
    title: 'Cozy Serviced Apartment',
    description: 'Clean, secure, and spacious residential suite with premium toiletries and essential appliances.',
    capacity: '4 Guests',
    amenities: ['AC Units', 'Washing Machine', 'Housekeeping', 'Safe Lockers']
  },
  {
    image: '/assets/apartment4.jpg',
    category: 'apartment',
    title: 'Long-term Premium Apartment',
    description: 'Specially optimized suites for long stays, offering peaceful surrounding and dedicated parking.',
    capacity: '5 Guests',
    amenities: ['Modular Kitchen', 'Power Backup', 'CCTV Security', 'Parking Space']
  },

  // Birthdays
  {
    image: '/assets/birthday1.jpg',
    category: 'birthday',
    title: 'Themed Kids Balloon Paradise',
    description: 'Vibrant balloon sculptures, custom backgrounds, and play areas configured for child birthday parties.',
    capacity: '100+ Kids & Parents',
    amenities: ['Balloon Arches', 'Game Coordinators', 'Kids Buffet Station', 'Music System']
  },
  {
    image: '/assets/birthday2.jpg',
    category: 'birthday',
    title: 'Elegant Sweet 16 & Adult Theme',
    description: 'Sophisticated neon setups, flower ring backdrops, and trendy cocktail tables for milestone birthdays.',
    capacity: '150 Guests',
    amenities: ['Neon Signs', 'Cocktail Setup', 'Photo Wall', 'DJ & Dancefloor Ready']
  },
  {
    image: '/assets/birthday3.jpg',
    category: 'birthday',
    title: 'Interactive Birthday Stage',
    description: 'A special cake-cutting stage designed with gorgeous colors, theme boards, and special fireworks.',
    capacity: 'Grand Stage',
    amenities: ['Cake Table Decor', 'Cold Fire Pyro', 'Theme Banners', 'Spotlights']
  },
  {
    image: '/assets/birthday4.jpg',
    category: 'birthday',
    title: 'Outdoor Garden Birthday Setup',
    description: 'Enjoy a pleasant afternoon birthday bash under the sun on our beautiful lawn with picnic carpets.',
    capacity: '200 Guests',
    amenities: ['Outdoor Canopies', 'Catering Counters', 'Selfie Frame', 'Live Popcorn Counter']
  },
];

export default function VenuesSection() {
  const [activeTab, setActiveTab] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Filter items
  const filteredItems = activeTab === 'all' 
    ? venueItems 
    : venueItems.filter(item => item.category === activeTab);

  const openLightbox = (index) => {
    // We map global index to the filtered array index
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextLightboxImage = () => {
    setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
  };

  const prevLightboxImage = () => {
    setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
  };

  return (
    <section id="venues" className="py-20 px-6 bg-stone-50 dark:bg-stone-900/40 transition-colors">
      <div className="max-w-7xl mx-auto">
        <span className="flex items-center justify-center gap-1.5 text-gold-600 font-semibold text-xs uppercase tracking-widest mb-2">
          <Sparkles className="w-3.5 h-3.5" /> Our Beautiful Spaces
        </span>
        <h2 className="section-title text-stone-900 dark:text-white font-serif">Explore Venues & Services</h2>
        <p className="section-subtitle">
          From grand banquet halls and sprawling party lawns to cozy luxury rooms and serviced apartments, उत्सव ग्रीन्स provides the ultimate package for every occasion.
        </p>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveTab(cat.id);
                closeLightbox();
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wide uppercase transition-all cursor-pointer border ${
                activeTab === cat.id
                  ? 'bg-emerald-800 text-white border-emerald-800 shadow-md'
                  : 'bg-white dark:bg-stone-850 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-850 hover:border-gold-500 hover:text-gold-500 shadow-sm'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div 
              key={index} 
              className="card-glass overflow-hidden flex flex-col p-0 group bg-white dark:bg-stone-850 border border-stone-100 dark:border-stone-800"
            >
              {/* Image Container */}
              <div className="relative h-48 md:h-52 overflow-hidden bg-stone-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                  <button 
                    onClick={() => openLightbox(index)}
                    className="p-3 bg-white text-stone-900 rounded-full hover:bg-gold-500 hover:text-stone-950 transition-all transform scale-90 group-hover:scale-100 shadow-lg cursor-pointer"
                    title="View Enlarged Photo"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                </div>
                {/* Category Badge */}
                <span className="absolute top-3 right-3 z-10 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-stone-900/85 text-gold-400 border border-gold-500/35">
                  {categories.find(c => c.id === item.category)?.label}
                </span>
              </div>

              {/* Card Details */}
              <div className="p-5 flex-grow flex flex-col">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-white leading-tight">
                    {item.title}
                  </h3>
                  <span className="shrink-0 text-[10px] font-extrabold px-2.5 py-0.5 rounded bg-gold-100 text-stone-800 border border-gold-500/20">
                    {item.capacity}
                  </span>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed mb-4 flex-grow">
                  {item.description}
                </p>

                {/* Amenities */}
                <div className="flex flex-wrap gap-1.5 border-t border-stone-100 dark:border-stone-800 pt-3">
                  {item.amenities.map((amenity, idx) => (
                    <span 
                      key={idx}
                      className="text-[9px] font-semibold px-2 py-0.5 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 rounded border border-emerald-600/10"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && filteredItems[lightboxIndex] && (
        <div className="fixed inset-0 z-[100] bg-stone-950/95 backdrop-blur-md flex flex-col items-center justify-center p-4">
          
          {/* Top Info and Controls */}
          <div className="absolute top-4 left-6 right-6 flex items-center justify-between text-white z-30">
            <div>
              <span className="text-xs text-gold-500 font-bold uppercase tracking-widest">
                {categories.find(c => c.id === filteredItems[lightboxIndex].category)?.label} Photos
              </span>
              <h4 className="text-lg md:text-xl font-serif text-white">
                {filteredItems[lightboxIndex].title}
              </h4>
            </div>
            <button
              onClick={closeLightbox}
              className="p-2.5 bg-stone-900/60 rounded-full border border-stone-800 hover:text-gold-500 hover:border-gold-500 transition-colors cursor-pointer"
              aria-label="Close Gallery"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Main Image View */}
          <div className="relative w-full max-w-4xl max-h-[70vh] flex items-center justify-center">
            
            {/* Left Control */}
            <button
              onClick={prevLightboxImage}
              className="absolute left-2 md:left-4 p-2.5 bg-stone-900/80 rounded-full hover:bg-gold-500 hover:text-stone-950 text-white transition-all cursor-pointer z-20"
              aria-label="Previous Photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Target Image */}
            <img
              src={filteredItems[lightboxIndex].image}
              alt={filteredItems[lightboxIndex].title}
              className="max-w-full max-h-[70vh] object-contain rounded-lg border-2 border-gold-500/25 shadow-2xl select-none"
            />

            {/* Right Control */}
            <button
              onClick={nextLightboxImage}
              className="absolute right-2 md:right-4 p-2.5 bg-stone-900/80 rounded-full hover:bg-gold-500 hover:text-stone-950 text-white transition-all cursor-pointer z-20"
              aria-label="Next Photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Description Overlay */}
          <div className="max-w-2xl text-center mt-6 text-stone-300 px-6">
            <p className="text-sm md:text-base leading-relaxed">
              {filteredItems[lightboxIndex].description}
            </p>
            <div className="flex justify-center gap-1.5 mt-3">
              {filteredItems[lightboxIndex].amenities.map((amenity, idx) => (
                <span 
                  key={idx}
                  className="text-[10px] font-bold px-2.5 py-0.5 bg-emerald-950 text-emerald-400 rounded border border-emerald-600/30"
                >
                  {amenity}
                </span>
              ))}
            </div>
            <p className="text-xs text-gold-500 font-semibold mt-4">
              Image {lightboxIndex + 1} of {filteredItems.length}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
