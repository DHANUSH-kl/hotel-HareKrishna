"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  /* ---------------- SCROLL EFFECT ---------------- */
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ---------------- LOCK BODY SCROLL ---------------- */
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "auto";
  }, [isMenuOpen]);

  /* ---------------- SCROLL HANDLER ---------------- */
  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;
      const offset = 90;
      const y = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }, 100);
  };

  const navItems = [
    { label: "Spaces", id: "curated" },
    { label: "Dining", id: "dining" },
    { label: "Stay", id: "stay" },
    { label: "Location", id: "location" },
  ];

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-xl border-b border-stone-200 shadow-sm"
            : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="h-16 sm:h-20 flex items-center justify-between">
            {/* LOGO */}
            <Link
              href="/"
              onClick={(e) => {
                e.preventDefault();
                setIsMenuOpen(false);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center gap-3 group"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-950 text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                <span
                  className="iconify"
                  data-icon="lucide:leaf"
                  data-width="18"
                ></span>
              </div>
              <span className="font-semibold text-lg sm:text-xl tracking-tight text-stone-900">
                Hotel Hare Krishna
              </span>
            </Link>

            {/* DESKTOP NAV */}
            <div className="hidden md:flex items-center gap-10">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-sm font-medium text-stone-600 hover:text-emerald-900 transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* DESKTOP CTA */}
            <div className="hidden md:flex">
              <a
                href="https://wa.me/919743199099"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-950 text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-emerald-900 transition-all shadow-md hover:shadow-lg"
              >
                Enquire Now
              </a>
            </div>

            {/* MOBILE TOGGLE (ICON SWAP – NO MORPHING) */}
            <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-stone-100 transition-colors"
              aria-label="Toggle menu"
            >
              {/* Hamburger */}
              <span
                className={`absolute transition-all duration-200 ease-out ${
                  isMenuOpen ? "opacity-0 scale-90" : "opacity-100 scale-100"
                }`}
              >
                <span
                  className="iconify text-stone-800"
                  data-icon="lucide:menu"
                  data-width="22"
                ></span>
              </span>

              {/* Close */}
              <span
                className={`absolute transition-all duration-200 ease-out ${
                  isMenuOpen ? "opacity-100 scale-100" : "opacity-0 scale-90"
                }`}
              >
                <span
                  className="iconify text-stone-800"
                  data-icon="lucide:x"
                  data-width="22"
                ></span>
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* ================= MOBILE MENU ================= */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Panel */}
          <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
            <div className="pt-24 px-6 flex flex-col h-full">
              <div className="space-y-3">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="w-full text-left px-5 py-4 rounded-2xl text-lg font-medium text-stone-700 hover:bg-stone-50 transition"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* MOBILE CTA */}
              <div className="mt-auto pt-8 pb-8 border-t border-stone-200">
                <a
                  href="https://wa.me/919743199099"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full block text-center bg-emerald-950 text-white py-4 rounded-2xl font-semibold text-base hover:bg-emerald-900 transition shadow-lg"
                >
                  Enquire Now
                </a>

                <p className="mt-4 text-center text-sm text-stone-500">
                  +91 97431 99099
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
