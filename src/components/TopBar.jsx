import React from 'react';
import { MapPin, Clock, Phone, Facebook, Instagram, Youtube } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function TopBar() {
  const { topBar } = siteConfig;

  return (
    <div className="bg-[#171515] text-[#D5CDC3] text-[11px] sm:text-xs py-2 px-4 sm:px-8 border-b border-[#292524] transition-all">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 sm:gap-4">
        
        {/* Left: Location & Hours */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6 text-center md:text-left">
          <div className="flex items-center gap-1.5 text-stone-300">
            <MapPin className="w-3.5 h-3.5 text-blush-400 shrink-0" />
            <span>{topBar.address}</span>
          </div>
          <div className="flex items-center gap-1.5 text-stone-300">
            <Clock className="w-3.5 h-3.5 text-gold shrink-0" />
            <span>{topBar.timing}</span>
          </div>
        </div>

        {/* Right: Phone & Socials */}
        <div className="flex items-center gap-5 sm:gap-6">
          <a 
            href={`tel:${topBar.phone.replace(/\s+/g, '')}`} 
            className="flex items-center gap-1.5 text-stone-300 hover:text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-blush-400 shrink-0" />
            <span className="font-mono tracking-wider">{topBar.phoneDisplay}</span>
          </a>

          {/* Social Icons */}
          <div className="flex items-center gap-3 border-l border-stone-800 pl-4 text-stone-400">
            <a 
              href={topBar.socials.facebook} 
              target="_blank" 
              rel="noreferrer" 
              aria-label="Facebook"
              className="hover:text-blush-400 transition-colors"
            >
              <Facebook className="w-3.5 h-3.5" />
            </a>
            <a 
              href={topBar.socials.instagram} 
              target="_blank" 
              rel="noreferrer" 
              aria-label="Instagram"
              className="hover:text-blush-400 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
            </a>
            <a 
              href={topBar.socials.youtube} 
              target="_blank" 
              rel="noreferrer" 
              aria-label="YouTube"
              className="hover:text-blush-400 transition-colors"
            >
              <Youtube className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
