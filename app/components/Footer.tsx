// app/components/Footer.tsx
export default function Footer() {
  return (
    <footer className="bg-stone-100 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10">
          <div>
            <h4 className="font-bold text-stone-900 text-xs uppercase tracking-wider mb-4">Hotel HareKrishna</h4>
            <p className="text-stone-500 text-sm leading-relaxed">Heritage Dining & <br />Boutique Stay</p>
          </div>
          <div>
            <h4 className="font-bold text-stone-900 text-xs uppercase tracking-wider mb-4">Location</h4>
            <p className="text-stone-500 text-sm leading-relaxed">83-1, Alanahalli<br />Mysore India, 570028</p>
          </div>
          <div>
            <h4 className="font-bold text-stone-900 text-xs uppercase tracking-wider mb-4">Contact</h4>
            <p className="text-stone-500 text-sm leading-relaxed hover:text-emerald-800 transition-colors cursor-pointer">+91 96116 96059</p>
            <p className="text-stone-500 text-sm leading-relaxed hover:text-emerald-800 transition-colors cursor-pointer">hotelharekrishnamysuru@gmail.com</p>
          </div>
          <div>
            <h4 className="font-bold text-stone-900 text-xs uppercase tracking-wider mb-4">Social</h4>
            <div className="flex gap-4">
              <a href="#" className="text-stone-400 hover:text-emerald-800 transition-colors">
                <span className="iconify" data-icon="lucide:instagram" data-width="20"></span>
              </a>
              <a href="#" className="text-stone-400 hover:text-emerald-800 transition-colors">
                <span className="iconify" data-icon="lucide:facebook" data-width="20"></span>
              </a>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-stone-200 text-xs text-stone-400">
          <p>&copy; 2024 Leaf & Stone. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-stone-600">Privacy</a>
            <a href="#" className="hover:text-stone-600">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}