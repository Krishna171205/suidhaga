import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav 
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
      >
        <div className="navbar-container container">
          <div className="nav-brand">
            <a href="#">SUI Dhaga</a>
          </div>
          
          <div className="nav-links">
            <a href="#story" className="nav-link">Our Story</a>
            <a href="#artisans" className="nav-link">Artisans</a>
            <a href="#collection" className="nav-link">Collection</a>
            <a href="#impact" className="nav-link">Impact</a>
          </div>

          <div className="nav-actions">
            <button className="btn-nav">Book Fitting</button>
            <button 
              className="mobile-menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            className="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <a href="#story" onClick={() => setMenuOpen(false)}>Our Story</a>
            <a href="#artisans" onClick={() => setMenuOpen(false)}>Artisans</a>
            <a href="#collection" onClick={() => setMenuOpen(false)}>Collection</a>
            <a href="#impact" onClick={() => setMenuOpen(false)}>Impact</a>
            <button className="btn-primary mobile-book-btn">Book Fitting</button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
