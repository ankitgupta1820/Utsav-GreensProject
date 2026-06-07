import React from 'react';
import { MapPin, Compass, Train, Navigation, Plane } from 'lucide-react';

export default function LocationMap() {
  return (
    <section id="location-map" className="py-20 px-6 bg-stone-50 dark:bg-stone-900/40 transition-colors">
      <div className="max-w-7xl mx-auto">
        <span className="flex items-center justify-center gap-1.5 text-gold-600 font-semibold text-xs uppercase tracking-widest mb-2">
          <MapPin className="w-3.5 h-3.5" /> Venue Location
        </span>
        <h2 className="section-title text-stone-900 dark:text-white font-serif">How to Reach Us</h2>
        <p className="section-subtitle">
          Located strategically on the main highway at Bharatkoop, Chitrakoot. Easy access for guests travelling from Karwi, Banda, Satna, and Prayagraj.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Info Card: Column 1 */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            <div className="card-glass bg-white dark:bg-stone-850 p-6 md:p-8 flex flex-col gap-5 border border-stone-150">
              <h3 className="text-xl font-serif font-bold text-stone-900 dark:text-white flex items-center gap-2">
                <Compass className="w-5 h-5 text-gold-500" /> Utsav Greens Location
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                Our property is located at the heart of **Bharatkoop (भरतकूप)**, a sacred religious landmark near Chitrakoot Dham. The venue sits adjacent to the main highway, making it convenient for large guest buses and private vehicles.
              </p>

              {/* Address detail */}
              <div className="flex items-start gap-3 border-t border-stone-100 dark:border-stone-800 pt-4 text-xs">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-stone-850 dark:text-white">Full Address:</h4>
                  <p className="text-stone-500 mt-1">
                    Utsav Greens, Near Bharatkoop Temple & Railway Station,<br />
                    Bharatkoop, Chitrakoot District,<br />
                    Uttar Pradesh - 210201, India
                  </p>
                </div>
              </div>

              {/* Distance Grid */}
              <div className="flex flex-col gap-3.5 border-t border-stone-100 dark:border-stone-800 pt-4">
                <h4 className="text-xs font-bold text-stone-800 dark:text-white uppercase tracking-wider">
                  Nearby Transit Points
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px] text-stone-600 dark:text-stone-400">
                  <div className="flex items-center gap-2">
                    <Train className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                    <span>Bharatkoop Station (1.2 km)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Train className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                    <span>Karwi Station (15 km)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Plane className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                    <span>Chitrakoot Airport (24 km)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Navigation className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                    <span>Banda Highway (Direct Access)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Navigation Button */}
            <a
              href="https://maps.google.com/?q=Utsav+Greens+Bharatkoop+Chitrakoot"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold py-4 text-sm tracking-wider uppercase font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-gold"
            >
              <Navigation className="w-4.5 h-4.5" />
              Open in Google Maps Navigation
            </a>
          </div>

          {/* Embedded Google Map: Column 2 */}
          <div className="lg:col-span-7 h-[350px] lg:h-auto min-h-[380px] rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 shadow-lg relative bg-stone-100">
            {/* Embedded Google Map pointing to Bharatkoop, Uttar Pradesh */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14457.771960249514!2d80.72288349999999!3d25.05295175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3984ca5cbf86c9bf%3A0x86737578be4ea3ef!2sBharat%20Koop%2C%20Uttar%20Pradesh%20210201!5e0!3m2!1sen!2sin!4v1717800000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Utsav Greens Google Maps Location"
              className="absolute inset-0 w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
