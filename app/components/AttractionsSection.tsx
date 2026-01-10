import React from 'react';

export default function AttractionsSection() {
  const attractions = [
    {
      id: 1,
      name: "Mysore Palace",
      distance: "7.5 km",
      time: "~15 min drive",
      icon: "lucide:castle",
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=Mysore+Palace",
      image: "https://images.unsplash.com/photo-1659126574791-13313aa424bd?q=80&w=2664&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      id: 2,
      name: "Chamundeshwari Temple",
      distance: "13 km",
      time: "~25 min drive",
      icon: "lucide:landmark",
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=Chamundeshwari+Temple",
      image: "https://images.unsplash.com/photo-1557062975-92aa401cee64?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bXlzb3JlJTIwY2hhbXVuZGklMjBoaWxsfGVufDB8fDB8fHww"
    },
    {
      id: 3,
      name: "Devaraja Market",
      distance: "7 km",
      time: "~15 min drive",
      icon: "lucide:shopping-bag",
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=Devaraja+Market",
      image: "https://images.borrbo.com/outings/Devaraja%20Market%20Mysore/Devaraja-Market-Ornaments.jpg"
    },
    {
      id: 4,
      name: "St. Philomena's Church",
      distance: "6 km",
      time: "~15 min drive",
      icon: "lucide:church",
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=St+Philomenas+Church",
      image: "https://www.trawell.in/admin/images/upload/33350995St.PhilomenaCathedral_Main.jpg"
    },
    {
      id: 5,
      name: "Mysore Zoo",
      distance: "7 km",
      time: "~12 min drive",
      icon: "lucide:paw-print",
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=Mysore+Zoo",
      image: "https://thumbs.dreamstime.com/b/beautiful-view-giraffe-zoo-zoological-park-mysore-genus-giraffa-392881198.jpg"
    },
    {
      id: 6,
      name: "Brindavan Gardens",
      distance: "24 km",
      time: "~40 min drive",
      icon: "lucide:flower",
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=Brindavan+Gardens",
      image: "https://www.indiasinvitation.com/wp-content/uploads/2016/09/Brindavan-Garden.jpg"
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 bg-stone-50 border-t border-stone-200">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-stone-900 mb-2">
          Nearby Attractions
        </h2>
        <p className="text-stone-500 font-light text-lg mb-12">
          Our central location puts you within easy reach of Mysore's most beloved landmarks.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {attractions.map((attraction) => (
            <div
              key={attraction.id}
              className="group bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-emerald-200 transition-all duration-300"
            >
              {/* Image Section */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={attraction.image}
                  alt={attraction.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-md text-xs font-bold text-stone-800 shadow-sm border border-stone-100 flex items-center gap-1.5">
                  <span
                    className="iconify text-emerald-600"
                    data-icon="lucide:map-pin"
                    data-width="12"
                  ></span>
                  {attraction.distance}
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-stone-900 text-lg">{attraction.name}</h3>
                  <span className="text-emerald-700">
                    <span
                      className="iconify"
                      data-icon={attraction.icon}
                      data-width="20"
                    ></span>
                  </span>
                </div>
                
                <p className="text-stone-500 text-sm mb-6 flex items-center gap-2">
                  <span className="iconify" data-icon="lucide:clock" data-width="14"></span>
                  {attraction.time}
                </p>
                
                <a
                  href={attraction.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-stone-200 text-stone-600 text-sm font-semibold hover:bg-stone-50 hover:text-emerald-900 hover:border-emerald-300 transition-all"
                >
                  <span className="iconify" data-icon="lucide:navigation" data-width="16"></span>
                  Get Directions
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Check-in Info */}
       <div className="mt-12 bg-emerald-950 text-white rounded-2xl p-6 sm:p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-8 shadow-xl">
  <div className="w-full lg:w-auto">
    <h3 className="text-xl sm:text-2xl font-semibold mb-2 text-center lg:text-left">Ready to Book?</h3>
    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-8 mt-4 text-stone-300">
      <div className="text-center sm:text-left">
        <p className="text-xs uppercase tracking-wider text-emerald-400 font-bold mb-1">
          Check-in
        </p>
        <p className="text-base sm:text-lg font-medium">12:00 PM onwards</p>
      </div>
      
      {/* Vertical divider - only visible on sm and above */}
      <div className="hidden sm:block w-px h-8 bg-white/20 self-center"></div>
      
      {/* Horizontal divider - only visible on mobile */}
      <div className="block sm:hidden w-full h-px bg-white/20"></div>
      
      <div className="text-center sm:text-left">
        <p className="text-xs uppercase tracking-wider text-emerald-400 font-bold mb-1">
          Check-out
        </p>
        <p className="text-base sm:text-lg font-medium">11:00 AM</p>
      </div>
    </div>
  </div>
  
  {/* Button - Full width on mobile, auto on larger screens */}
  <a
    href="https://wa.me/1234567890"
    target="_blank"
    rel="noopener noreferrer"
    className="w-full lg:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white text-emerald-950 rounded-xl font-bold text-sm tracking-wide hover:bg-emerald-50 transition-colors shadow-lg text-center whitespace-nowrap"
  >
    Enquire Now
  </a>
</div>
      </div>
    </section>
  );
}