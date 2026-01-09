// app/components/DiningSection.tsx
"use client";

import { useState, useEffect } from "react";

type MenuItem = {
  id: number;
  src: string;
  alt: string;
  category: string;
  name?: string;
  description?: string;
};

// Sample menu images - you can add more
const menuItems: MenuItem[] = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1971&auto=format&fit=crop",
    alt: "Traditional Banana Leaf Thali",
    category: "Thali",
    name: "Signature Banana Leaf Thali",
    description: "Complete meal with rice, sambar, rasam, 3 vegetable curries, papad, and pickles"
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=1974&auto=format&fit=crop",
    alt: "South Indian Rice Platter",
    category: "Rice Dishes",
    name: "Bisi Bele Bath",
    description: "Traditional Karnataka rice dish with lentils and vegetables"
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1981&auto=format&fit=crop",
    alt: "Vegetable Curries",
    category: "Curries",
    name: "Seasonal Vegetable Curry",
    description: "Farm-fresh vegetables cooked in traditional spices"
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=1965&auto=format&fit=crop",
    alt: "Sambar and Rasam",
    category: "Soups",
    name: "Homemade Sambar & Rasam",
    description: "Lentil-based soups served with rice"
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1563379091339-03246963d9d6?q=80&w=2070&auto=format&fit=crop",
    alt: "Fresh Chutneys",
    category: "Chutneys",
    name: "Assorted Chutneys",
    description: "Coconut, tomato, mint, and peanut chutneys"
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=1980&auto=format&fit=crop",
    alt: "Desserts",
    category: "Desserts",
    name: "Traditional Sweets",
    description: "Payasam, Kesari Bath, and other regional desserts"
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1999&auto=format&fit=crop",
    alt: "Filter Coffee",
    category: "Beverages",
    name: "Filter Coffee",
    description: "Traditional South Indian filter coffee served in steel tumbler"
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=2070&auto=format&fit=crop",
    alt: "Snacks and Starters",
    category: "Starters",
    name: "Evening Snacks",
    description: "Masala vada, bonda, and other tea-time snacks"
  }
];

