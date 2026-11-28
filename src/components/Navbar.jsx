import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Navbar({ onBookClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: "HOME", href: "#hero" },
    { label: "ABOUT US", href: "#about" },
    { label: "SERVICES", href: "#services" },
    { label: "PACKAGES", href: "#offer" },
    { label: "GALLERY", href: "#gallery" },
    { label: "REVIEWS", href: "#reviews" },
    { label: "CONTACT", href: "#contact" },
  ];

  return (
    <header 
      className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md transition-all duration-300 ${
        isScrolled ? 'shadow-md py-3' : 'py-4 border-b border-stone-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
        
        {/* Left: Salon Brand Logo */}
        <a href="#hero" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-full bg-blush-100 flex items-center justify-center text-blush-600 border border-blush-200 group-hover:scale-105 transition-transform">
            <span className="text-xl">🌸</span>
          </div>
          <div className="flex flex-col">
            <span className="font-cursive text-3xl sm:text-4xl text-dark leading-none -mb-1 group-hover:text-blush-600 transition-colors">
              {siteConfig.logo.mainText}
            </span>
            <span className="text-[9px] font-mono tracking-[0.25em] text-stone-500 uppercase">
              {siteConfig.logo.subText}
            </span>
          </div>
        </a>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-[12px] font-semibold tracking-wider text-stone-700">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative py-1 hover:text-blush-600 transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-blush-500 hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Prominent Pink CTA Button & Mobile Hamburger */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center gap-2 bg-blush-500 hover:bg-blush-600 text-white text-xs font-semibold tracking-wider uppercase py-2.5 px-6 rounded-full shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>BOOK APPOINTMENT</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-stone-800 hover:text-blush-600 focus:outline-none"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-stone-100 shadow-xl px-6 py-6 transition-all animate-in slide-in-from-top-2">
          <nav className="flex flex-col gap-4 text-xs font-bold tracking-widest uppercase text-stone-800">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-stone-50 hover:text-blush-600 hover:pl-1 transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-6 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="w-full bg-blush-500 hover:bg-blush-600 text-white text-xs font-bold tracking-wider uppercase py-3 rounded-full text-center shadow-md"
            >
              BOOK APPOINTMENT
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
