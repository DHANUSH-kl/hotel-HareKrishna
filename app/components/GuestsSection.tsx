// app/components/GuestsSection.tsx
export default function GuestsSection() {
  return (
    <section className="py-24 px-4 sm:px-6 bg-white border-y border-stone-200">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-emerald-700 font-semibold tracking-wider text-xs uppercase mb-3 block">Our Guests</span>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-stone-900 mb-4">Who Is This Place For?</h2>
          <p className="text-stone-500 text-lg font-light">Whether you're traveling for faith, food, or family — there's a place for you here.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Item 1 */}
          <div className="p-8 rounded-2xl bg-stone-50 border border-stone-100 hover:border-emerald-200 transition-colors group">
            <div className="w-12 h-12 rounded-full bg-white border border-stone-200 flex items-center justify-center text-emerald-700 mb-6 group-hover:scale-110 transition-transform">
              <span className="iconify" data-icon="lucide:users" data-width="24" data-stroke-width="1.5"></span>
            </div>
            <h3 className="text-lg font-semibold text-stone-900 mb-2">Families Visiting</h3>
            <p className="text-sm text-stone-500">Spacious connecting rooms and family-friendly dining options tailored for togetherness.</p>
          </div>

          {/* Item 2 */}
          <div className="p-8 rounded-2xl bg-stone-50 border border-stone-100 hover:border-emerald-200 transition-colors group">
            <div className="w-12 h-12 rounded-full bg-white border border-stone-200 flex items-center justify-center text-emerald-700 mb-6 group-hover:scale-110 transition-transform">
              <span className="iconify" data-icon="lucide:utensils" data-width="24" data-stroke-width="1.5"></span>
            </div>
            <h3 className="text-lg font-semibold text-stone-900 mb-2">Food Lovers</h3>
            <p className="text-sm text-stone-500">For those who travel to eat. Experience authentic local flavors right downstairs.</p>
          </div>

          {/* Item 3 */}
          <div className="p-8 rounded-2xl bg-stone-50 border border-stone-100 hover:border-emerald-200 transition-colors group">
            <div className="w-12 h-12 rounded-full bg-white border border-stone-200 flex items-center justify-center text-emerald-700 mb-6 group-hover:scale-110 transition-transform">
              <span className="iconify" data-icon="lucide:sun" data-width="24" data-stroke-width="1.5"></span>
            </div>
            <h3 className="text-lg font-semibold text-stone-900 mb-2">Pilgrims & Devotees</h3>
            <p className="text-sm text-stone-500">A peaceful, clean sanctuary to rest before or after your temple visits.</p>
          </div>

          {/* Item 4 */}
          <div className="p-8 rounded-2xl bg-stone-50 border border-stone-100 hover:border-emerald-200 transition-colors group">
            <div className="w-12 h-12 rounded-full bg-white border border-stone-200 flex items-center justify-center text-emerald-700 mb-6 group-hover:scale-110 transition-transform">
              <span className="iconify" data-icon="lucide:wallet" data-width="24" data-stroke-width="1.5"></span>
            </div>
            <h3 className="text-lg font-semibold text-stone-900 mb-2">Budget Travelers</h3>
            <p className="text-sm text-stone-500">Premium comfort without the premium price tag. Luxury made accessible.</p>
          </div>
        </div>
      </div>
    </section>
  );
}