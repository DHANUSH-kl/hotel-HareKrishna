// app/components/DiningSection.tsx
"use client";

import { useState, useEffect } from "react";

type MenuItem = {
  id: number;
  src: string;
  alt: string;
  category: string;
  name: string;
  description?: string;
};

// Selected 30 famous and authentic food items (no prices)
const menuItems: MenuItem[] = [
  // South Indian Breakfast (6 items)
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=1974&auto=format&fit=crop",
    alt: "Masala Dosa",
    category: "South Indian Breakfast",
    name: "Masala Dosa",
    description: "Crispy fermented crepe with spiced potato filling"
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=2070&auto=format&fit=crop",
    alt: "Mysore Masala Dosa",
    category: "South Indian Breakfast",
    name: "Mysore Masala Dosa",
    description: "With special Mysore chutney spread"
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=1974&auto=format&fit=crop",
    alt: "Idli with Sambar",
    category: "South Indian Breakfast",
    name: "Idli (2 pieces)",
    description: "Soft steamed rice cakes served with sambar"
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=2070&auto=format&fit=crop",
    alt: "Medu Vada",
    category: "South Indian Breakfast",
    name: "Medu Vada",
    description: "Crispy lentil donut with coconut chutney"
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1630383249896-424e482df921?q=80&w=2070&auto=format&fit=crop",
    alt: "Rava Dosa",
    category: "South Indian Breakfast",
    name: "Rava Dosa",
    description: "Crispy semolina dosa with unique texture"
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=1974&auto=format&fit=crop",
    alt: "Poori Bhaji",
    category: "South Indian Breakfast",
    name: "Poori Bhaji",
    description: "Deep fried bread with potato curry"
  },

  // South Indian Meals (4 items)
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1971&auto=format&fit=crop",
    alt: "South Indian Thali",
    category: "South Indian Meals",
    name: "South Indian Meals",
    description: "Complete traditional meal on banana leaf"
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=1974&auto=format&fit=crop",
    alt: "Bisi Bele Bath",
    category: "South Indian Meals",
    name: "Bisi Bele Bath",
    description: "Traditional Karnataka rice dish with lentils"
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1563379091339-03246963d9d6?q=80&w=2070&auto=format&fit=crop",
    alt: "Kesari Bath",
    category: "South Indian Meals",
    name: "Kesari Bath",
    description: "Sweet semolina dessert flavored with saffron"
  },
  {
    id: 10,
    src: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=1965&auto=format&fit=crop",
    alt: "Butter Pongal",
    category: "South Indian Meals",
    name: "Butter Pongal",
    description: "Savory rice and lentil dish with ghee"
  },

  // Chinese Starters (4 items)
  {
    id: 11,
    src: "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=2069&auto=format&fit=crop",
    alt: "Gobi Manchurian",
    category: "Chinese Starters",
    name: "Gobi Manchurian",
    description: "Crispy cauliflower in tangy sauce"
  },
  {
    id: 12,
    src: "https://images.unsplash.com/photo-1592415499555-08c6f5d1f5a2?q=80&w=1974&auto=format&fit=crop",
    alt: "Paneer Manchurian",
    category: "Chinese Starters",
    name: "Paneer Manchurian",
    description: "Soft paneer cubes in spicy gravy"
  },
  {
    id: 13,
    src: "https://images.unsplash.com/photo-1592415499555-08c6f5d1f5a2?q=80&w=1974&auto=format&fit=crop",
    alt: "Veg Spring Roll",
    category: "Chinese Starters",
    name: "Veg Spring Roll",
    description: "Crispy rolls filled with mixed vegetables"
  },
  {
    id: 14,
    src: "https://images.unsplash.com/photo-1592415499555-08c6f5d1f5a2?q=80&w=1974&auto=format&fit=crop",
    alt: "Baby Corn Manchurian",
    category: "Chinese Starters",
    name: "Baby Corn Manchurian",
    description: "Baby corn in tangy Manchurian sauce"
  },

  // Tandoori Starters (3 items)
  {
    id: 15,
    src: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=1921&auto=format&fit=crop",
    alt: "Paneer Tikka",
    category: "Tandoori Starters",
    name: "Paneer Tikka",
    description: "Marinated cottage cheese grilled in tandoor"
  },
  {
    id: 16,
    src: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=1921&auto=format&fit=crop",
    alt: "Hara Bara Kebab",
    category: "Tandoori Starters",
    name: "Hara Bara Kebab",
    description: "Spinach and paneer kebabs"
  },
  {
    id: 17,
    src: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=1921&auto=format&fit=crop",
    alt: "Tandoori Veg Platter",
    category: "Tandoori Starters",
    name: "Tandoori Veg Platter",
    description: "Assorted grilled vegetables and paneer"
  },

  // North Indian Main Course (5 items)
  {
    id: 18,
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1981&auto=format&fit=crop",
    alt: "Paneer Butter Masala",
    category: "North Indian Main Course",
    name: "Paneer Butter Masala",
    description: "Paneer in rich tomato and cream gravy"
  },
  {
    id: 19,
    src: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=2069&auto=format&fit=crop",
    alt: "Palak Paneer",
    category: "North Indian Main Course",
    name: "Palak Paneer",
    description: "Paneer cubes in creamy spinach gravy"
  },
  {
    id: 20,
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1981&auto=format&fit=crop",
    alt: "Dal Tadka",
    category: "North Indian Main Course",
    name: "Dal Tadka",
    description: "Lentils tempered with spices"
  },
  {
    id: 21,
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1981&auto=format&fit=crop",
    alt: "Veg Kolhapuri",
    category: "North Indian Main Course",
    name: "Veg Kolhapuri",
    description: "Spicy mixed vegetable curry"
  },
  {
    id: 22,
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1981&auto=format&fit=crop",
    alt: "Mushroom Masala",
    category: "North Indian Main Course",
    name: "Mushroom Masala",
    description: "Mushrooms in spicy masala gravy"
  },

  // Rice & Biryani (3 items)
  {
    id: 23,
    src: "https://images.unsplash.com/photo-1563379091339-03246963d9d6?q=80&w=2070&auto=format&fit=crop",
    alt: "Veg Biriyani",
    category: "Rice & Biryani",
    name: "Veg Biriyani",
    description: "Aromatic basmati rice with vegetables"
  },
  {
    id: 24,
    src: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=1974&auto=format&fit=crop",
    alt: "Jeera Rice",
    category: "Rice & Biryani",
    name: "Jeera Rice",
    description: "Basmati rice flavored with cumin seeds"
  },
  {
    id: 25,
    src: "https://images.unsplash.com/photo-1563379091339-03246963d9d6?q=80&w=2070&auto=format&fit=crop",
    alt: "Veg Pulao",
    category: "Rice & Biryani",
    name: "Veg Pulao",
    description: "Fragrant rice with mixed vegetables"
  },

  // Beverages (2 items)
  {
    id: 26,
    src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1999&auto=format&fit=crop",
    alt: "Filter Coffee",
    category: "Beverages",
    name: "Filter Coffee",
    description: "Traditional South Indian filter coffee"
  },
  {
    id: 27,
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=2070&auto=format&fit=crop",
    alt: "Fresh Lime Soda",
    category: "Beverages",
    name: "Fresh Lime Soda",
    description: "Refreshing lime soda (salt/sweet)"
  },

  // Desserts (3 items)
  {
    id: 28,
    src: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=1980&auto=format&fit=crop",
    alt: "Gulab Jamoon",
    category: "Desserts",
    name: "Gulab Jamoon",
    description: "Deep fried milk solids in sugar syrup"
  },
  {
    id: 29,
    src: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=1965&auto=format&fit=crop",
    alt: "Fruit Salad with Ice Cream",
    category: "Desserts",
    name: "Fruit Salad with Ice Cream",
    description: "Mixed fruits served with ice cream"
  },
  {
    id: 30,
    src: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=1980&auto=format&fit=crop",
    alt: "Carrot Halwa",
    category: "Desserts",
    name: "Carrot Halwa",
    description: "Traditional Indian carrot pudding"
  }
];

