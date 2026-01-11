// app/components/HeroSection.tsx
export default function HeroSection() {
  return (
    <header className="relative w-full h-[95vh] flex items-center justify-center overflow-hidden">
      
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://res.cloudinary.com/di4nynvj6/image/upload/v1768133898/hotel%20harekrishna/hero-img_zlnvcx.jpg"
          alt="Hotel Hare Krishna Mysore"
          className="w-full h-full object-cover scale-110 blur-[2.5px]"
        />

        {/* Dark top + soft center focus */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/20 to-stone-50"></div>

        {/* Subtle brand tint */}
        <div className="absolute inset-0 bg-emerald-950/25 mix-blend-multiply"></div>

        {/* Center vignette for text clarity */}
        <div className="absolute inset-0 bg-radial-gradient"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center pt-24">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span className="text-xs font-medium tracking-widest uppercase">
            Heritage Meets Modern Comfort
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-semibold text-white tracking-tight leading-[1.05] mb-6 drop-shadow-md">
          Hotel Hare Krishna
        </h1>

        {/* Subtext */}
        <p className="text-base sm:text-lg text-stone-200 max-w-xl mx-auto leading-relaxed mb-12 font-light">
          Authentic vegetarian dining and clean, comfortable stays in the heart of Mysore —
          thoughtfully designed for families and travelers.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#dining"
            className="w-full sm:w-auto px-8 py-4 bg-white text-emerald-950 rounded-xl font-semibold text-sm tracking-wide hover:bg-stone-100 transition-all duration-300 shadow-xl hover:shadow-2xl"
          >
            Explore Dining
          </a>

          <a
            href="#stay"
            className="w-full sm:w-auto px-8 py-4 bg-emerald-600/90 backdrop-blur-sm text-white rounded-xl font-semibold text-sm tracking-wide hover:bg-emerald-600 transition-all duration-300 flex items-center justify-center gap-2 border border-emerald-500/50 shadow-lg hover:shadow-xl"
          >
            <span
              className="iconify"
              data-icon="lucide:bed-double"
              data-width="18"
              data-stroke-width="1.5"
            ></span>
            View Rooms
          </a>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-stone-50 to-transparent z-10"></div>
    </header>
  );
}
