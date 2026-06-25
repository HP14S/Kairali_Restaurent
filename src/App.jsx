import { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';
import ScrollToTop from './components/ui/ScrollToTop';
import BookTableModal from './components/ui/BookTableModal';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Menu from './pages/Menu';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

export default function App() {
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);

  const handleOpenBookModal = () => {
    setIsBookModalOpen(true);
  };

  const handleCloseBookModal = () => {
    setIsBookModalOpen(false);
  };

  return (
    <Router>
      <ScrollToTop />
      
      {/* Scrollable Layout Container */}
      <div className="flex flex-col min-h-screen bg-cream text-text-main selection:bg-secondary selection:text-dark">
        {/* Navigation Head */}
        <Navbar onBookClick={handleOpenBookModal} />

        {/* Dynamic Page Routes */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home onBookClick={handleOpenBookModal} />} />
            <Route path="/about" element={<About />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        {/* Brand Footing */}
        <Footer />

        {/* Global Reservation Overlay */}
        <BookTableModal isOpen={isBookModalOpen} onClose={handleCloseBookModal} />
      </div>
    </Router>
  );
}
