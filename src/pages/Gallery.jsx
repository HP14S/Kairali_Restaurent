import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { galleryItems } from '../data/restaurantData';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filters = ['All', 'Food', 'Interior', 'Events', 'Heritage'];

  // Filtered gallery items
  const filteredGallery = useMemo(() => {
    return galleryItems.filter(item => activeFilter === 'All' || item.category === activeFilter);
  }, [activeFilter]);

  const openLightbox = (id) => {
    const idx = galleryItems.findIndex(item => item.id === id);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrevLightBox = (e) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => (prev === 0 ? galleryItems.length - 1 : prev - 1));
    }
  };

  const handleNextLightBox = (e) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => (prev === galleryItems.length - 1 ? 0 : prev + 1));
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-cream overflow-hidden pb-16">
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center space-y-4">
        <span className="text-primary text-xs tracking-widest font-sans font-bold uppercase block">
          Visual Grandeur
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-primary">The Heritage Canvas</h1>
        <p className="text-xs sm:text-sm text-gray-500 font-light max-w-lg mx-auto leading-relaxed">
          Gaze upon our architectural woodcraft, live hearth flame, organic spice selections, and curated private dining lounges.
        </p>
      </section>

      {/* Filter Options */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 border-t border-b border-secondary/10 mb-10">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 justify-start md:justify-center scrollbar-none">
          {filters.map((filt) => (
            <button
              key={filt}
              onClick={() => setActiveFilter(filt)}
              className={`py-2 px-5 text-xs font-semibold tracking-wider uppercase rounded-full transition-all duration-300 cursor-pointer ${
                activeFilter === filt
                  ? 'bg-primary text-secondary shadow-md scale-105'
                  : 'bg-white text-text-main border border-gray-100 hover:border-secondary hover:bg-cream'
              }`}
            >
              {filt}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry Image Columns */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="break-inside-avoid relative rounded-sm overflow-hidden border border-secondary/10 shadow-lg group bg-black cursor-pointer"
                onClick={() => openLightbox(item.id)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-750 opacity-90 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />

                {/* Cover Overlay Hover states */}
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6 z-10">
                  <span className="self-end bg-secondary text-dark text-[8.5px] font-bold tracking-widest uppercase px-2.5 py-1.5 rounded-sm shadow-md">
                    {item.category}
                  </span>

                  <div className="space-y-2 text-cream">
                    <Maximize2 className="w-5 h-5 text-secondary absolute top-6 left-6" />
                    <h3 className="font-serif text-xl font-bold tracking-wide mt-auto">{item.title}</h3>
                    <p className="text-[11px] text-cream/80 font-light leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* LIGHTBOX MODAL TRIGGER */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 bg-dark/95 backdrop-blur-md"
            />

            {/* Content Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35 }}
              className="relative max-w-5xl w-full z-10 flex flex-col items-center justify-center"
            >
              {/* Close Button top-right */}
              <button
                onClick={closeLightbox}
                className="absolute -top-12 md:top-4 right-0 md:-right-12 z-20 text-cream hover:text-secondary p-1.5 border border-cream/25 hover:border-secondary rounded-full bg-dark"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative w-full aspect-video md:max-h-[75vh] min-h-[300px] overflow-hidden rounded-sm border border-secondary/15 shadow-2xl bg-black">
                <img
                  src={galleryItems[lightboxIndex].image}
                  alt={galleryItems[lightboxIndex].title}
                  className="w-full h-full object-contain pointer-events-none"
                  referrerPolicy="no-referrer"
                />

                {/* Left Switcher Arrow */}
                <button
                  onClick={handlePrevLightBox}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-dark/70 text-cream p-2.5 rounded-full hover:bg-secondary hover:text-dark border border-cream/20 hover:border-secondary transition-colors cursor-pointer"
                  aria-label="Previous frame"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Right Switcher Arrow */}
                <button
                  onClick={handleNextLightBox}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-dark/70 text-cream p-2.5 rounded-full hover:bg-secondary hover:text-dark border border-cream/20 hover:border-secondary transition-colors cursor-pointer"
                  aria-label="Next frame"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Informative description strip under image */}
              <div className="w-full text-center mt-5 text-cream space-y-1.5 px-4 bg-primary/25 border border-white/5 py-4 rounded-sm">
                <span className="text-secondary text-[10px] tracking-[0.2em] font-bold uppercase">
                  {galleryItems[lightboxIndex].category} ({lightboxIndex + 1}/{galleryItems.length})
                </span>
                <h3 className="font-serif text-xl md:text-2xl font-bold">{galleryItems[lightboxIndex].title}</h3>
                <p className="text-xs text-cream/80 max-w-lg mx-auto font-light leading-relaxed">
                  {galleryItems[lightboxIndex].description}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
