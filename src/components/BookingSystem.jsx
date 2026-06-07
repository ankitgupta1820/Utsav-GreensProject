import React, { useState, useEffect } from 'react';
import { Calendar, Users, CheckSquare, Coffee, Music, Camera, Gift, FileText, Send, Sparkles } from 'lucide-react';

const PRICING = {
  venues: {
    hall: { name: 'Grand Banquet Hall', price: 55000 },
    lawn: { name: 'Party Lawns', price: 45000 },
    rooms: { name: 'Rooms Package (4 Rooms)', price: 12000 },
    apartments: { name: 'Apartments Suite', price: 18000 }
  },
  catering: {
    none: { name: 'No Catering (Self-arranged)', price: 0 },
    standard: { name: 'Standard Buffet (₹450/plate)', price: 450 },
    premium: { name: 'Premium Royal Buffet (₹750/plate)', price: 750 }
  },
  decor: {
    none: { name: 'No Decoration', price: 0 },
    standard: { name: 'Standard Elegant Decor', price: 20000 },
    premium: { name: 'Royal Celebration Decor', price: 45000 }
  },
  addons: {
    dj: { name: 'DJ & Professional Sound System', price: 12000 },
    photo: { name: 'Photography & Videography Pack', price: 25000 },
    lighting: { name: 'Special Ambient Lighting & Pyro', price: 8000 }
  }
};

