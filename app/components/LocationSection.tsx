// app/components/LocationSection.tsx
export default function LocationSection() {
  return (
    <section id="location" className="py-24 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Left: Text Info */}
          <div className="flex flex-col justify-center">
            <span className="text-emerald-700 font-semibold tracking-wider text-xs uppercase mb-2 block">Location</span>
            <h2 className="text-3xl md:text-5xl font-semibold text-stone-900 tracking-tight mb-6">
              Located in the Heart of Mysore
            </h2>
            <p className="text-stone-600 leading-relaxed mb-8 text-lg font-light">
              Easy access to all major attractions. Start your Mysore adventure from here. We are situated centrally, making it effortless to explore the rich heritage of the city.
            </p>
            
            <div className="bg-stone-50 p-6 rounded-2xl border border-stone-100 mb-8">
              <div className="flex items-start gap-4 mb-4">
                <span className="mt-1 text-emerald-700"><span className="iconify" data-icon="lucide:map-pin" data-width="20"></span></span>
                <div>
                  <h4 className="font-semibold text-stone-900 text-sm">Our Address</h4>
                  <p className="text-stone-500 text-sm mt-1 leading-relaxed">No. 12, Heritage Road, City Center<br />Mysore, Karnataka 570001, India</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="mt-1 text-emerald-700"><span className="iconify" data-icon="lucide:phone" data-width="20"></span></span>
                <div>
                  <h4 className="font-semibold text-stone-900 text-sm">Contact Front Desk</h4>
                  <p className="text-stone-500 text-sm mt-1">+91 98765 43210</p>
                </div>
              </div>
            </div>

            <a 
              href="https://maps.google.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 text-white bg-stone-900 px-6 py-3 rounded-lg font-medium text-sm hover:bg-stone-800 transition-colors"
            >
              Open in Google Maps
              <span className="iconify" data-icon="lucide:external-link" data-width="16"></span>
            </a>
          </div>

          {/* Right: Map Embed */}
          <div className="h-[400px] lg:h-auto rounded-3xl overflow-hidden shadow-2xl border border-stone-200 relative bg-stone-100">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62386.99264426544!2d76.61351284999999!3d12.305134900000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baf70381d572ef9%3A0x2b89ece8c0f8396d!2sMysuru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(0.5) contrast(1.1)' }}
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Leaf & Stone Location Map"
            />
          </div>
        </div>
      </div>
    </section>
  );
}