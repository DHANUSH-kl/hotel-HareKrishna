// app/components/Navbar.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effects
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleNavClick = (sectionId: string) => {
    closeMenu();
    
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    }, 100);
  };

  return (
    <>
      <nav 
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? "bg-white shadow-lg shadow-black/5" 
            : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <Link 
              href="/" 
              className="flex items-center gap-2 group"
              onClick={(e) => {
                e.preventDefault();
                closeMenu();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 bg-gray-900 text-white flex items-center justify-center rounded-lg transition-transform group-hover:scale-105">
                <span className="iconify" data-icon="lucide:leaf" data-width="18" data-height="18"></span>
              </div>
              <span className="font-bold text-lg sm:text-xl tracking-tight text-gray-900">
                Hotel HareKrishna
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => handleNavClick('curated')}
                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors duration-200 px-1"
              >
                Spaces
              </button>
              <button
                onClick={() => handleNavClick('dining')}
                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors duration-200 px-1"
              >
                Dining
              </button>
              <button
                onClick={() => handleNavClick('stay')}
                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors duration-200 px-1"
              >
                Stay
              </button>
              <button
                onClick={() => handleNavClick('location')}
                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors duration-200 px-1"
              >
                Location
              </button>
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center">
              <a 
                href="https://wa.me/919743199099" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-gray-900 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition-all duration-300 group shadow-lg hover:shadow-xl"
              >
                <span>Enquire Now</span>
                <span 
                  className="iconify transition-transform duration-300 group-hover:translate-x-1" 
                  data-icon="lucide:arrow-right" 
                  data-width="16"
                ></span>
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-2 -mr-2 text-gray-700 hover:text-gray-900 transition-colors"
              onClick={toggleMenu}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              <div className="w-6 h-5 flex flex-col justify-between relative">
                <span className={`w-6 h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${
                  isMenuOpen ? "rotate-45 translate-y-2" : ""
                }`}></span>
                <span className={`w-6 h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${
                  isMenuOpen ? "opacity-0" : "opacity-100"
                }`}></span>
                <span className={`w-6 h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${
                  isMenuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}></span>
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay - Fixed position outside nav */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={closeMenu}
          />
          
          {/* Menu Panel */}
          <div className="absolute top-0 right-0 h-screen w-full max-w-sm bg-white shadow-2xl transform transition-transform duration-300 ease-in-out">
            <div className="h-full flex flex-col pt-20 pb-6 px-6 overflow-y-auto">
              <div className="flex-1 space-y-2">
                <button
                  onClick={() => handleNavClick('curated')}
                  className="w-full text-left px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-all duration-200 text-lg"
                >
                  Spaces
                </button>
                <button
                  onClick={() => handleNavClick('dining')}
                  className="w-full text-left px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-all duration-200 text-lg"
                >
                  Dining
                </button>
                <button
                  onClick={() => handleNavClick('stay')}
                  className="w-full text-left px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-all duration-200 text-lg"
                >
                  The Rooms
                </button>
                <button
                  onClick={() => handleNavClick('location')}
                  className="w-full text-left px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-all duration-200 text-lg"
                >
                  Location
                </button>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <a 
                  href="https://wa.me/919743199099" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white px-6 py-4 rounded-xl text-base font-medium hover:bg-gray-800 transition-all duration-300 shadow-lg"
                  onClick={closeMenu}
                >
                  <span className="iconify" data-icon="logos:whatsapp-icon" data-width="20"></span>
                  <span>Book on WhatsApp</span>
                </a>
                
                <div className="mt-4 text-center text-sm text-gray-500">
                  <p>+91 97431 99099</p>
                  <p className="mt-1 text-xs">24/7 Availability</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}