export default function BookingSystem({ onAddInquiry }) {
  // Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventType, setEventType] = useState('wedding');
  const [guestCount, setGuestCount] = useState(250);
  
  // Selected Venues (Hall & Lawn selected by default)
  const [selectedVenues, setSelectedVenues] = useState({
    hall: true,
    lawn: true,
    rooms: false,
    apartments: false
  });

  // Selected Services
  const [cateringType, setCateringType] = useState('standard');
  const [decorType, setDecorType] = useState('standard');
  const [selectedAddons, setSelectedAddons] = useState({
    dj: true,
    photo: false,
    lighting: false
  });

  // Calculation Results
  const [priceBreakdown, setPriceBreakdown] = useState({
    venueTotal: 0,
    cateringTotal: 0,
    decorTotal: 0,
    addonTotal: 0,
    subtotal: 0,
    gst: 0,
    discount: 0,
    total: 0
  });

  const [submitted, setSubmitted] = useState(false);

  // Re-calculate pricing whenever choices change
  useEffect(() => {
    // 1. Venue Cost
    let venueTotal = 0;
    Object.keys(selectedVenues).forEach(key => {
      if (selectedVenues[key]) {
        venueTotal += PRICING.venues[key].price;
      }
    });

    // 2. Catering Cost (price per guest * guest count)
    const cateringPerPlate = PRICING.catering[cateringType].price;
    const cateringTotal = cateringPerPlate * guestCount;

    // 3. Decor Cost
    const decorTotal = PRICING.decor[decorType].price;

    // 4. Addons Cost
    let addonTotal = 0;
    Object.keys(selectedAddons).forEach(key => {
      if (selectedAddons[key]) {
        addonTotal += PRICING.addons[key].price;
      }
    });

    // 5. Calculations
    const subtotal = venueTotal + cateringTotal + decorTotal + addonTotal;
    
    // Package Discounts: If booking Hall + Lawn + Catering Standard/Premium, offer a 5% discount
    const hasPackageDiscount = selectedVenues.hall && selectedVenues.lawn && cateringType !== 'none';
    const discount = hasPackageDiscount ? Math.round(subtotal * 0.05) : 0;

    const netSubtotal = subtotal - discount;
    const gst = Math.round(netSubtotal * 0.18); // 18% GST for services
    const total = netSubtotal + gst;

    setPriceBreakdown({
      venueTotal,
      cateringTotal,
      decorTotal,
      addonTotal,
      subtotal,
      discount,
      gst,
      total
    });
  }, [selectedVenues, cateringType, decorType, selectedAddons, guestCount]);

  const handleVenueToggle = (key) => {
    setSelectedVenues(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAddonToggle = (key) => {
    setSelectedAddons(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone || !eventDate) {
      alert('Please fill in Name, Phone, and Event Date!');
      return;
    }

    const newInquiry = {
      id: Date.now().toString(),
      name,
      phone,
      email: email || 'N/A',
      eventDate,
      eventType,
      guestCount,
      venues: Object.keys(selectedVenues).filter(k => selectedVenues[k]).map(k => PRICING.venues[k].name),
      catering: PRICING.catering[cateringType].name,
      decoration: PRICING.decor[decorType].name,
      addons: Object.keys(selectedAddons).filter(k => selectedAddons[k]).map(k => PRICING.addons[k].name),
      totalEstimate: priceBreakdown.total,
      status: 'Pending',
      createdAt: new Date().toLocaleDateString()
    };

    onAddInquiry(newInquiry);
    setSubmitted(true);
  };

  const generateWhatsAppMessage = () => {
    const venuesList = Object.keys(selectedVenues)
      .filter(k => selectedVenues[k])
      .map(k => `• ${PRICING.venues[k].name}`)
      .join('%0A');

    const addonsList = Object.keys(selectedAddons)
      .filter(k => selectedAddons[k])
      .map(k => `• ${PRICING.addons[k].name}`)
      .join('%0A');

    const text = `*NEW BOOKING INQUIRY FOR UTSAV GREENS*%0A` +
      `------------------------------------------%0A` +
      `*Name:* ${name}%0A` +
      `*Phone:* ${phone}%0A` +
      `*Email:* ${email || 'N/A'}%0A` +
      `*Event Date:* ${eventDate}%0A` +
      `*Event Type:* ${eventType.toUpperCase()}%0A` +
      `*Guests:* ${guestCount}%0A%0A` +
      `*Venues Selected:*%0A${venuesList || 'None'}%0A%0A` +
      `*Catering:* ${PRICING.catering[cateringType].name}%0A` +
      `*Decoration:* ${PRICING.decor[decorType].name}%0A%0A` +
      `*Additional Addons:*%0A${addonsList || 'None'}%0A%0A` +
      `*Estimated Cost:* ₹${priceBreakdown.total.toLocaleString('en-IN')}/- (Incl. GST)%0A` +
      `------------------------------------------%0A` +
      `Please confirm availability. Thank you!`;

    return `https://api.whatsapp.com/send?phone=919415143258&text=${text}`;
  };

  const resetForm = () => {
    setName('');
    setPhone('');
    setEmail('');
    setEventDate('');
    setEventType('wedding');
    setGuestCount(250);
    setSelectedVenues({ hall: true, lawn: true, rooms: false, apartments: false });
    setCateringType('standard');
    setDecorType('standard');
    setSelectedAddons({ dj: true, photo: false, lighting: false });
    setSubmitted(false);
  };

  return (
    <section id="booking-calculator" className="py-20 px-6 bg-stone-100 dark:bg-stone-950 transition-colors">
      <div className="max-w-7xl mx-auto">
        <span className="flex items-center justify-center gap-1.5 text-gold-600 font-semibold text-xs uppercase tracking-widest mb-2">
          <Gift className="w-3.5 h-3.5" /> Plan Your Celebration
        </span>
        <h2 className="section-title text-stone-900 dark:text-white font-serif">Smart Booking & Price Calculator</h2>
        <p className="section-subtitle">
          Configure your guest counts, venue options, and specialized decoration packages. Get instant cost estimations and submit queries directly to our management.
        </p>

        {submitted ? (
          <div className="max-w-xl mx-auto card-glass bg-white dark:bg-stone-850 p-8 text-center animate-fade-in-up border border-gold-500/35 shadow-gold">
            <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/60 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-500/25">
              <Sparkles className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-stone-900 dark:text-white mb-2">
              Inquiry Saved Successfully!
            </h3>
            <p className="text-stone-600 dark:text-stone-400 text-sm mb-6 leading-relaxed">
              We have recorded your booking details. To get an **instant response** and locks dates, please send this summary directly to the owner via WhatsApp.
            </p>

            <div className="flex flex-col gap-3">
              <a
                href={generateWhatsAppMessage()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold py-3.5 text-sm tracking-wider uppercase font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-gold"
              >
                <Send className="w-4 h-4" />
                Send Inquiry to Owner on WhatsApp
              </a>
              <button
                onClick={resetForm}
                className="btn-outline py-3 text-xs tracking-wider uppercase font-semibold border-stone-300 hover:border-gold-500"
              >
                Submit Another Inquiry
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Form Fields: Column 1 */}
            <form onSubmit={handleSubmit} className="lg:col-span-7 card-glass bg-white dark:bg-stone-850 flex flex-col gap-6 p-6 md:p-8">
              <h3 className="text-xl font-serif font-bold text-stone-900 dark:text-white flex items-center gap-2 border-b border-stone-100 dark:border-stone-800 pb-4">
                <FileText className="w-5 h-5 text-gold-500" /> 1. Contact & Event Details
              </h3>

              {/* Row 1: Contact Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wide">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="px-4 py-2.5 rounded-lg border border-stone-200 dark:border-stone-700 bg-transparent text-stone-900 dark:text-white text-sm focus:outline-none focus:border-gold-500 transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wide">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ten digit mobile number"
                    className="px-4 py-2.5 rounded-lg border border-stone-200 dark:border-stone-700 bg-transparent text-stone-900 dark:text-white text-sm focus:outline-none focus:border-gold-500 transition-colors"
                  />
                </div>
              </div>

              {/* Row 2: Date & Event Type */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wide flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-gold-500" /> Event Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="px-4 py-2.5 rounded-lg border border-stone-200 dark:border-stone-700 bg-transparent text-stone-900 dark:text-white text-sm focus:outline-none focus:border-gold-500 transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wide">
                    Event Type
                  </label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="px-4 py-2.5 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-850 text-stone-900 dark:text-white text-sm focus:outline-none focus:border-gold-500 transition-colors cursor-pointer"
                  >
                    <option value="wedding">Wedding Ceremony (विवाह)</option>
                    <option value="reception">Reception Party (रिसेप्शन)</option>
                    <option value="birthday">Birthday Party (जन्मदिन उत्सव)</option>
                    <option value="ring-ceremony">Engagement / Ring Ceremony</option>
                    <option value="corporate">Corporate Seminar / Meeting</option>
                    <option value="other">Other Event (पारिवारिक समारोह)</option>
                  </select>
                </div>
              </div>

              {/* Section 2: Venues Choice */}
              <div className="flex flex-col gap-3">
                <label className="text-xs font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wide flex items-center gap-1">
                  <CheckSquare className="w-3.5 h-3.5 text-gold-500" /> 2. Select Venues
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {Object.keys(PRICING.venues).map((key) => (
                    <div
                      key={key}
                      onClick={() => handleVenueToggle(key)}
                      className={`p-3.5 rounded-lg border transition-all cursor-pointer flex items-center justify-between ${
                        selectedVenues[key]
                          ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 text-stone-900 dark:text-white'
                          : 'border-stone-200 dark:border-stone-800 hover:border-gold-500/50'
                      }`}
                    >
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold">{PRICING.venues[key].name}</span>
                        <span className="text-[10px] text-stone-500 dark:text-stone-400">
                          ₹{PRICING.venues[key].price.toLocaleString('en-IN')} Base Rent
                        </span>
                      </div>
                      <input
                        type="checkbox"
                        checked={selectedVenues[key]}
                        onChange={() => {}} // Handled by div click
                        className="w-4 h-4 rounded text-emerald-800 accent-emerald-800"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 3: Guest slider & services */}
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wide flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-gold-500" /> 3. Guest Count ({guestCount} guests)
                  </label>
                </div>
                <input
                  type="range"
                  min="50"
                  max="1200"
                  step="50"
                  value={guestCount}
                  onChange={(e) => setGuestCount(parseInt(e.target.value))}
                  className="w-full h-2 bg-stone-200 dark:bg-stone-800 rounded-lg appearance-none cursor-pointer accent-gold-500"
                />
                <div className="flex justify-between text-[10px] text-stone-500">
                  <span>50 Guests</span>
                  <span>500 Guests</span>
                  <span>1000 Guests</span>
                  <span>1200 Guests</span>
                </div>
              </div>

              {/* Section 4: Catering & Decoration */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Catering */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wide flex items-center gap-1">
                    <Coffee className="w-3.5 h-3.5 text-gold-500" /> Catering Service
                  </label>
                  <select
                    value={cateringType}
                    onChange={(e) => setCateringType(e.target.value)}
                    className="px-4 py-2.5 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-850 text-stone-900 dark:text-white text-sm focus:outline-none focus:border-gold-500 transition-colors cursor-pointer"
                  >
                    <option value="none">No Food (Self-Catered)</option>
                    <option value="standard">Standard Buffet (₹450/plate)</option>
                    <option value="premium">Royal Premium (₹750/plate)</option>
                  </select>
                </div>

                {/* Decoration */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wide flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-gold-500" /> Decoration Level
                  </label>
                  <select
                    value={decorType}
                    onChange={(e) => setDecorType(e.target.value)}
                    className="px-4 py-2.5 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-850 text-stone-900 dark:text-white text-sm focus:outline-none focus:border-gold-500 transition-colors cursor-pointer"
                  >
                    <option value="none">No Decor</option>
                    <option value="standard">Elegant Standard (₹20,000)</option>
                    <option value="premium">Grand Royal Theme (₹45,000)</option>
                  </select>
                </div>
              </div>

              {/* Section 5: Add-ons checkboxes */}
              <div className="flex flex-col gap-3">
                <label className="text-xs font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wide">
                  4. Add-on Services
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div
                    onClick={() => handleAddonToggle('dj')}
                    className={`p-3 rounded-lg border flex items-center gap-2 cursor-pointer transition-colors text-xs ${
                      selectedAddons.dj 
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 font-semibold' 
                        : 'border-stone-200 dark:border-stone-800'
                    }`}
                  >
                    <Music className="w-3.5 h-3.5 text-gold-600" />
                    <span className="flex-grow">DJ System</span>
                    <input type="checkbox" checked={selectedAddons.dj} onChange={()=>{}} className="accent-emerald-800" />
                  </div>
                  <div
                    onClick={() => handleAddonToggle('photo')}
                    className={`p-3 rounded-lg border flex items-center gap-2 cursor-pointer transition-colors text-xs ${
                      selectedAddons.photo 
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 font-semibold' 
                        : 'border-stone-200 dark:border-stone-800'
                    }`}
                  >
                    <Camera className="w-3.5 h-3.5 text-gold-600" />
                    <span className="flex-grow">Photography</span>
                    <input type="checkbox" checked={selectedAddons.photo} onChange={()=>{}} className="accent-emerald-800" />
                  </div>
                  <div
                    onClick={() => handleAddonToggle('lighting')}
                    className={`p-3 rounded-lg border flex items-center gap-2 cursor-pointer transition-colors text-xs ${
                      selectedAddons.lighting 
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 font-semibold' 
                        : 'border-stone-200 dark:border-stone-800'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-gold-600" />
                    <span className="flex-grow">Theme Lighting</span>
                    <input type="checkbox" checked={selectedAddons.lighting} onChange={()=>{}} className="accent-emerald-800" />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn-emerald py-3.5 text-sm tracking-wider uppercase font-semibold mt-4 shadow-lg cursor-pointer"
              >
                Send Request & Save Inquiry
              </button>
            </form>

            {/* Price Estimator Panel: Column 2 */}
            <div className="lg:col-span-5 flex flex-col gap-6 sticky top-20">
              <div className="card-glass border-gold-500/40 bg-stone-900 text-white p-6 md:p-8 flex flex-col gap-5 shadow-gold">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-gold-400 border border-gold-500/35 rounded-full px-3 py-1 self-start">
                  Real-time Price Engine
                </span>
                <h3 className="text-2xl font-serif font-bold text-white border-b border-stone-800 pb-3 flex justify-between items-baseline">
                  Estimate Bill 
                  <span className="text-xs text-stone-400 font-sans font-normal">Approximate cost</span>
                </h3>

                {/* Costs Detail */}
                <div className="flex flex-col gap-3.5 text-xs text-stone-300 border-b border-stone-800 pb-4">
                  {/* Venue Total */}
                  <div className="flex justify-between items-center">
                    <span>Selected Venue Rent:</span>
                    <span className="font-semibold text-white">
                      ₹{priceBreakdown.venueTotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                  {/* Catering Total */}
                  <div className="flex justify-between items-center">
                    <span>Catering ({guestCount} plates):</span>
                    <span className="font-semibold text-white font-mono">
                      ₹{priceBreakdown.cateringTotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                  {/* Decor Total */}
                  <div className="flex justify-between items-center">
                    <span>Decorations & Mandap:</span>
                    <span className="font-semibold text-white">
                      ₹{priceBreakdown.decorTotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                  {/* Addon Total */}
                  <div className="flex justify-between items-center">
                    <span>Special Addons (DJ, Photo):</span>
                    <span className="font-semibold text-white">
                      ₹{priceBreakdown.addonTotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {/* Subtotal & Discounts */}
                <div className="flex flex-col gap-2.5 text-xs text-stone-300 border-b border-stone-800 pb-4">
                  <div className="flex justify-between items-center">
                    <span>Gross Subtotal:</span>
                    <span>₹{priceBreakdown.subtotal.toLocaleString('en-IN')}</span>
                  </div>

                  {priceBreakdown.discount > 0 && (
                    <div className="flex justify-between items-center text-emerald-400 font-semibold">
                      <span>Package Discount (5% Off):</span>
                      <span>-₹{priceBreakdown.discount.toLocaleString('en-IN')}</span>
                    </div>
                  )}

                  <div className="flex justify-between items-center text-stone-400">
                    <span>Services Tax & GST (18%):</span>
                    <span>+₹{priceBreakdown.gst.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Grand Total */}
                <div className="flex flex-col gap-2 pt-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-gold-400 font-serif">Estimated Total:</span>
                    <span className="text-3xl font-bold text-gold-500 font-serif font-mono">
                      ₹{priceBreakdown.total.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="text-[10px] text-stone-400 italic text-right">
                    * Rates are based on standard seasons. Off-season discounts can be negotiated on call.
                  </p>
                </div>
              </div>

              {/* Call to action card */}
              <div className="card-glass bg-emerald-950 text-emerald-100 p-6 flex flex-col gap-3.5 border border-emerald-800">
                <h4 className="font-serif font-bold text-white flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-gold-500" /> Why Book Utsav Greens?
                </h4>
                <ul className="text-xs flex flex-col gap-2 text-stone-300">
                  <li className="flex items-start gap-1.5">
                    <span className="text-gold-500 mt-0.5">•</span> Large capacity up to 1500+ guests combined.
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-gold-500 mt-0.5">•</span> Prime roadside location at Bharatkoop with full parking.
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-gold-500 mt-0.5">•</span> High power generator back-up and 24/7 service.
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-gold-500 mt-0.5">•</span> Premium clean apartments and shops inside.
                  </li>
                </ul>
              </div>
            </div>

          </div>
        )}
      </div>
    </section>
  );
}
