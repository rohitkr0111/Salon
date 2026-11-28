import React from 'react';
import { MapPin, Phone, Mail, Globe, Facebook, Instagram, Youtube, Heart } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Footer({ onBookClick }) {
  const { topBar, contact, openingHours, footer } = siteConfig;

  return (
    <footer className="bg-[#171515] text-[#D5CDC3] pt-16 pb-8 border-t border-[#292524] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* 5-Column Grid (Directly matching reference image layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 pb-14 border-b border-stone-800">
          
          {/* Column 1: Salon Brand & Bio */}
          <div>
            <div className="font-serif text-base font-bold text-white uppercase tracking-wider mb-3">
              GLAMOUR
              <span className="block text-[10px] font-mono tracking-[0.25em] text-blush-400 font-normal">
                BEAUTY SALON
              </span>
            </div>
            
            <p className="text-stone-400 text-xs leading-relaxed mb-6 max-w-xs">
              {footer.aboutText}
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 text-stone-400">
              <a href={topBar.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:text-blush-400 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href={topBar.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-blush-400 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={topBar.socials.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className="hover:text-blush-400 transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-white mb-4">
              QUICK LINKS
            </h4>
            <ul className="space-y-2 text-stone-400">
              <li><a href="#hero" className="hover:text-blush-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-blush-400 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-blush-400 transition-colors">Services</a></li>
              <li><a href="#offer" className="hover:text-blush-400 transition-colors">Packages</a></li>
              <li><a href="#gallery" className="hover:text-blush-400 transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-blush-400 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-white mb-4">
              OUR SERVICES
            </h4>
            <ul className="space-y-2 text-stone-400">
              <li><a href="#services" className="hover:text-blush-400 transition-colors">Hair Styling</a></li>
              <li><a href="#services" className="hover:text-blush-400 transition-colors">Makeup</a></li>
              <li><a href="#services" className="hover:text-blush-400 transition-colors">Facials</a></li>
              <li><a href="#services" className="hover:text-blush-400 transition-colors">Nails</a></li>
              <li><a href="#services" className="hover:text-blush-400 transition-colors">Bridal</a></li>
              <li><a href="#services" className="hover:text-blush-400 transition-colors">Waxing</a></li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-white mb-4">
              CONTACT INFO
            </h4>
            <ul className="space-y-3 text-stone-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blush-400 shrink-0 mt-0.5" />
                <span>{contact.addressLine1} {contact.city}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blush-400 shrink-0" />
                <a href={`tel:${contact.phone.replace(/\s+/g, '')}`} className="hover:text-white font-mono">
                  {contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blush-400 shrink-0" />
                <a href={`mailto:${contact.email}`} className="hover:text-white">
                  {contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-blush-400 shrink-0" />
                <span>{contact.website}</span>
              </li>
            </ul>
          </div>

          {/* Column 5: Opening Hours & CTA */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-white mb-4">
              OPENING HOURS
            </h4>
            <div className="space-y-2 text-stone-400 font-mono text-[11px] mb-5">
              {openingHours.map((item, idx) => (
                <div key={idx} className="flex justify-between">
                  <span>{item.days}</span>
                  <span className="text-stone-300">{item.hours}</span>
                </div>
              ))}
            </div>

            {/* Pink CTA Button (Direct from reference image) */}
            <button
              type="button"
              onClick={onBookClick}
              className="w-full bg-blush-500 hover:bg-blush-600 text-white text-[11px] font-bold tracking-wider uppercase py-2.5 px-4 rounded-full shadow-md hover:shadow-lg transition-all"
            >
              BOOK APPOINTMENT
            </button>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Centered Heart */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-stone-500 text-[11px]">
          <div>
            © {footer.copyrightYear} {siteConfig.salonName}. All Rights Reserved.
          </div>

          {/* Centered Pink Heart (Direct from reference image!) */}
          <div className="text-blush-500 animate-pulse">
            <Heart className="w-4 h-4 fill-blush-500" />
          </div>

          <div className="flex gap-4">
            <a href="#" className="hover:text-stone-300 transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-stone-300 transition-colors">Terms and Conditions</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
