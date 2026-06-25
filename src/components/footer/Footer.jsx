import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ArrowUp, Send, Facebook, Instagram, Music } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      try {
        window.scrollTo(0, 0);
      } catch (err) {
        // Safe fallback
      }
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="bg-dark text-cream pt-16 pb-8 border-t border-secondary/10 relative">
      {/* Scroll to Top */}
      <button
        onClick={scrollToTop}
        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-secondary text-dark p-3 rounded-full hover:bg-cream hover:text-primary transition-all duration-300 shadow-xl border border-secondary/20 group cursor-pointer"
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
      </button>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Brand & Philosophy */}
          <div className="space-y-4">
            <Link to="/" className="flex flex-col items-start">
              <span className="text-secondary font-cinzel text-2xl tracking-[0.2em] leading-none font-bold uppercase">
                KAIRALI
              </span>
              <span className="text-[9px] text-cream/70 tracking-[0.25em] -mt-0.5 uppercase">
                AUTHENTIC KERALA CUISINE
              </span>
            </Link>
            <p className="text-sm text-cream/70 font-light leading-relaxed">
              Preserving legacy culinary history with the purity of hand-ground spices, cold-pressed coconut oil, and grandfathered methods of wood-fired roasting in Kumarakom and Kochi.
            </p>
            {/* Social Icons */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="no-referrer"
                className="w-8 h-8 rounded-full border border-cream/20 flex items-center justify-center hover:bg-secondary hover:text-dark hover:border-secondary transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="no-referrer"
                className="w-8 h-8 rounded-full border border-cream/20 flex items-center justify-center hover:bg-secondary hover:text-dark hover:border-secondary transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://spotify.com"
                target="_blank"
                rel="no-referrer"
                className="w-8 h-8 rounded-full border border-cream/20 flex items-center justify-center hover:bg-secondary hover:text-dark hover:border-secondary transition-colors duration-300"
                aria-label="Spotify (Traditional Carnatic Playlists)"
              >
                <Music className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-secondary font-serif text-lg tracking-wider font-semibold mb-5 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-secondary">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm font-light text-cream/80">
              <li>
                <Link to="/" className="hover:text-secondary hover:pl-1 transition-all">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-secondary hover:pl-1 transition-all">Our Legacy</Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-secondary hover:pl-1 transition-all">Sensory Menu</Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-secondary hover:pl-1 transition-all">Visual Gallery</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-secondary hover:pl-1 transition-all">Contact & Maps</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div>
            <h4 className="text-secondary font-serif text-lg tracking-wider font-semibold mb-5 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-secondary">
              The Sanctuary
            </h4>
            <ul className="space-y-4 text-sm font-light text-cream/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                <span>Heritage Villa, NH-47 Bypass, Kochi, Kerala PIN-682025</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-secondary flex-shrink-0" />
                <span>+91 90000 00000 / +91 90000 11111</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-secondary flex-shrink-0" />
                <span>dine@kairalicafe.com</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Hours & Newsletter */}
          <div>
            <h4 className="text-secondary font-serif text-lg tracking-wider font-semibold mb-5 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-secondary">
              Dining Hours
            </h4>
            <ul className="space-y-3 text-sm font-light text-cream/80 mb-5">
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-secondary">Weekdays (Mon - Fri)</p>
                  <p>Breakfast: 08:00 AM - 11:00 AM</p>
                  <p>Lunch & Dinner: 12:00 PM - 10:30 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-secondary">Weekends (Sat - Sun)</p>
                  <p>Non-stop Feast: 08:30 AM - 11:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-cream/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-cream/50">
          <div>
            <p>© {currentYear} Kairali Premium Restaurant. All Rights Reserved. Crafted for legacy epicures.</p>
            <p className="mt-1 text-secondary font-medium tracking-wider uppercase text-[10px]">Developed by Capitalads</p>
          </div>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <a href="#" className="hover:text-secondary">Terms of Service</a>
            <span>•</span>
            <a href="#" className="hover:text-secondary">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-secondary">Sitemap</a>
          </div>
        </div>
      </div>

      {/* WhatsApp Chat Floating Trigger */}
      <a
        href="https://wa.me/919000000000?text=Hello%20Kairali%20Restaurant,%20I'd%20like%20to%20inquire%20about%20a%20table%20reservation."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-30 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group animate-bounce"
        aria-label="Chat on WhatsApp"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-6 h-6"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.742.002-2.602-1.005-5.05-2.835-6.882-1.83-1.831-4.264-2.84-6.864-2.841-5.441 0-9.864 4.372-9.869 9.746-.002 1.761.47 3.48 1.365 5.013l-.991 3.624 3.799-.981l.348.192z" />
        </svg>
        <span className="absolute right-14 bg-dark text-cream text-[11px] font-sans tracking-wider py-1.5 px-3 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap border border-secondary/20 shadow-lg">
          Book over WhatsApp
        </span>
      </a>
    </footer>
  );
}
