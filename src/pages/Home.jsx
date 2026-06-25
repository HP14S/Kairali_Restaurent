import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowRight, Zap, Flame, Award, Heart, ShieldCheck, Soup, Smile, Star, ArrowLeftRight } from 'lucide-react';
import { menuItems, testimonials, galleryItems } from '../data/restaurantData';

export default function Home({ onBookClick }) {
  const navigate = useNavigate();
  const signatureDishes = menuItems.filter(item => item.isPopular || item.isChefSpecial).slice(0, 6);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const prevSignature = () => {
    if (signatureDishes.length === 0) return;
    setCarouselIndex(prev => (prev === 0 ? signatureDishes.length - 1 : prev - 1));
  };

  const nextSignature = () => {
    if (signatureDishes.length === 0) return;
    setCarouselIndex(prev => (prev === signatureDishes.length - 1 ? 0 : prev + 1));
  };

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const prevTestimonial = () => {
    if (testimonials.length === 0) return;
    setActiveTestimonial(prev => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    if (testimonials.length === 0) return;
    setActiveTestimonial(prev => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="overflow-hidden">
      {/* 1. HERO SECTION */}
      <section id="hero" className="relative h-[90vh] sm:h-screen flex items-center justify-center text-center">
        {/* Parallax Image Overlay */}
        <div className="absolute inset-0 bg-dark z-0">
          <img
            src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1600"
            alt="Kairali Premium Atmosphere"
            className="w-full h-full object-cover opacity-35 scale-105 select-none"
            referrerPolicy="no-referrer"
          />
          {/* Subtle gradient overlay to ensure premium text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-primary/30" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <span className="text-secondary text-xs sm:text-sm tracking-[0.3em] font-sans font-semibold uppercase block bg-white/5 backdrop-blur-md px-4 py-1.5 rounded-full inline-block border border-white/10">
              Noble Culinary Heritage of Kerala
            </span>
            <h1 className="text-cream font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.1]">
              Experience Authentic <br className="hidden sm:inline" />
              <span className="text-secondary">Kerala Flavours</span>
            </h1>
            <p className="text-cream/90 font-sans text-sm sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
              Traditional legacy recipes, hand-sourced organic spices, cold-pressed oils, and warm South Indian hospitality.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={() => navigate('/menu')}
              className="w-full sm:w-auto bg-primary text-cream font-serif hover:bg-secondary hover:text-dark px-8 py-4 rounded-sm tracking-widest text-xs font-bold uppercase transition-all duration-300 shadow-xl border border-secondary/10 cursor-pointer"
            >
              Explore Menu
            </button>
            <button
              onClick={onBookClick}
              className="w-full sm:w-auto bg-transparent text-cream border border-secondary/60 hover:border-white hover:bg-white/10 px-8 py-4 rounded-sm tracking-widest text-xs font-serif font-bold uppercase transition-all duration-300 cursor-pointer"
            >
              Book a Table
            </button>
          </motion.div>
        </div>

        {/* Visual Scroll Down Hint */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-1.5 text-cream/40 text-[10px] tracking-widest uppercase">
          <span>Scroll down</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-3 bg-secondary rounded-full"
          />
        </div>
      </section>

      {/* 2. FEATURE CARDS */}
      <section className="bg-cream py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1: Fresh Ingredients */}
            <motion.div
              whileHover={{ y: -8 }}
              className="bg-white p-8 border border-secondary/10 shadow-lg text-center rounded-sm space-y-3 relative group overflow-hidden"
              id="feature-fresh"
            >
              <div className="w-12 h-12 rounded-full bg-cream mx-auto flex items-center justify-center text-primary border border-secondary/10 group-hover:bg-primary group-hover:text-secondary transition-all">
                <Soup className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl font-bold text-primary">Fresh Ingredients</h3>
              <p className="text-sm text-text-main font-light leading-relaxed">
                Vegetables harvested at dawn, single-origin spices ground daily, and fresh catches directly from coastal fishing nets.
              </p>
            </motion.div>

            {/* Feature 2: Family Dining */}
            <motion.div
              whileHover={{ y: -8 }}
              className="bg-white p-8 border border-secondary/10 shadow-lg text-center rounded-sm space-y-3 relative group overflow-hidden"
              id="feature-family"
            >
              <div className="w-12 h-12 rounded-full bg-cream mx-auto flex items-center justify-center text-primary border border-secondary/10 group-hover:bg-primary group-hover:text-secondary transition-all">
                <Smile className="w-5 h-5 animate-pulse" />
              </div>
              <h3 className="font-serif text-xl font-bold text-primary">Family Dining</h3>
              <p className="text-sm text-text-main font-light leading-relaxed">
                Warm environment celebrating hospitality, catering perfectly to multi-generational banquets and cozy family tables.
              </p>
            </motion.div>

            {/* Feature 3: Fast Dining options */}
            <motion.div
              whileHover={{ y: -8 }}
              className="bg-white p-8 border border-secondary/10 shadow-lg text-center rounded-sm space-y-3 relative group overflow-hidden"
              id="feature-fast"
            >
              <div className="w-12 h-12 rounded-full bg-cream mx-auto flex items-center justify-center text-primary border border-secondary/10 group-hover:bg-primary group-hover:text-secondary transition-all">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl font-bold text-primary">Responsive Service</h3>
              <p className="text-sm text-text-main font-light leading-relaxed">
                Whether a business luncheon or a grand ceremonial dining, our prompt, attentive hosts guarantee effortless speed without shortcuts.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE DISHES DESIGNER CAROUSEL */}
      <section className="bg-primary pt-20 pb-24 text-cream relative overflow-hidden">
        {/* Decorative backdrop elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-cream/5 rounded-full blur-3xl -mr-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -ml-48" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row items-center justify-between mb-12">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-secondary text-xs tracking-widest font-sans font-bold uppercase">
                Chef Saji’s Masterworks
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold leading-tight">
                Our Signature Dishes
              </h2>
            </div>
            {/* Nav Arrows */}
            <div className="flex items-center gap-3 mt-6 md:mt-0">
              <button
                onClick={prevSignature}
                className="p-3 border border-cream/25 text-cream hover:bg-secondary hover:text-dark hover:border-secondary transition-all rounded-full cursor-pointer"
                aria-label="Previous signature dish"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSignature}
                className="p-3 border border-cream/25 text-cream hover:bg-secondary hover:text-dark hover:border-secondary transition-all rounded-full cursor-pointer"
                aria-label="Next signature dish"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Carousel Body */}
          <div className="relative">
            <div className="relative h-[480px] overflow-hidden rounded-sm bg-dark/20 p-1">
              <AnimatePresence mode="wait">
                {signatureDishes[carouselIndex] ? (() => {
                  const dish = signatureDishes[carouselIndex];
                  return (
                    <motion.div
                      key={carouselIndex}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      transition={{ duration: 0.5 }}
                      className="grid grid-cols-1 md:grid-cols-12 h-full gap-8 items-center"
                    >
                      {/* Photo Component */}
                      <div className="md:col-span-5 h-[240px] md:h-full relative overflow-hidden rounded-sm border border-secondary/15 shadow-2xl">
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="w-full h-full object-cover select-none hover:scale-105 transition-transform duration-[2s]"
                          referrerPolicy="no-referrer"
                        />
                        {dish.isChefSpecial && (
                          <span className="absolute top-4 left-4 bg-secondary text-dark text-[9px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-sm shadow-md">
                            Chef Special
                          </span>
                        )}
                      </div>

                      {/* Description Details Card */}
                      <div className="md:col-span-7 flex flex-col justify-center space-y-6 px-2 md:px-6">
                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <span className="text-secondary text-xs tracking-wider uppercase font-semibold">
                              {dish.category}
                            </span>
                            <span>•</span>
                            <span className="text-cream/60 text-xs font-light">
                              Cooking: {dish.prepTime}
                            </span>
                          </div>
                          <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-wide">
                            {dish.name}
                          </h3>
                          <div className="flex items-center gap-3">
                            {dish.isSpicy && (
                              <span className="bg-secondary/15 border border-secondary/25 text-secondary text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-sm flex items-center gap-1">
                                <Flame className="w-3.5 h-3.5" /> Aromatic Fiery
                              </span>
                            )}
                            {dish.isVegetarian ? (
                              <span className="bg-emerald-500/15 border border-emerald-500/20 text-emerald-300 text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-sm">
                                Pure Veg
                              </span>
                            ) : (
                              <span className="bg-secondary/15 border border-secondary/25 text-secondary text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-sm">
                                Premium Legacy Meat
                              </span>
                            )}
                          </div>
                        </div>

                        <p className="text-cream/85 text-sm sm:text-base font-light font-sans leading-relaxed">
                          {dish.description}
                        </p>

                        <div className="flex items-center justify-between border-t border-cream/10 pt-6">
                          <div className="space-y-0.5">
                            <p className="text-[10px] uppercase text-cream/40 tracking-widest">Aesthetic Pricing</p>
                            <p className="font-serif text-2xl font-bold text-secondary">₹{dish.price}</p>
                          </div>

                          <button
                            onClick={() => navigate('/menu')}
                            className="bg-transparent text-secondary border border-secondary/40 hover:bg-secondary hover:text-dark hover:border-secondary px-5 py-2.5 rounded-sm font-serif text-xs font-bold uppercase tracking-wider transition-colors duration-300 flex items-center gap-2 cursor-pointer"
                          >
                            Browse all dishes
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })() : null}
              </AnimatePresence>
            </div>
            {/* Small dot page selectors */}
            <div className="flex items-center justify-center gap-2 mt-8">
              {signatureDishes.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCarouselIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                    carouselIndex === idx ? 'w-6 bg-secondary' : 'bg-cream/20'
                  }`}
                  aria-label={`Go to page ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. ABOUT PREVIEW SECTION */}
      <section className="bg-cream py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual Column */}
            <div className="lg:col-span-5 relative" id="about-preview-visuals">
              <div className="relative z-10 w-4/5 h-[360px] rounded-sm overflow-hidden border border-secondary/20 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&q=80&w=600"
                  alt="Traditional grinder grinding spices"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute top-1/4 right-0 w-3/5 h-[260px] z-20 rounded-sm overflow-hidden border border-secondary/20 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600"
                  alt="Nalukettu wooden sanctuary courtyard"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Gold frame element */}
              <div className="absolute -bottom-4 -left-4 w-1/2 h-1/2 border-b-2 border-l-2 border-secondary z-0" />
            </div>

            {/* Informative Column */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-primary text-xs tracking-widest font-sans font-bold uppercase">
                The Heritage Story
          </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold leading-tight text-primary">
                A Legacy Crafted by <br />
                <span className="text-secondary">Heirloom Hands</span>
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-text-main font-light font-sans leading-relaxed">
                <p>
                  At Kairali, we believe a country’s identity is anchored in the warmth of its hearth. Founded over 18 years ago, we chose a majestic, restored timber manor (Nalukettu) in Kochi to anchor our sanctuary of classical flavours.
                </p>
                <p>
                  Every blend, from our pungent Malabar fish curry spice pastes to our slow-baked banana leaf wraps, is prepared using stone mortar pests and wood-fired steam chambers. No speed enhancers, no artificial extracts — only sheer, slow-cooked patience.
                </p>
              </div>

              <div className="flex flex-wrap gap-6 pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-primary">Michelin Preserved</h4>
                    <p className="text-[11px] text-gray-500 font-light">Ancient heritage techniques honored</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Heart className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-primary">Organic Spices</h4>
                    <p className="text-[11px] text-gray-500 font-light">Sourced directly from native Wayanad soil</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 text-left">
                <Link
                  to="/about"
                  className="text-primary font-serif font-bold text-xs tracking-widest uppercase flex items-center gap-2 group hover:text-secondary duration-300"
                >
                  Discover our full saga
                  <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="bg-dark text-cream py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="text-secondary text-xs tracking-widest font-sans font-bold uppercase">
              Our Uncompromising Standards
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold leading-tight">
              Why Epicures Choose Kairali
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1 */}
            <div className="p-6 bg-white/5 border border-white/5 hover:border-secondary/20 transition-all rounded-sm text-center space-y-4">
              <div className="w-12 h-12 bg-secondary/10 text-secondary border border-secondary/20 rounded-full mx-auto flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold">100% Authentic Recipes</h3>
              <p className="text-xs text-cream/70 font-light leading-relaxed">
                Generations-old formulae strictly adhering to manual coconut milk extractions and real banana leaf roasting techniques.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-6 bg-white/5 border border-white/5 hover:border-secondary/20 transition-all rounded-sm text-center space-y-4">
              <div className="w-12 h-12 bg-secondary/10 text-secondary border border-secondary/20 rounded-full mx-auto flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold">Premium Ambience</h3>
              <p className="text-xs text-cream/70 font-light leading-relaxed">
                Handcrafted teak furniture, bronze oil lamps, and Carnatic instrumental flute flows creating an enveloping traditional setting.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-6 bg-white/5 border border-white/5 hover:border-secondary/20 transition-all rounded-sm text-center space-y-4">
              <div className="w-12 h-12 bg-secondary/10 text-secondary border border-secondary/20 rounded-full mx-auto flex items-center justify-center">
                <Flame className="w-6 h-6 animate-pulse" />
              </div>
              <h3 className="font-serif text-lg font-bold">Experienced Chefs</h3>
              <p className="text-xs text-cream/70 font-light leading-relaxed">
                Led by veterans specializing in heirloom recipes mapping back to homesteads in Travancore and Malabar districts.
              </p>
            </div>

            {/* Card 4 */}
            <div className="p-6 bg-white/5 border border-white/5 hover:border-secondary/20 transition-all rounded-sm text-center space-y-4">
              <div className="w-12 h-12 bg-secondary/10 text-secondary border border-secondary/20 rounded-full mx-auto flex items-center justify-center">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold">Pristine Spices</h3>
              <p className="text-xs text-cream/70 font-light leading-relaxed">
                Single-origin condiments hand-sourced from cooperative family-farms in the rolling hills of Wayanad.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="bg-cream py-20 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="space-y-4">
            <span className="text-primary text-xs tracking-widest font-sans font-bold uppercase block">
              Honest Feedback
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-primary mb-12">
              Our Patron Reviews
            </h2>
          </div>

          <div className="relative bg-white border border-secondary/10 p-8 sm:p-12 shadow-2xl rounded-sm">
            {/* Aesthetic Quote Icon */}
            <span className="absolute top-4 left-6 text-secondary/10 text-8xl font-serif leading-none select-none">“</span>

            <AnimatePresence mode="wait">
              {testimonials[activeTestimonial] ? (() => {
                const item = testimonials[activeTestimonial];
                return (
                  <motion.div
                    key={activeTestimonial}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-6"
                  >
                    {/* Rating */}
                    <div className="flex items-center justify-center gap-1">
                      {[...Array(item.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                      ))}
                    </div>

                    <p className="text-sm sm:text-lg font-light italic font-serif leading-relaxed text-primary">
                      "{item.comment}"
                    </p>

                    <div className="pt-4 border-t border-gray-100">
                      <h4 className="font-serif font-bold text-primary">{item.name}</h4>
                      <p className="text-xs text-gray-500 font-light">{item.role}</p>
                      <p className="text-[10px] text-gray-400 mt-1">{item.date}</p>
                    </div>
                  </motion.div>
                );
              })() : null}
            </AnimatePresence>

            {/* Slider triggers */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prevTestimonial}
                className="p-2 border border-gray-200 text-primary hover:bg-primary hover:text-secondary hover:border-primary transition-all rounded-full cursor-pointer"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextTestimonial}
                className="p-2 border border-gray-200 text-primary hover:bg-primary hover:text-secondary hover:border-primary transition-all rounded-full cursor-pointer"
                aria-label="Next review"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. GALLERY PREVIEW */}
      <section className="bg-primary/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-12">
            <div className="space-y-2 text-center sm:text-left">
              <span className="text-primary text-xs tracking-widest font-sans font-bold uppercase">
                Visual Artistry
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold leading-tight text-primary">
                A Glimpse of Kairali
              </h2>
            </div>
            <Link
              to="/gallery"
              className="mt-6 sm:mt-0 bg-primary text-cream font-serif px-6 py-3 rounded-sm hover:bg-secondary hover:text-dark transition-colors tracking-wider text-xs font-bold uppercase cursor-pointer shadow-md"
            >
              Examine entire gallery
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryItems.slice(0, 4).map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ y: -6 }}
                className="group relative h-80 overflow-hidden rounded-sm shadow-xl border border-secondary/10 bg-dark"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5" />
                <div className="absolute bottom-0 left-0 right-0 p-5 z-10 text-cream translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-secondary text-[10px] uppercase tracking-widest font-bold">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-lg font-bold leading-tight mt-1">{item.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CALL TO ACTION */}
      <section className="bg-primary text-cream py-24 relative overflow-hidden text-center">
        {/* Visual elements */}
        <div className="absolute inset-0 bg-dark z-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1600"
            alt="Table set at candlelight"
            className="w-full h-full object-cover filter blur-xs"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <span className="text-secondary text-sm tracking-[0.25em] font-sans font-bold uppercase">
            Let Us Host Your Moment
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl font-bold leading-tight">
            Reserve Your Table
          </h2>
          <p className="text-cream/90 font-sans text-sm sm:text-lg max-w-xl mx-auto font-light leading-relaxed">
            Whether a quiet celebratory evening, business dinner, or traditional community banquet, we prepare every detail to perfection.
          </p>

          <div className="pt-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onBookClick}
              className="bg-secondary text-dark font-serif px-10 py-4 rounded-sm hover:bg-white hover:text-primary transition-colors duration-300 text-xs font-bold tracking-widest uppercase inline-flex items-center gap-2 shadow-2xl cursor-pointer"
            >
              Book Table Now
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  );
}
