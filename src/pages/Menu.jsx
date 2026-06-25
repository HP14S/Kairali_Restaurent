import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Flame, ChefHat, Sparkles, AlertCircle, ShoppingCart } from 'lucide-react';
import { menuItems } from '../data/restaurantData';

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'All', 'Breakfast', 'Lunch', 'Dinner', 'Seafood', 'Special Dishes', 'Beverages', 'Desserts'
  ];

  // Memoized filtered recipes for performance
  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="pt-24 min-h-screen bg-cream overflow-hidden">
      {/* Page Title & Search Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center space-y-6">
        <div className="space-y-2">
          <span className="text-primary text-xs tracking-widest font-sans font-bold uppercase block">
            A Sensory Journey
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-primary">The Culinary Manuscript</h1>
          <p className="text-xs sm:text-sm text-gray-500 font-light max-w-lg mx-auto leading-relaxed">
            Scroll through our seasonal legacy curation. Filter by course or search for authentic tastes.
          </p>
        </div>

        {/* Search Bar Widget */}
        <div className="max-w-md mx-auto relative shadow-md">
          <input
            type="text"
            placeholder="Search e.g. 'Biryani', 'Karimeen', 'Appam'..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 bg-white border border-secondary/15 rounded-sm text-sm focus:outline-none focus:border-secondary transition-colors text-primary shadow-inner"
          />
          <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-secondary hover:text-primary font-bold uppercase"
            >
              Clear
            </button>
          )}
        </div>
      </section>

      {/* Categories Horizontal Pills Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 border-t border-b border-secondary/10">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start md:justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setSelectedCategory(category);
              }}
              className={`py-2 px-4 text-xs font-semibold cursor-pointer tracking-wider uppercase rounded-full whitespace-nowrap transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-primary text-secondary shadow-md scale-105'
                  : 'bg-white text-text-main border border-gray-100 hover:border-secondary hover:bg-cream'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Menu Cards List Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <AnimatePresence mode="popLayout">
          {filteredItems.length === 0 ? (
            /* Search Fallback Element */
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="py-16 text-center space-y-4 max-w-md mx-auto"
            >
              <AlertCircle className="w-12 h-12 text-secondary mx-auto animate-bounce" />
              <h3 className="font-serif text-2xl font-bold text-primary">No Heirlooms Found</h3>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                We couldn’t find any recipes matching "<span className="text-primary font-medium">{searchQuery}</span>". Try searching for <strong className="text-primary">Karimeen</strong>, <strong className="text-primary">Sadhya</strong>, <strong className="text-primary">Biryani</strong>, or <strong className="text-primary">Filter Coffee</strong>.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="bg-primary text-cream font-serif px-6 py-2.5 rounded-sm hover:bg-secondary hover:text-dark text-[11px] font-bold tracking-widest uppercase cursor-pointer transition-colors shadow-md"
              >
                Reset Manuscript Filters
              </button>
            </motion.div>
          ) : (
            /* Grid layout */
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredItems.map((dish) => (
                <motion.div
                  key={dish.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  whileHover={{ y: -6 }}
                  className="bg-white border border-secondary/10 shadow-xl rounded-sm overflow-hidden flex flex-col justify-between group h-full relative"
                  id={`menu-dish-${dish.id}`}
                >
                  {/* Photo Component with floating tags */}
                  <div className="h-60 overflow-hidden relative bg-dark/20">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.5s]"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Chef Special Tag */}
                    {dish.isChefSpecial && (
                      <span className="absolute top-4 left-4 bg-primary text-secondary text-[8px] font-bold tracking-widest uppercase px-2.5 py-1.5 rounded-sm shadow-md border border-secondary/15 flex items-center gap-1">
                        <ChefHat className="w-3 h-3" />
                        Chef Curated
                      </span>
                    )}

                     {/* Floating Popular Tag */}
                    {dish.isPopular && (
                      <span className="absolute top-4 right-4 bg-secondary text-cream text-[8px] font-bold tracking-widest uppercase px-2.5 py-1.5 rounded-sm shadow-md border border-white/10 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-cream" />
                        Best Seller
                      </span>
                    )}
                  </div>

                  {/* Text Details Area */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        {dish.isSpicy && (
                          <span className="bg-secondary/10 text-secondary border border-secondary/15 text-[8px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-sm flex items-center gap-0.5">
                            <Flame className="w-2.5 h-2.5" /> High Spicy
                          </span>
                        )}
                        {dish.isVegetarian ? (
                          <span className="bg-emerald-500/10 text-emerald-600 border border-emerald-500/15 text-[8px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-sm">
                            Pure Veg
                          </span>
                        ) : (
                          <span className="bg-secondary/10 text-secondary border border-secondary/15 text-[8px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-sm">
                            Non-Veg
                          </span>
                        )}
                        <span className="text-[10px] text-gray-400 font-light italic">
                          Prep: {dish.prepTime}
                        </span>
                      </div>

                      <h3 className="font-serif text-xl font-bold text-primary group-hover:text-secondary duration-300">
                        {dish.name}
                      </h3>

                      <p className="text-xs text-text-main font-light font-sans leading-relaxed">
                        {dish.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div>
                        <p className="text-[9px] uppercase tracking-widest text-gray-400">Price</p>
                        <p className="font-serif text-lg font-bold text-primary">₹{dish.price}</p>
                      </div>

                      {/* Informational badge resembling a real menu ordering flow */}
                      <div className="text-[10px] bg-cream border border-secondary/20 text-primary uppercase font-bold tracking-wider px-3 py-1.5 rounded-sm">
                        Heirloom Original
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Signature Cuisine disclaimer banner */}
      <section className="bg-primary text-cream py-12 text-center relative border-t border-secondary/15">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <h2 className="font-serif text-xl sm:text-2xl font-bold tracking-wide text-secondary">A Note on Spicery</h2>
          <p className="text-[11px] sm:text-xs text-cream/70 font-light leading-relaxed max-w-xl mx-auto">
            Traditional Kerala spicing consists of organic ginger, whole bird's eye green chillies, and freshly cracked black pepper. If you require a milder heat index for dishes like Karimeen or Beef Fry, kindly notify your server upon table registration.
          </p>
        </div>
      </section>
    </div>
  );
}
