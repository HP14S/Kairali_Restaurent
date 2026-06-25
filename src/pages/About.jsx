import { motion } from 'motion/react';
import { Award, Compass, Heart, Users, CalendarDays, Coffee } from 'lucide-react';
import { chefsList, stats, milestones } from '../data/restaurantData';

export default function About() {
  return (
    <div className="pt-24 overflow-hidden">
      {/* Page Title Header banner */}
      <section className="bg-primary pt-16 pb-20 text-cream text-center relative">
        <div className="absolute inset-0 bg-dark z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&q=80&w=1200"
            alt="Authentic Kerala spices"
            className="w-full h-full object-cover filter saturate-50 blur-[2px]"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-secondary text-xs sm:text-sm tracking-[0.3em] font-sans font-bold uppercase block">
            Our Legacy
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight">The Story of Kairali</h1>
          <p className="text-cream/80 max-w-xl mx-auto text-xs sm:text-sm font-light">
            Rescuing and preserving South Indian culinary histories through generations of shared grandmother recipes.
          </p>
        </div>
      </section>

      {/* Legacy & History Section */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Story Content */}
            <div className="space-y-6">
              <span className="text-primary text-xs tracking-widest font-sans font-bold uppercase">Heirloom Lineage</span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-primary leading-tight">
                A Country Framed in <br />
                <span className="text-secondary">Pristine Fragrance</span>
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-text-main font-light leading-relaxed">
                <p>
                  Kairali was born in 2008 in the ancient trade port of Fort Kochi. Amidst rapidly modernizing restaurants, we noticed that legacy cooking practices were slowly fading away — replaced by fast, standardized commercial processes.
                </p>
                <p>
                  We set out with a simple mission: to rescue old, regional recipes from the grandmother notebooks of the backwaters and the plantations of Wayanad. We source single-origin spices directly from farmers who have tilled the lands for decades.
                </p>
                <p>
                  Today, we occupy a beautifully restored 150-year-old Nalukettu manor. Within these wooden pillars, our chefs continue the daily practice of roasting coconut over slow wood-fires and charcoal smoke.
                </p>
              </div>
            </div>

            {/* Visual Mosaic */}
            <div className="relative h-[480px]">
              <div className="absolute top-0 left-0 w-3/4 h-[350px] rounded-sm overflow-hidden shadow-2xl border border-secondary/15">
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600"
                  alt="Fine dining table set with warm lights"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-2/3 h-[250px] z-10 rounded-sm overflow-hidden shadow-2xl border border-secondary/20">
                <img
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600"
                  className="w-full h-full object-cover"
                  alt="Authentic Kerala dinner banquet style"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-secondary/40 z-0" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Column Grids */}
      <section className="bg-primary text-cream py-16 border-t border-b border-secondary/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Mission */}
            <div className="p-8 bg-dark/20 border border-cream/5 rounded-sm space-y-4 relative overflow-hidden group">
              <div className="w-12 h-12 rounded-full bg-secondary/10 border border-secondary/20 text-secondary flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl font-bold tracking-wide">Our Mission</h3>
              <p className="text-sm text-cream/80 font-light leading-relaxed">
                To serve authentic Kerala dishes without compromise. We preserve legacy spicing formats and culinary heritage while elevating South Indian hospitality onto the global fine-dining landscape.
              </p>
            </div>

            {/* Vision */}
            <div className="p-8 bg-dark/20 border border-cream/5 rounded-sm space-y-4 relative overflow-hidden group">
              <div className="w-12 h-12 rounded-full bg-secondary/10 border border-secondary/20 text-secondary flex items-center justify-center">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl font-bold tracking-wide">Our Vision</h3>
              <p className="text-sm text-cream/80 font-light leading-relaxed">
                To serve as a living culinary museum and sensory archive. We empower regional organic spice growers and inspire epicures to look at rustic food with renewed wonder and deep appreciation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-cream py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center space-y-2 p-4 bg-white border border-secondary/10 shadow-lg rounded-sm hover:-translate-y-1 transition-transform">
                <p className="font-serif text-4xl sm:text-5xl font-bold text-primary">{stat.value}</p>
                <div className="space-y-1">
                  <h4 className="font-serif font-bold text-sm text-secondary tracking-wide">{stat.label}</h4>
                  <p className="text-[11px] text-gray-500 font-light leading-tight">{stat.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="bg-white py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="text-primary text-xs tracking-widest font-sans font-bold uppercase">Milestones</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-primary">The Timeline of Our Journey</h2>
          </div>

          <div className="relative border-l border-secondary/30 ml-4 md:ml-1/2 md:translate-x-0.5 space-y-12">
            {milestones.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={idx} className="relative select-none">
                  {/* Dot */}
                  <div className="absolute top-0 -left-1.5 md:left-1/2 md:-ml-1.5 w-3.5 h-3.5 rounded-full bg-secondary border border-primary z-10 animate-pulse" />

                  {/* Content Box */}
                  <div className={`pl-6 md:pl-0 md:w-[45%] ${isEven ? 'md:ml-auto md:pl-8' : 'md:mr-auto md:text-right md:pr-8'}`}>
                    <div className="p-6 bg-cream border border-secondary/10 shadow-md rounded-sm space-y-2">
                      <span className="inline-block bg-primary text-secondary text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full">
                        {item.year}
                      </span>
                      <h3 className="font-serif text-xl font-bold text-primary">{item.title}</h3>
                      <p className="text-xs text-text-main font-light leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Chef Section */}
      <section className="bg-primary text-cream py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="text-secondary text-xs tracking-widest font-sans font-bold uppercase">Masters of the Hearth</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold leading-tight">Our Legendary Chefs</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {chefsList.map((chef) => (
              <div key={chef.id} className="bg-dark/20 border border-white/5 rounded-sm overflow-hidden shadow-2xl group">
                <div className="grid grid-cols-1 sm:grid-cols-12">
                  <div className="sm:col-span-5 h-[280px] sm:h-full relative overflow-hidden">
                    <img
                      src={chef.image}
                      alt={chef.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="sm:col-span-7 p-6 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="text-secondary text-[10px] tracking-widest font-mono uppercase font-bold">
                        {chef.role}
                      </span>
                      <h3 className="font-serif text-2xl font-bold tracking-wide">{chef.name}</h3>
                      <p className="text-xs text-cream/70 font-light leading-relaxed font-sans">{chef.bio}</p>
                    </div>

                    <div className="border-t border-cream/10 pt-3">
                      <p className="text-[9px] uppercase tracking-widest text-cream/40">Native Specialty</p>
                      <p className="text-xs text-secondary font-serif font-semibold">{chef.specialty}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dining Experience Atmosphere Section */}
      <section className="bg-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="text-primary text-xs tracking-widest font-sans font-bold uppercase">The Sanctuary Atmosphere</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-primary">Uniquely Curated Sanctuaries</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Suite 1 */}
            <div className="bg-white rounded-sm overflow-hidden border border-secondary/15 shadow-xl group">
              <div className="h-64 overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600"
                  alt="Nalukettu wooden column structures"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 space-y-2">
                <h3 className="font-serif text-xl font-bold text-primary">Nalukettu courtyard</h3>
                <p className="text-xs text-text-main font-light leading-relaxed">
                  Dine beneath open skies surrounded by traditional wood-carved pillars, clay roofs, and water pools. Hand-poured brass oil lamps provide elegant lighting.
                </p>
              </div>
            </div>

            {/* Suite 2 */}
            <div className="bg-white rounded-sm overflow-hidden border border-secondary/15 shadow-xl group">
              <div className="h-64 overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt="Private dining lounges"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 space-y-2">
                <h3 className="font-serif text-xl font-bold text-primary">Koodaram Private Suites</h3>
                <p className="text-xs text-text-main font-light leading-relaxed">
                  Ideal for grand business lunches or tight-knit family legacy feasts, featuring complete acoustic insulation and dedicated culinary service teams.
                </p>
              </div>
            </div>

            {/* Suite 3 */}
            <div className="bg-white rounded-sm overflow-hidden border border-secondary/15 shadow-xl group">
              <div className="h-64 overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&q=80&w=600"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt="Spicery gardens"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 space-y-2">
                <h3 className="font-serif text-xl font-bold text-primary">The Spicery Garden Tables</h3>
                <p className="text-xs text-text-main font-light leading-relaxed">
                  Breathe in aromatic air under the shade of blooming allspice, clove trunks, and pepper foliage, placed immediately adjacent to our live pottery burners.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
