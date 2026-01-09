// app/components/GallerySection.tsx
"use client";

import { useState } from "react";

type GalleryItem = {
  id: number;
  src: string;
  alt: string;
  category: "all" | "food" | "rooms";
};

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=1974&auto=format&fit=crop",
    alt: "Banana Leaf Rice",
    category: "food"
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1974&auto=format&fit=crop",
    alt: "Minimalist Room",
    category: "rooms"
  },
  {
    id: 3,
    src: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4734259a-bad7-422f-981e-ce01e79184f2_1600w.jpg",
    alt: "Interior Detail",
    category: "rooms"
  },
  {
    id: 4,
    src: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c543a9e1-f226-4ced-80b0-feb8445a75b9_1600w.jpg",
    alt: "Spices",
    category: "food"
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
    alt: "Work space in room",
    category: "rooms"
  },
  {
    id: 6,
    src: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5bab247f-35d9-400d-a82b-fd87cfe913d2_1600w.webp",
    alt: "Restaurant Vibe",
    category: "food"
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1981&auto=format&fit=crop",
    alt: "Traditional South Indian Meal",
    category: "food"
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop",
    alt: "Luxury Hotel Room",
    category: "rooms"
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=2070&auto=format&fit=crop",
    alt: "Heritage Dining Space",
    category: "food"
  }
];

type FilterType = "all" | "food" | "rooms";

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  const filteredItems = galleryItems.filter(item => 
    activeFilter === "all" ? true : item.category === activeFilter
  );

  return (
    <section id="gallery" className="py-24 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-stone-900 mb-2">Glimpses</h2>
            <p className="text-stone-500 font-light">A visual journey through our flavors and spaces.</p>
          </div>
          
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <button 
              onClick={() => setActiveFilter("all")}
              className={`px-4 py-2 rounded-full text-xs font-medium border transition-all shadow-md whitespace-nowrap ${
                activeFilter === "all" 
                  ? "bg-emerald-950 text-white border-emerald-950" 
                  : "bg-white text-stone-600 border-stone-200 hover:border-emerald-900 hover:text-emerald-900"
              }`}
            >
              All
            </button>
            <button 
              onClick={() => setActiveFilter("food")}
              className={`px-4 py-2 rounded-full text-xs font-medium border transition-all whitespace-nowrap ${
                activeFilter === "food" 
                  ? "bg-emerald-950 text-white border-emerald-950 shadow-md" 
                  : "bg-white text-stone-600 border-stone-200 hover:border-emerald-900 hover:text-emerald-900"
              }`}
            >
              Food & Dining
            </button>
            <button 
              onClick={() => setActiveFilter("rooms")}
              className={`px-4 py-2 rounded-full text-xs font-medium border transition-all whitespace-nowrap ${
                activeFilter === "rooms" 
                  ? "bg-emerald-950 text-white border-emerald-950 shadow-md" 
                  : "bg-white text-stone-600 border-stone-200 hover:border-emerald-900 hover:text-emerald-900"
              }`}
            >
              Stay & Rooms
            </button>
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-stone-500">No images found for this category.</p>
          </div>
        ) : (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredItems.map((item) => (
              <GalleryImage key={item.id} item={item} />
            ))}
          </div>
        )}

        {/* Filter Status */}
        <div className="mt-8 text-center text-sm text-stone-500">
          Showing {filteredItems.length} {filteredItems.length === 1 ? 'image' : 'images'} 
          {activeFilter !== "all" && ` in ${activeFilter === "food" ? "Food & Dining" : "Stay & Rooms"}`}
        </div>
      </div>
    </section>
  );
}

function GalleryImage({ item }: { item: GalleryItem }) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative group break-inside-avoid rounded-xl overflow-hidden cursor-zoom-in animate-fadeIn">
      <img 
        src={item.src}
        className={`w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        alt={item.alt}
        onLoad={() => setIsLoaded(true)}
        loading="lazy"
      />
      {!isLoaded && (
        <div className="absolute inset-0 bg-stone-200 animate-pulse rounded-xl"></div>
      )}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
      {/* Category Badge */}
      <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {item.category === "food" ? "Food" : "Rooms"}
      </div>
    </div>
  );
}