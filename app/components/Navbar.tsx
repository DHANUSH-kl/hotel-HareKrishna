// app/components/Navbar.tsx
"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = "auto";
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 backdrop-blur-md ${isScrolled ? 'bg-white/90 border-b border-stone-200/50' : 'bg-white/80 border-b border-stone-200/30'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group z-50 relative">
          <div className="w-8 h-8 bg-emerald-900 text-white flex items-center justify-center rounded-lg">
            <span className="iconify" data-icon="lucide:leaf" data-width="18" data-height="18" data-stroke-width="1.5"></span>
          </div>
          <span className="font-bold text-lg tracking-tighter uppercase text-emerald-950">Leaf<span className="text-stone-400 font-light">&</span>Stone</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#curated" className="text-sm font-medium text-stone-600 hover:text-emerald-900 transition-colors">Spaces</a>
          <a href="#dining" className="text-sm font-medium text-stone-600 hover:text-emerald-900 transition-colors">Dining</a>
          <a href="#stay" className="text-sm font-medium text-stone-600 hover:text-emerald-900 transition-colors">Stay</a>
          <a href="#location" className="text-sm font-medium text-stone-600 hover:text-emerald-900 transition-colors">Location</a>
        </div>

        {/* CTA */}
        <a 
          href="https://wa.me/1234567890" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 bg-emerald-950 text-white px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide hover:bg-emerald-900 transition-all shadow-lg shadow-emerald-900/10 group"
        >
          <span>Book a Stay</span>
          <span className="iconify group-hover:translate-x-0.5 transition-transform" data-icon="lucide:arrow-right" data-width="14" data-stroke-width="1.5"></span>
        </a>

        {/* Mobile Menu Toggle */}
        <button 
          id="mobile-menu-btn" 
          className="md:hidden p-2 text-stone-600 z-50 relative"
          onClick={toggleMenu}
        >
          <span id="menu-icon" className={`iconify transition-all ${isMenuOpen ? 'hidden' : 'block'}`} data-icon="lucide:menu" data-width="24" data-stroke-width="1.5"></span>
          <span id="close-icon" className={`iconify transition-all ${isMenuOpen ? 'block' : 'hidden'}`} data-icon="lucide:x" data-width="24" data-stroke-width="1.5"></span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        id="mobile-menu" 
        className={`fixed inset-0 bg-stone-50/95 backdrop-blur-xl z-40 transition-all duration-300 md:hidden flex flex-col items-center justify-center gap-8 ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none -translate-y-full'}`}
      >
        <a href="#curated" onClick={closeMenu} className="mobile-link text-2xl font-semibold text-stone-800 hover:text-emerald-900 transition-colors">Spaces</a>
        <a href="#dining" onClick={closeMenu} className="mobile-link text-2xl font-semibold text-stone-800 hover:text-emerald-900 transition-colors">Dining</a>
        <a href="#stay" onClick={closeMenu} className="mobile-link text-2xl font-semibold text-stone-800 hover:text-emerald-900 transition-colors">The Rooms</a>
        <a href="#amenities" onClick={closeMenu} className="mobile-link text-2xl font-semibold text-stone-800 hover:text-emerald-900 transition-colors">Amenities</a>
        <a href="#location" onClick={closeMenu} className="mobile-link text-2xl font-semibold text-stone-800 hover:text-emerald-900 transition-colors">Location</a>
        <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="mt-4 px-8 py-4 bg-emerald-950 text-white rounded-full text-lg font-medium shadow-xl hover:bg-emerald-900 transition-colors">
          Book Now
        </a>
      </div>
    </nav>
  );
}