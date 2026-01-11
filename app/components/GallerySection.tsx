"use client";

import { useState, useEffect, useRef } from "react";

/* ---------------- TYPES ---------------- */

type CategoryType = "all" | "hotel" | "stay";

type GalleryItem = {
  id: number;
  src: string;
  alt: string;
  category: CategoryType;
};

/* ---------------- DATA ---------------- */

const galleryItems: GalleryItem[] = [
  // HOTEL (Food + Outside)
  {
    id: 1,
    src: "/food-candid3.PNG",
    alt: "Restaurant Dining",
    category: "hotel",
  },
  {
    id: 2,
    src: "/food-candid.PNG",
    alt: "Restaurant Dining",
    category: "hotel",
  },
  {
    id: 3,
    src: "/food-candid2.PNG",
    alt: "Restaurant Dining",
    category: "hotel",
  },
  {
    id: 4,
    src: "/outside.PNG",
    alt: "Hotel Exterior",
    category: "hotel",
  },
  {
    id: 10,
    src: "https://res.cloudinary.com/di4nynvj6/image/upload/v1768134435/hotel%20harekrishna/outside2_w46ra7.jpg",
    alt: "Restaurant Dining",
    category: "hotel",
  },
  {
    id: 11,
    src: "https://res.cloudinary.com/di4nynvj6/image/upload/v1768134822/hotel%20harekrishna/kitchen_sjqnpj.jpg",
    alt: "Restaurant Dining",
    category: "hotel",
  },
  {
    id: 12,
    src: "https://res.cloudinary.com/di4nynvj6/image/upload/v1768134390/hotel%20harekrishna/hotel3_a209d1.jpg",
    alt: "Restaurant Dining",
    category: "hotel",
  },
  {
    id: 13,
    src: "https://res.cloudinary.com/di4nynvj6/image/upload/v1768134392/hotel%20harekrishna/reception2_mv36eh.jpg",
    alt: "Restaurant Dining",
    category: "hotel",
  },
  {
    id: 14,
    src: "https://res.cloudinary.com/di4nynvj6/image/upload/v1768134498/hotel%20harekrishna/food-serve1_z8c1l9.jpg",
    alt: "Restaurant Dining",
    category: "hotel",
  },
  {
    id: 15,
    src: "https://res.cloudinary.com/di4nynvj6/image/upload/v1768134482/hotel%20harekrishna/food_k8ep1p.jpg",
    alt: "Restaurant Dining",
    category: "hotel",
  },
  {
    id: 16,
    src: "https://res.cloudinary.com/di4nynvj6/image/upload/v1768134328/hotel%20harekrishna/food-serve2_bmzmky.jpg",
    alt: "Restaurant Dining",
    category: "hotel",
  },
  {
    id: 17,
    src: "https://res.cloudinary.com/di4nynvj6/image/upload/v1768134440/hotel%20harekrishna/eating-food_szlzhl.jpg",
    alt: "Restaurant Dining",
    category: "hotel",
  },


  // STAY & ROOMS
  {
    id: 5,
    src: "/room-bed.PNG",
    alt: "Bedroom Interior",
    category: "stay",
  },
  {
    id: 6,
    src: "/room-tv.PNG",
    alt: "Room TV Area",
    category: "stay",
  },
  {
    id: 7,
    src: "/room-wardrobe.PNG",
    alt: "Wardrobe Area",
    category: "stay",
  },
  {
    id: 8,
    src: "/wr-sink.PNG",
    alt: "Bathroom Sink",
    category: "stay",
  },
  {
    id: 9,
    src: "/wr.PNG",
    alt: "Washroom",
    category: "stay",
  },
];

