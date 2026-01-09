// app/components/AttractionsSection.tsx
export default function AttractionsSection() {
  return (
    <section className="py-24 px-4 sm:px-6 bg-stone-50 border-t border-stone-200">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-semibold tracking-tight text-stone-900 mb-2">Nearby Attractions</h2>
        <p className="text-stone-500 font-light mb-12">Our central location puts you within easy reach of Mysore's most beloved landmarks.</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Attraction 1 */}
          <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-emerald-100 text-emerald-800 p-2 rounded-lg">
                <span className="iconify" data-icon="lucide:castle" data-width="20"></span>
              </div>
              <span className="text-xs font-bold bg-stone-100 px-2 py-1 rounded text-stone-600">1.5 km</span>
            </div>
            <h3 className="font-bold text-stone-900 text-lg mb-1">Mysore Palace</h3>
            <p className="text-stone-500 text-sm">~5 min drive</p>
          </div>

          {/* Attraction 2 */}
          <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-emerald-100 text-emerald-800 p-2 rounded-lg">
                <span className="iconify" data-icon="lucide:landmark" data-width="20"></span>
              </div>
              <span className="text-xs font-bold bg-stone-100 px-2 py-1 rounded text-stone-600">13 km</span>
            </div>
            <h3 className="font-bold text-stone-900 text-lg mb-1">Chamundeshwari Temple</h3>
            <p className="text-stone-500 text-sm">~25 min drive</p>
          </div>

          {/* Attraction 3 */}
          <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-emerald-100 text-emerald-800 p-2 rounded-lg">
                <span className="iconify" data-icon="lucide:shopping-bag" data-width="20"></span>
              </div>
              <span className="text-xs font-bold bg-stone-100 px-2 py-1 rounded text-stone-600">1 km</span>
            </div>
            <h3 className="font-bold text-stone-900 text-lg mb-1">Devaraja Market</h3>
            <p className="text-stone-500 text-sm">~3 min drive</p>
          </div>

          {/* Attraction 4 */}
          <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-emerald-100 text-emerald-800 p-2 rounded-lg">
                <span className="iconify" data-icon="lucide:church" data-width="20"></span>
              </div>
              <span className="text-xs font-bold bg-stone-100 px-2 py-1 rounded text-stone-600">2 km</span>
            </div>
            <h3 className="font-bold text-stone-900 text-lg mb-1">St. Philomena's Church</h3>
            <p className="text-stone-500 text-sm">~8 min drive</p>
          </div>

          {/* Attraction 5 */}
          <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-emerald-100 text-emerald-800 p-2 rounded-lg">
                <span className="iconify" data-icon="lucide:paw-print" data-width="20"></span>
              </div>
              <span className="text-xs font-bold bg-stone-100 px-2 py-1 rounded text-stone-600">2.5 km</span>
            </div>
            <h3 className="font-bold text-stone-900 text-lg mb-1">Mysore Zoo</h3>
            <p className="text-stone-500 text-sm">~10 min drive</p>
          </div>

          {/* Attraction 6 */}
          <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-emerald-100 text-emerald-800 p-2 rounded-lg">
                <span className="iconify" data-icon="lucide:flower" data-width="20"></span>
              </div>
              <span className="text-xs font-bold bg-stone-100 px-2 py-1 rounded text-stone-600">20 km</span>
            </div>
            <h3 className="font-bold text-stone-900 text-lg mb-1">Brindavan Gardens</h3>
            <p className="text-stone-500 text-sm">~35 min drive</p>
          </div>
        </div>

        {/* Check-in Info */}
        <div className="mt-12 bg-emerald-950 text-white rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div>
            <h3 className="text-2xl font-semibold mb-2">Ready to Book?</h3>
            <div className="flex gap-8 mt-4 text-stone-300">
              <div>
                <p className="text-xs uppercase tracking-wider text-emerald-400 font-bold mb-1">Check-in</p>
                <p className="text-lg font-medium">12:00 PM onwards</p>
              </div>
              <div className="w-px bg-white/20"></div>
              <div>
                <p className="text-xs uppercase tracking-wider text-emerald-400 font-bold mb-1">Check-out</p>
                <p className="text-lg font-medium">11:00 AM</p>
              </div>
            </div>
          </div>
          <a 
            href="https://wa.me/1234567890" 
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto px-8 py-4 bg-white text-emerald-950 rounded-xl font-bold text-sm tracking-wide hover:bg-emerald-50 transition-colors shadow-lg text-center"
          >
            Check Availability Now
          </a>
        </div>
      </div>
    </section>
  );
}