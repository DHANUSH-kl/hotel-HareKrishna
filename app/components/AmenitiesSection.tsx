// app/components/AmenitiesSection.tsx
export default function AmenitiesSection() {
  return (
    <section id="amenities" className="py-24 px-4 sm:px-6 bg-stone-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-stone-900 mb-2">Amenities</h2>
            <p className="text-stone-500 font-light text-lg">Everything you need for a comfortable stay.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {/* Amenity List */}
          <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-stone-200 shadow-sm">
            <span className="iconify text-emerald-600" data-icon="lucide:snowflake" data-width="20"></span>
            <span className="text-sm font-medium text-stone-700">Air Conditioning</span>
          </div>
          <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-stone-200 shadow-sm">
            <span className="iconify text-emerald-600" data-icon="lucide:tv" data-width="20"></span>
            <span className="text-sm font-medium text-stone-700">Smart TV</span>
          </div>
          <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-stone-200 shadow-sm">
            <span className="iconify text-emerald-600" data-icon="lucide:droplets" data-width="20"></span>
            <span className="text-sm font-medium text-stone-700">24/7 Hot Water</span>
          </div>
          <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-stone-200 shadow-sm">
            <span className="iconify text-emerald-600" data-icon="lucide:shield-check" data-width="20"></span>
            <span className="text-sm font-medium text-stone-700">24h Security</span>
          </div>
          <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-stone-200 shadow-sm">
            <span className="iconify text-emerald-600" data-icon="lucide:car" data-width="20"></span>
            <span className="text-sm font-medium text-stone-700">Free Parking</span>
          </div>
          <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-stone-200 shadow-sm">
            <span className="iconify text-emerald-600" data-icon="lucide:wind" data-width="20"></span>
            <span className="text-sm font-medium text-stone-700">Daily Housekeeping</span>
          </div>
          <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-stone-200 shadow-sm">
            <span className="iconify text-emerald-600" data-icon="lucide:map" data-width="20"></span>
            <span className="text-sm font-medium text-stone-700">Travel Desk</span>
          </div>
          <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-stone-200 shadow-sm">
            <span className="iconify text-emerald-600" data-icon="lucide:phone" data-width="20"></span>
            <span className="text-sm font-medium text-stone-700">Intercom</span>
          </div>
        </div>
      </div>
    </section>
  );
}