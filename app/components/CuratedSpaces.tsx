// app/components/CuratedSpaces.tsx
export default function CuratedSpaces() {
  return (
    <section id="curated" className="py-24 px-4 sm:px-6 bg-white border-b border-stone-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-stone-900 tracking-tight">
              Curated Spaces
            </h2>
            <p className="text-stone-600 leading-relaxed text-lg font-light max-w-lg">
              We have reimagined the concept of hospitality by splitting our property into two distinct experiences tailored to your needs. Whether you seek the transient luxury of a hotel or the settled comfort of a long-term stay, we provide the perfect floor for you.
            </p>
            
            <div className="flex items-center gap-8 pt-4">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-stone-900"></span>
                <span className="text-xs font-bold tracking-widest text-stone-500 uppercase">Level 0: Hotel</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-stone-200"></span>
                <span className="text-xs font-bold tracking-widest text-stone-500 uppercase">Level 1+: Stay</span>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div>
            <div className="w-full rounded-3xl overflow-hidden shadow-2xl border border-stone-200">
              {/* Upper Levels */}
              <div className="h-64 bg-stone-50 flex flex-col items-center justify-center gap-4 text-stone-400 border-b border-stone-100">
                <span className="iconify" data-icon="lucide:home" data-width="28" data-stroke-width="1"></span>
                <span className="text-xs font-medium tracking-[0.2em] uppercase">Upper Levels — Stay</span>
              </div>
              {/* Ground Floor */}
              <div className="h-64 bg-stone-950 flex flex-col items-center justify-center gap-4 text-stone-500">
                <span className="iconify" data-icon="lucide:concierge-bell" data-width="28" data-stroke-width="1"></span>
                <span className="text-xs font-medium tracking-[0.2em] uppercase">Ground Floor — Hotel</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}