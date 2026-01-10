// app/components/HeroSection.tsx
export default function HeroSection() {
  return (
    <header className="relative w-full h-[95vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=2070&auto=format&fit=crop" 
          alt="Premium Dining Atmosphere" 
          className="w-full h-full object-cover opacity-90 img-reveal scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-stone-50"></div>
        <div className="absolute inset-0 bg-emerald-950/20 mix-blend-multiply"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center pt-20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span className="text-xs font-medium tracking-wide uppercase">Heritage meets Modernity</span>
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-semibold text-white tracking-tight leading-[1.1] mb-6 drop-shadow-sm">
          Hotel Hare Krishna<br />
          {/* <span className="text-emerald-100 font-serif italic"> Pure Vegetarian Hotel & Comfortable Stay in Mysore</span> */}
        </h1>
        
        <p className="text-base sm:text-lg text-stone-200 max-w-xl mx-auto leading-relaxed mb-10 font-light">
           Hotel Hare Krishna, Mysore offers authentic banana leaf meals with clean and comfortable stay for families and travelers.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#dining" className="w-full sm:w-auto px-8 py-4 bg-white text-emerald-950 rounded-xl font-semibold text-sm tracking-wide hover:bg-stone-100 transition-colors shadow-xl text-center">
            Explore Dining
          </a>
          <a href="#stay" className="w-full sm:w-auto px-8 py-4 bg-emerald-600/90 backdrop-blur-sm text-white rounded-xl font-semibold text-sm tracking-wide hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2 border border-emerald-500/50">
            <span className="iconify" data-icon="lucide:bed-double" data-width="18" data-stroke-width="1.5"></span>
            View Rooms
          </a>
        </div>
      </div>
    </header>
  );
}