# KAIRALI – Authentic Kerala Cuisine Premium Restaurant Website

A production-quality, high-fidelity, frontend-only React web application built for the fictional luxury restaurant: **"KAIRALI – Authentic Kerala Cuisine"**. 

This project incorporates curated visuals, sensory menus, historical milestone timelines, and an interactive reservation orchestration platform suitable for client handovers, presentation decks, or production customization.

---

## 🎨 Design System & Visual Identity

* **Primary Color**: `#1F4D3B` (Deep Heritage Green - representing Kerala's rich foliage and banana leaf feasts)
* **Secondary Color**: `#D4A373` (Ochre Gold - representing hand-poured bronze brass lamps *Nilavilakku* and warmth)
* **Background Color**: `#FFF8EE` (Warm Organic Cream - soft, premium tint for high readability and luxurious contrast)
* **Contrast Dark Color**: `#0B0F14` (Elegant, deep obsidian grey)
* **Main Typography**: `Playfair Display` (Serif Display headings for editorial sophistication)
* **Body Typography**: `Inter` (Neo-grotesque Sans-serif for optimal crisp reading flow)

---

## ✨ Features Key Core Modules

### 1. Transparent Navigation Bar
* Sticky, responsive, and glassmorphic. Shifts from transparent over heroes to deep-green frosted glass upon scrolling down.
* Integrated responsive Slide-in Mobile Drawer.
* "Book Table" activation triggering the premium Reservation System.

### 2. Immersive Home Dashboard
* **Hero Frame**: Expanding animated banners paired with call-to-action triggers ("Explore Menu", "Book a Table").
* **Sensory Highlights Slider**: Interactive, touch-responsive draggable showcase rendering Chef Saji’s signature dishes.
* **Accolades & Value Props**: Highly polished value grids ("Why Choose Us") detailing spice farming and wood-fired baking.
* **Testimonials Slate**: Patron rating quotes flowing smoothly over sliding containers.

### 3. About & Legacy Archive
* **Mission & Vision Panels**: Symmetrical, framed in signature gold.
* **Interactive Milestones Timeline**: Scroll-guided vertical track recording Kairali’s history from Kochi beginnings (2008) to global Michelin recognition (2025).
* **Heirloom Chefs Registry**: Biography profiles for Executive Chef Saji and Seafood Specialist Chef Mathew.
* **Ambience Galleries**: Space reviews detailing the central Courtyard pool and private suites.

### 4. Searchable Sensory Menu
* **Dynamic Quick Filter**: Switch courses instantly (Breakfast, Lunch, Dinner, Seafood, Beverages, Desserts) using pill tabs.
* **Interactive Real-time Search**: Responsive filter parsing names and ingredient lists.
* **Dietary Identifiers**: Custom spicy index fire badges, vegan indicators, and chef recommendations.
* **UX Fallback**: Catchy, helpful prompt guiding users toward authentic dishes if matching items are missing.

### 5. Masonry Photo Gallery
* **Fluid Layout Grid**: Constructed cleanly through columns for true masonry distribution.
* **Detailed Lightbox Carousel**: Displays large-scale photos, categories, item dimensions, and navigation arrows for swift reviews.

### 6. Contact Coordinates & Facility Sheets
* **Interactive Amenities**: Details parking capacities, high-speed Wi-Fi limits, and AC grids.
* **Google Maps Embed**: Interlaced grayscale locator maps.
* **Electronic Dispatch**: Local contact form saving responses directly to browser local storage.

---

## 📁 Production Directory Structure

```bash
src/
├── assets/                  # Core static files, icons, and overlays
├── components/
│   ├── footer/
│   │   └── Footer.tsx       # Comprehensive footer & WhatsApp floating channel
│   ├── navbar/
│   │   └── Navbar.tsx       # Scrolling sticky header & mobile drawers
│   └── ui/
│       ├── BookTableModal.tsx # Dynamic reservation engine
│       └── ScrollToTop.tsx  # Scroll position restorer on router change
├── data/
│   └── restaurantData.ts    # Centralized legacy database models 
├── pages/
│   ├── About.tsx            # Historical legacy pages
│   ├── Contact.tsx          # Coordinates & locators
│   ├── Gallery.tsx          # Masonry photography grids
│   ├── Home.tsx             # Main landing and showcase
│   ├── Menu.tsx             # Interactive sensory menu card grids
│   └── NotFound.tsx         # Handled 404 recovery routes
├── App.tsx                  # App orchestrator and Router mapping
└── main.tsx                 # Client entry point
```

---

## 🚀 Installation & Local Launch

Ensure that you have [Node.js](https://nodejs.org/) installed on your workspace.

1. **Unzip or Clone** the files into your local directory.
2. **Setup Dependencies** (installs React 19, Framer Motion, and Tailwind elements):
   ```bash
   npm install
   ```
3. **Boot the Development Server**:
   ```bash
   npm run dev
   ```
4. **Access the Build**:
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🌐 Deploying to Hosting Networks

### A. Vercel (Recommended)
Vercel recognizes Vite applications natively:

1. Create a free profile on [Vercel](https://vercel.com).
2. Install the Vercel CLI tool locally:
   ```bash
   npm install -g vercel
   ```
3. Run the deployment query in the project folder:
   ```bash
   vercel
   ```
4. Accept standard suggestions:
   * **Project Name**: `kairali-cuisine`
   * **Framework Preset**: `Vite`
   * **Output Directory**: `dist`
5. Deploying to production:
   ```bash
   vercel --prod
   ```

### B. Netlify
To deploy on Netlify:

1. Install the Netlify command tool globally:
   ```bash
   npm install -g netlify-cli
   ```
2. Build the project static elements:
   ```bash
   npm run build
   ```
3. Deploy the resulting directory using Netlify:
   ```bash
   netlify deploy --dir=dist
   ```
4. Follow the interactive console guidelines to claim your secure live production URL.

---

## 🥇 Code Quality & Optimizations

* **Pristine Performance**: Lazily loads photographs with native `loading="lazy"` tags and cross-origin `referrerPolicy="no-referrer"` specs.
* **Component Modularity**: Centralizes data mapping structure to ensure file weights remain beneath strict memory boundaries.
* **Type-Safe Assets**: Implements strict compile parameters to guarantee clean, compilation-certified deployments.