/* ---------------- MAIN COMPONENT ---------------- */

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<CategoryType>("all");
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());
  const [imageAspectRatios, setImageAspectRatios] = useState<Record<number, number>>({});
  const [allImagesPreloaded, setAllImagesPreloaded] = useState(false);

  const filteredItems = activeFilter === "all"
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeFilter);

  // Group items into columns for masonry layout
  const columns = [[], [], []] as GalleryItem[][];
  filteredItems.forEach((item, index) => {
    columns[index % 3].push(item);
  });

  const handleImageLoad = (id: number, naturalWidth: number, naturalHeight: number) => {
    setLoadedImages(prev => new Set(prev).add(id));
    setImageAspectRatios(prev => ({
      ...prev,
      [id]: naturalWidth / naturalHeight
    }));
  };

  // Preload all images on mount
  useEffect(() => {
    const preloadAllImages = () => {
      galleryItems.forEach(item => {
        const img = new Image();
        img.src = item.src;
        img.onload = () => {
          handleImageLoad(item.id, img.naturalWidth, img.naturalHeight);
        };
        img.onerror = () => {
          console.warn(`Failed to load image: ${item.src}`);
        };
      });
    };

    preloadAllImages();
    
    // Set timeout to mark all images as preloaded after a delay
    const timer = setTimeout(() => {
      setAllImagesPreloaded(true);
    }, 2000); // 2 second delay to ensure most images are loaded

    return () => clearTimeout(timer);
  }, []);

  // When filter changes, check if we need to load new images
  useEffect(() => {
    // Force re-check of images when filter changes
    const unloadedItems = filteredItems.filter(item => !loadedImages.has(item.id));
    
    if (unloadedItems.length > 0) {
      unloadedItems.forEach(item => {
        const img = new Image();
        img.src = item.src;
        img.onload = () => {
          handleImageLoad(item.id, img.naturalWidth, img.naturalHeight);
        };
        img.onerror = () => {
          console.warn(`Failed to load image: ${item.src}`);
        };
      });
    }
  }, [activeFilter, filteredItems, loadedImages]);

  // Reset all images to preloaded after they've all been loaded once
  useEffect(() => {
    if (loadedImages.size === galleryItems.length) {
      setAllImagesPreloaded(true);
    }
  }, [loadedImages.size]);

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header - Updated font styles to match image */}
        <div className="text-center mb-12">
          <span className="text-xs font-normal tracking-widest text-gray-600 uppercase mb-2 block">
            Visual Showcase
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mb-4 tracking-normal leading-tight">
            Through Our Lens
          </h2>
          <p className="text-gray-700 font-light max-w-2xl mx-auto text-base leading-relaxed">
            Experience our hotel and accommodations through authentic photography
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex items-center gap-2 bg-gray-100 p-1 rounded-full">
            <FilterButton
              label="All"
              active={activeFilter === "all"}
              onClick={() => setActiveFilter("all")}
            />
            <FilterButton
              label="Hotel & Dining"
              active={activeFilter === "hotel"}
              onClick={() => setActiveFilter("hotel")}
            />
            <FilterButton
              label="Stay & Rooms"
              active={activeFilter === "stay"}
              onClick={() => setActiveFilter("stay")}
            />
          </div>
        </div>

        {/* Pinterest-style Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {columns.map((columnItems, colIndex) => (
            <div key={colIndex} className="space-y-4">
              {columnItems.map((item) => (
                <GalleryImage
                  key={item.id}
                  item={item}
                  onLoad={handleImageLoad}
                  isLoaded={loadedImages.has(item.id) || allImagesPreloaded}
                  aspectRatio={imageAspectRatios[item.id]}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Counter - Updated font styles */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="text-center">
            <div className="text-sm text-gray-600 font-normal">
              Showing <span className="font-medium text-gray-900">{filteredItems.length}</span> images
              {activeFilter !== "all" && (
                <span className="text-gray-400"> • </span>
              )}
              {activeFilter !== "all" && (
                <span className="font-medium text-gray-800">
                  {activeFilter === "hotel" ? "Hotel & Dining" : "Stay & Rooms"}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- SUB COMPONENTS ---------------- */

function FilterButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-sm font-normal rounded-full transition-all ${
        active
          ? "bg-white text-gray-900 shadow-sm"
          : "text-gray-600 hover:text-gray-900"
      }`}
    >
      {label}
    </button>
  );
}

function GalleryImage({ 
  item, 
  onLoad, 
  isLoaded,
  aspectRatio 
}: { 
  item: GalleryItem; 
  onLoad: (id: number, width: number, height: number) => void;
  isLoaded: boolean;
  aspectRatio?: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [localLoaded, setLocalLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  const handleLoad = () => {
    if (imgRef.current) {
      const { naturalWidth, naturalHeight } = imgRef.current;
      onLoad(item.id, naturalWidth, naturalHeight);
      setLocalLoaded(true);
    }
  };

  // Reset local loaded state when isLoaded prop changes
  useEffect(() => {
    if (isLoaded) {
      setLocalLoaded(true);
    }
  }, [isLoaded]);

  const displayLoaded = localLoaded || isLoaded;

  return (
    <div 
      className="relative group rounded-lg overflow-hidden cursor-pointer bg-gray-50"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container - Height determined by aspect ratio */}
      <div 
        className="relative overflow-hidden rounded-lg"
        style={{
          aspectRatio: aspectRatio ? `${aspectRatio}` : '1 / 1',
          backgroundColor: displayLoaded ? 'transparent' : '#f3f4f6'
        }}
      >
        {/* Loading skeleton */}
        {!displayLoaded && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse rounded-lg"></div>
        )}

        {/* Main Image */}
        <img
          ref={imgRef}
          src={item.src}
          alt={item.alt}
          loading="lazy"
          decoding="async"
          onLoad={handleLoad}
          className={`w-full h-full object-cover transition-transform duration-500 rounded-lg ${
            displayLoaded ? 'opacity-100' : 'opacity-0'
          } ${isHovered ? 'scale-105' : 'scale-100'}`}
          onError={(e) => {
            console.error(`Failed to load image: ${item.src}`);
            // Fallback to showing the image anyway
            setLocalLoaded(true);
          }}
        />

        {/* Hover overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-opacity duration-300 rounded-lg ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}></div>

        {/* Category label */}
        <div className={`absolute top-3 right-3 transition-all duration-300 ${
          isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}>
          <span className="inline-block bg-black/80 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm font-normal">
            {item.category === "hotel" ? "Hotel" : "Stay"}
          </span>
        </div>

        {/* Image description on hover */}
        <div className={`absolute bottom-0 left-0 right-0 p-4 text-white transform transition-all duration-300 ${
          isHovered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}>
          <p className="text-sm font-light">{item.alt}</p>
        </div>
      </div>
    </div>
  );
}