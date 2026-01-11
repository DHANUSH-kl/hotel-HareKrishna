// app/components/StaySection.tsx
export default function StaySection() {
  return (
    <section
      id="stay"
      className="py-24 px-4 sm:px-6 bg-emerald-950 text-stone-100 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-900/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-emerald-400 font-semibold tracking-wider text-xs uppercase mb-3 block">
            Upper Floors
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight mb-6">
            One Room. Pure Comfort.
          </h2>
          <p className="text-stone-400 text-lg font-light">
            We believe in equality of comfort. Every room is identical in
            design, amenities, and calm — thoughtfully crafted for rest and
            simplicity.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="bg-stone-900/40 backdrop-blur-md border border-white/5 rounded-3xl p-1 overflow-hidden">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
            <div className="bg-emerald-950 p-8 flex flex-col items-start gap-4 hover:bg-emerald-900/50 transition-colors duration-300">
              <span
                className="iconify text-emerald-400"
                data-icon="lucide:bed-double"
                data-width="32"
                data-stroke-width="1.2"
              ></span>
              <h3 className="text-xl font-medium tracking-tight">
                The Sanctuary Room
              </h3>
              <p className="text-stone-400 text-sm leading-relaxed">
                Comfortable beds, quiet interiors, and a calming atmosphere
                designed for deep rest.
              </p>
            </div>

            <div className="bg-emerald-950 p-8 flex flex-col items-start gap-4 hover:bg-emerald-900/50 transition-colors duration-300">
              <span
                className="iconify text-emerald-400"
                data-icon="lucide:wifi"
                data-width="32"
                data-stroke-width="1.2"
              ></span>
              <h3 className="text-xl font-medium tracking-tight">
                Seamless Essentials
              </h3>
              <p className="text-stone-400 text-sm leading-relaxed">
                Clean bathrooms, reliable connectivity, and everything you need
                for a peaceful stay.
              </p>
            </div>

            <div className="bg-emerald-950 p-8 flex flex-col items-start gap-4 hover:bg-emerald-900/50 transition-colors duration-300 md:col-span-2 lg:col-span-1">
              <span
                className="iconify text-emerald-400"
                data-icon="lucide:coffee"
                data-width="32"
                data-stroke-width="1.2"
              ></span>
              <h3 className="text-xl font-medium tracking-tight">
                In-Room Dining
              </h3>
              <p className="text-stone-400 text-sm leading-relaxed">
                Enjoy freshly prepared vegetarian meals delivered with care
                from our kitchen below.
              </p>
            </div>
          </div>
        </div>

        {/* Image Section */}
        <div className="mt-12 relative rounded-2xl overflow-hidden h-[500px] shadow-2xl group cursor-pointer">
          <img
            src="https://res.cloudinary.com/di4nynvj6/image/upload/v1768021019/room-bed_usmxai.png"
            alt="Room Interior"
            className="w-full object-center h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-transparent to-transparent opacity-90"></div>

          <div className="absolute bottom-8 left-8 right-8 flex flex-col sm:flex-row items-end justify-between gap-4">
            <div>
              <p className="text-emerald-300 text-sm uppercase tracking-wider font-medium mb-1">
                Accommodation
              </p>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Simple. Clean. Restful.
              </h3>
            </div>

            <a
              href="https://wa.me/9611696059"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-emerald-950 px-6 py-3 rounded-lg font-semibold text-sm hover:bg-stone-200 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              Enquire Now
              <span
                className="iconify"
                data-icon="lucide:arrow-up-right"
                data-width="16"
              ></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