export default function DiningSection() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<MenuItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  // Get unique categories
  const categories = ["All", ...Array.from(new Set(menuItems.map(item => item.category)))];

  // Filter menu items by category
  const filteredItems = activeCategory === "All" 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  const openMenu = () => {
    setIsMenuOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setSelectedImage(null);
    document.body.style.overflow = "auto";
  };

  const openImageModal = (item: MenuItem) => {
    setSelectedImage(item);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction: "prev" | "next") => {
    if (!selectedImage) return;
    
    const currentIndex = filteredItems.findIndex(item => item.id === selectedImage.id);
    if (direction === "prev") {
      const prevIndex = currentIndex === 0 ? filteredItems.length - 1 : currentIndex - 1;
      setSelectedImage(filteredItems[prevIndex]);
    } else {
      const nextIndex = currentIndex === filteredItems.length - 1 ? 0 : currentIndex + 1;
      setSelectedImage(filteredItems[nextIndex]);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isMenuOpen) return;
      
      if (e.key === 'Escape') {
        if (selectedImage) {
          closeImageModal();
        } else {
          closeMenu();
        }
      }
      
      if (selectedImage) {
        if (e.key === 'ArrowLeft') {
          navigateImage('prev');
        } else if (e.key === 'ArrowRight') {
          navigateImage('next');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen, selectedImage]);

  return (
    <>
      <section id="dining" className="py-24 px-4 sm:px-6 bg-stone-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-emerald-700 font-semibold tracking-wider text-xs uppercase mb-2 block">Ground Floor</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-stone-900 tracking-tight mb-6">
                The Art of the <br /> Banana Leaf.
              </h2>
              <p className="text-stone-600 leading-relaxed mb-8 text-lg font-light">
                Our ground floor is a bustling homage to tradition. We serve recipes passed down through generations, presented on fresh banana leaves. It's not just a meal; it's a sensory experience of spices, textures, and community.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-start gap-3">
                  <span className="mt-1 text-emerald-600 bg-emerald-100 p-1 rounded-full">
                    <span className="iconify block" data-icon="lucide:check" data-width="14" data-stroke-width="2"></span>
                  </span>
                  <div>
                    <h4 className="font-medium text-stone-900 text-sm">Signature Curries</h4>
                    <p className="text-stone-500 text-sm mt-1">Slow-cooked for 12 hours using hand-ground spices.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 text-emerald-600 bg-emerald-100 p-1 rounded-full">
                    <span className="iconify block" data-icon="lucide:check" data-width="14" data-stroke-width="2"></span>
                  </span>
                  <div>
                    <h4 className="font-medium text-stone-900 text-sm">Farm to Table</h4>
                    <p className="text-stone-500 text-sm mt-1">Locally sourced vegetables arriving fresh every morning.</p>
                  </div>
                </li>
              </ul>
              <button 
                onClick={openMenu}
                className="group flex items-center gap-2 text-emerald-800 font-semibold text-sm border-b border-emerald-800/20 pb-1 hover:border-emerald-800 transition-all"
              >
                View Full Menu
                <span className="iconify group-hover:translate-x-1 transition-transform" data-icon="lucide:arrow-right" data-width="16" data-stroke-width="1.5"></span>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=2070&auto=format&fit=crop" 
                alt="Spices" 
                className="rounded-2xl object-cover h-64 w-full shadow-lg translate-y-8"
              />
              <img 
                src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1971&auto=format&fit=crop" 
                alt="Banana Leaf Meal" 
                className="rounded-2xl object-cover h-80 w-full shadow-lg -translate-y-4"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Full Menu Modal */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
            onClick={closeMenu}
          ></div>
          
          {/* Modal Container */}
          <div className="relative min-h-screen flex items-center justify-center p-4">
            {/* Modal Content */}
            <div className="relative bg-white rounded-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden shadow-2xl">
              {/* Header */}
              <div className="sticky top-0 z-10 bg-white border-b border-stone-200 px-6 py-4 flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-semibold text-stone-900">Our Complete Menu</h3>
                  <p className="text-stone-500 text-sm mt-1">Explore our traditional offerings</p>
                </div>
                <button
                  onClick={closeMenu}
                  className="w-10 h-10 rounded-full bg-stone-100 hover:bg-stone-200 transition-colors flex items-center justify-center text-stone-600"
                  aria-label="Close menu"
                >
                  <span className="iconify" data-icon="lucide:x" data-width="20"></span>
                </button>
              </div>

              {/* Category Filters */}
              <div className="px-6 py-4 border-b border-stone-100 bg-stone-50">
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setActiveCategory(category)}
                      className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                        activeCategory === category
                          ? "bg-emerald-950 text-white shadow-sm"
                          : "bg-white text-stone-600 border border-stone-200 hover:border-emerald-900 hover:text-emerald-900"
                      }`}
                    >
                      {category}
                      {category !== "All" && (
                        <span className="ml-1 text-xs opacity-70">
                          ({menuItems.filter(item => item.category === category).length})
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Menu Grid */}
              <div className="overflow-y-auto max-h-[calc(90vh-140px)] p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filteredItems.map((item) => (
                    <div
                      key={item.id}
                      className="group cursor-pointer rounded-xl overflow-hidden border border-stone-200 hover:border-emerald-300 hover:shadow-lg transition-all"
                      onClick={() => openImageModal(item)}
                    >
                      <div className="aspect-square relative overflow-hidden">
                        <img
                          src={item.src}
                          alt={item.alt}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full">
                          {item.category}
                        </div>
                      </div>
                      <div className="p-4">
                        {item.name && (
                          <h4 className="font-semibold text-stone-900 mb-1">{item.name}</h4>
                        )}
                        {item.description && (
                          <p className="text-stone-500 text-sm line-clamp-2">{item.description}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Empty State */}
                {filteredItems.length === 0 && (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 mx-auto mb-4 bg-stone-100 rounded-full flex items-center justify-center">
                      <span className="iconify text-stone-400" data-icon="lucide:utensils-crossed" data-width="24"></span>
                    </div>
                    <p className="text-stone-500">No menu items found in this category.</p>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="sticky bottom-0 bg-white border-t border-stone-200 px-6 py-4 text-center text-sm text-stone-500">
                <p>{filteredItems.length} items • Click any item to view larger</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Image Detail Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl max-h-[90vh]">
            {/* Close Button */}
            <button
              onClick={closeImageModal}
              className="absolute -top-12 right-0 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white"
              aria-label="Close image"
            >
              <span className="iconify" data-icon="lucide:x" data-width="20"></span>
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={() => navigateImage("prev")}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white"
              aria-label="Previous image"
            >
              <span className="iconify" data-icon="lucide:chevron-left" data-width="20"></span>
            </button>
            <button
              onClick={() => navigateImage("next")}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white"
              aria-label="Next image"
            >
              <span className="iconify" data-icon="lucide:chevron-right" data-width="20"></span>
            </button>

            {/* Image Content */}
            <div className="bg-white rounded-xl overflow-hidden">
              <div className="relative">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="w-full h-auto max-h-[60vh] object-contain"
                />
              </div>
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-medium">
                        {selectedImage.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-stone-900 mb-2">{selectedImage.name || selectedImage.alt}</h3>
                    {selectedImage.description && (
                      <p className="text-stone-600">{selectedImage.description}</p>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm text-stone-500 pt-4 border-t border-stone-200">
                  <span>
                    {filteredItems.findIndex(item => item.id === selectedImage.id) + 1} of {filteredItems.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1">
                      <span className="iconify" data-icon="lucide:arrow-left" data-width="12"></span>
                      <span className="iconify" data-icon="lucide:arrow-right" data-width="12"></span>
                      to navigate
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Click outside to close */}
            <div 
              className="absolute inset-0 -z-10" 
              onClick={closeImageModal}
            ></div>
          </div>
        </div>
      )}
    </>
  );
}