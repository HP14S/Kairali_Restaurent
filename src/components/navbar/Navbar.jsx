import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Calendar, Phone, MapPin } from 'lucide-react';

export default function Navbar({ onBookClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleScroll = () => {
      try {
        if (window.scrollY > 50) {
          setIsScrolled(true);
        } else {
          setIsScrolled(false);
        }
      } catch (e) {
        // Safe fallback
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Menu', path: '/menu' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ease-in-out ${
          isScrolled
            ? 'bg-primary/95 backdrop-blur-md shadow-lg py-3 border-b border-white/5'
            : 'bg-gradient-to-b from-dark/80 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex flex-col items-start group">
              <span className="text-secondary font-cinzel text-2xl tracking-[0.2em] leading-none font-bold uppercase transition-colors group-hover:text-white">
                KAIRALI
              </span>
              <span className="text-[9px] text-cream/90 tracking-[0.25em] -mt-0.5 uppercase">
                AUTHENTIC KERALA CUISINE
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8" id="desktop-nav">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium tracking-wider uppercase transition-colors relative py-1 ${
                    isActive(link.path)
                      ? 'text-secondary'
                      : 'text-cream/90 hover:text-white'
                  }`}
                >
                  {link.name}
                  {isActive(link.path) && (
                    <motion.div
                      layoutId="activeUnderline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
            </nav>

            {/* Right Action buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <a
                href="tel:+91484255555"
                className="text-cream/90 hover:text-secondary flex items-center gap-1.5 text-xs tracking-wider"
              >
                <Phone className="w-3.5 h-3.5 text-secondary" />
                <span>+91 484 255555</span>
              </a>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onBookClick}
                className="bg-secondary text-dark cursor-pointer font-serif px-5 py-2.5 rounded-sm hover:bg-white hover:text-primary transition-colors duration-300 text-xs font-bold tracking-widest uppercase flex items-center gap-2 shadow-sm shadow-black/20"
              >
                <Calendar className="w-3.5 h-3.5" />
                Book Table
              </motion.button>
            </div>

            {/* Mobile Menu Action button */}
            <div className="flex md:hidden items-center space-x-3">
              <button
                onClick={onBookClick}
                className="bg-secondary text-dark cursor-pointer font-serif p-2 rounded-sm text-xs font-bold uppercase tracking-wider"
              >
                Book
              </button>
              <button
                id="mobile-menu-trigger"
                onClick={() => setIsMobileMenuOpen(true)}
                className="text-cream hover:text-secondary p-1 focus:outline-none"
                aria-label="Open Mobile Menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-in Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-dark z-50 backdrop-blur-sm"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-4/5 max-w-xs bg-primary text-cream z-50 shadow-2xl flex flex-col justify-between"
              id="mobile-nav-drawer"
            >
              <div>
                <div className="flex items-center justify-between p-6 border-b border-cream/10">
                  <div className="flex flex-col items-start">
                    <span className="text-secondary font-cinzel text-xl tracking-[0.2em] leading-none font-bold uppercase">
                      KAIRALI
                    </span>
                    <span className="text-[8px] text-cream/75 tracking-[0.25em] -mt-0.5 uppercase">
                      KERALA CUISINE
                    </span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-cream hover:text-secondary p-1.5 rounded-full border border-cream/10 focus:outline-none"
                    aria-label="Close mobile menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="p-6 flex flex-col space-y-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      to={link.path}
                      className={`text-lg font-medium font-serif tracking-wider uppercase py-2 border-b border-white/5 block ${
                        isActive(link.path) ? 'text-secondary' : 'text-cream/80'
                      }`}
                    >
                      {link.name}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="p-6 border-t border-cream/10 space-y-5 bg-dark/20">
                <div className="space-y-3">
                  <div className="flex items-start gap-3 text-xs text-cream/70">
                    <MapPin className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                    <span>Heritage Villa, NH-47 Bypass, Kochi, Kerala PIN-682025</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-cream/70">
                    <Phone className="w-4 h-4 text-secondary flex-shrink-0" />
                    <span>+91 484 255555 / 266666</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onBookClick();
                  }}
                  className="w-full bg-secondary text-dark font-serif font-bold py-3.5 tracking-widest text-xs uppercase flex items-center justify-center gap-2 rounded-sm shadow-md"
                >
                  <Calendar className="w-4 h-4" />
                  Reserve a Table
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