// Menu categories with counts (all categories have items)
const menuCategories = [
  { id: "all", name: "All", count: menuItems.length },
  { id: "southbreakfast", name: "South Indian Breakfast", count: menuItems.filter(item => item.category === "South Indian Breakfast").length },
  { id: "southmeals", name: "South Indian Meals", count: menuItems.filter(item => item.category === "South Indian Meals").length },
  { id: "chinese", name: "Chinese Starters", count: menuItems.filter(item => item.category === "Chinese Starters").length },
  { id: "tandoori", name: "Tandoori Starters", count: menuItems.filter(item => item.category === "Tandoori Starters").length },
  { id: "north", name: "North Indian", count: menuItems.filter(item => item.category === "North Indian Main Course").length },
  { id: "rice", name: "Rice & Biryani", count: menuItems.filter(item => item.category === "Rice & Biryani").length },
  { id: "beverages", name: "Beverages", count: menuItems.filter(item => item.category === "Beverages").length },
  { id: "desserts", name: "Desserts", count: menuItems.filter(item => item.category === "Desserts").length }
];

export default function DiningSection() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<MenuItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");

  // Filter menu items by category
  const filteredItems = activeCategory === "all" 
    ? menuItems 
    : menuItems.filter(item => {
        const category = menuCategories.find(cat => cat.id === activeCategory);
        return category ? item.category === category.name : false;
      });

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
              <span className="text-emerald-700 font-semibold tracking-wider text-xs uppercase mb-2 block">Hotel Mysore Holidays</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-stone-900 tracking-tight mb-6">
                Authentic South Indian
                <br />
                <span className="font-accent italic text-gold-400">Cuisine & More</span>
              </h2>
              <p className="text-stone-600 leading-relaxed mb-8 text-base">
                Experience the rich flavors of Mysore with our carefully curated menu featuring authentic South Indian delicacies alongside popular North Indian, Chinese, and Continental dishes.
              </p>
              
              <div className="mb-10 space-y-6">
                <div>
                  <h4 className="font-medium text-stone-900 text-lg mb-3">Featured Categories:</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white p-4 rounded-lg border border-stone-200">
                      <div className="text-sm font-medium text-emerald-800 mb-1">South Indian Breakfast</div>
                      <div className="text-xs text-stone-500">6 items</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg border border-stone-200">
                      <div className="text-sm font-medium text-emerald-800 mb-1">North Indian Curries</div>
                      <div className="text-xs text-stone-500">5 items</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg border border-stone-200">
                      <div className="text-sm font-medium text-emerald-800 mb-1">Chinese Starters</div>
                      <div className="text-xs text-stone-500">4 items</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg border border-stone-200">
                      <div className="text-sm font-medium text-emerald-800 mb-1">Tandoori Specials</div>
                      <div className="text-xs text-stone-500">3 items</div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-stone-600">
                  <div className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 mr-2"></div>
                    <span>Total 30+ dishes</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 mr-2"></div>
                    <span>8 categories</span>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={openMenu}
                className="group flex items-center gap-2 bg-emerald-800 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition-all duration-300 shadow-lg shadow-emerald-900/20"
              >
                Explore Complete Menu
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {/* Masala Dosa Focus */}
              <div className="relative rounded-2xl overflow-hidden shadow-xl group">
                <img 
                  src="https://images.unsplash.com/photo-1694849789325-914b71ab4075?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWFzYWxhJTIwZG9zYXxlbnwwfHwwfHx8MA%3D%3D" 
                  alt="Masala Dosa" 
                  className="h-64 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                  <div className="p-4 text-white">
                    <span className="text-xs font-semibold tracking-wider">Most Popular</span>
                    <h3 className="text-lg font-semibold">Masala Dosa</h3>
                    <p className="text-sm opacity-90">South Indian Breakfast</p>
                  </div>
                </div>
              </div>
              
              {/* South Indian Meals */}
              <div className="relative rounded-2xl overflow-hidden shadow-xl group">
                <img 
                  src="https://images.unsplash.com/photo-1742281258189-3b933879867a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHNvdXRoJTIwaW5kaWFuJTIwbWVhbHN8ZW58MHx8MHx8fDA%3D" 
                  alt="South Indian Thali" 
                  className="h-64 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                  <div className="p-4 text-white">
                    <span className="text-xs font-semibold tracking-wider">Signature Dish</span>
                    <h3 className="text-lg font-semibold">South Indian Meals</h3>
                    <p className="text-sm opacity-90">Traditional Thali</p>
                  </div>
                </div>
              </div>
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
                  <h3 className="text-2xl font-serif text-stone-900">Hotel Mysore Holidays Menu</h3>
                  <p className="text-stone-500 text-sm mt-1">30+ authentic dishes across 8 categories</p>
                </div>
                <button
                  onClick={closeMenu}
                  className="w-10 h-10 rounded-full bg-stone-100 hover:bg-stone-200 transition-colors flex items-center justify-center text-stone-600"
                  aria-label="Close menu"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Category Filters */}
              <div className="px-6 py-4 border-b border-stone-100 bg-stone-50">
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                  {menuCategories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                        activeCategory === category.id
                          ? "bg-emerald-900 text-white shadow-sm"
                          : "bg-white text-stone-600 border border-stone-200 hover:border-emerald-900 hover:text-emerald-900"
                      }`}
                    >
                      {category.name}
                      <span className="ml-1 text-xs opacity-70">
                        ({category.count})
                      </span>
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
                      className="group cursor-pointer rounded-xl overflow-hidden border border-stone-200 hover:border-emerald-300 hover:shadow-lg transition-all bg-white"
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
                        <h4 className="font-semibold text-stone-900 mb-1">{item.name}</h4>
                        {item.description && (
                          <p className="text-stone-500 text-xs line-clamp-2">{item.description}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Empty State */}
                {filteredItems.length === 0 && (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 mx-auto mb-4 bg-stone-100 rounded-full flex items-center justify-center">
                      <svg className="w-8 h-8 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                    </div>
                    <p className="text-stone-500">No menu items found in this category.</p>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="sticky bottom-0 bg-white border-t border-stone-200 px-6 py-4 text-center text-sm text-stone-500">
                <p>{filteredItems.length} items shown • Click any item to view details • All dishes available</p>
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
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={() => navigateImage("prev")}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white"
              aria-label="Previous image"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => navigateImage("next")}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white"
              aria-label="Next image"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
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
                    <h3 className="text-xl font-semibold text-stone-900 mb-2">{selectedImage.name}</h3>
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
                    <span className="flex items-center gap-1 text-xs">
                      Use arrow keys ← → to navigate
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