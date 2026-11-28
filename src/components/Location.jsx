import React from 'react';
import { MapPin, Phone, Mail, Clock, Navigation, PhoneCall } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Location() {
  const { contact, openingHours } = siteConfig;

  return (
    <section id="contact" className="py-20 bg-ivory border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="font-cursive text-3xl sm:text-4xl text-blush-600 mb-0.5">
            Come Visit Us
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-dark uppercase mb-2">
            LOCATION & CONTACT
          </h2>
          <p className="text-stone-500 text-xs sm:text-sm font-medium">
            We look forward to welcoming you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Address Card */}
            <div className="bg-white rounded-xl p-5 border border-stone-200/80 shadow-xs flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-blush-100 text-blush-600 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block mb-0.5">Our Address</span>
                <p className="text-xs sm:text-sm font-bold text-dark">{contact.addressLine1}</p>
                <p className="text-xs text-stone-600">{contact.city}</p>
              </div>
            </div>

            {/* Direct Phone & Email Card */}
            <div className="bg-white rounded-xl p-5 border border-stone-200/80 shadow-xs flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-blush-100 text-blush-600 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block">Contact Concierge</span>
                <p className="text-xs sm:text-sm font-bold text-dark font-mono">
                  <a href={`tel:${contact.phone.replace(/\s+/g, '')}`} className="hover:text-blush-600 transition-colors">
                    {contact.phone}
                  </a>
                </p>
                <p className="text-xs text-stone-600">
                  <a href={`mailto:${contact.email}`} className="hover:text-blush-600 transition-colors">
                    {contact.email}
                  </a>
                </p>
              </div>
            </div>

            {/* Opening Hours Card */}
            <div className="bg-white rounded-xl p-5 border border-stone-200/80 shadow-xs flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-blush-100 text-blush-600 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block mb-1">Weekly Schedule</span>
                <div className="divide-y divide-stone-100 text-xs">
                  {openingHours.map((item, idx) => (
                    <div key={idx} className="py-1 flex justify-between">
                      <span className="text-stone-600">{item.days}</span>
                      <span className="font-semibold text-dark font-mono">{item.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-2">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-dark hover:bg-stone-800 text-white text-xs font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Directions</span>
              </a>
              <a
                href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                className="flex-1 bg-blush-500 hover:bg-blush-600 text-white text-xs font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call Now</span>
              </a>
            </div>

          </div>

          {/* Right Column: Google Maps Embed */}
          <div className="lg:col-span-7 h-[360px] sm:h-[420px] rounded-2xl overflow-hidden border border-stone-200 shadow-card">
            <iframe
              src={contact.googleMapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Glamour Salon Location Map"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
