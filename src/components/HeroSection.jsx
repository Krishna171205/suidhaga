import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import heroImage from '../assets/hero_stitching_1777828788557.png';
import Hero3DScene from './Hero3DScene';
import './HeroSection.css';
import { useState, useEffect } from 'react';

const words = ["Strength.", "Purpose.", "Dignity.", "Grace."];

const HeroSection = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  // Animated Words State
  const [currentWord, setCurrentWord] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // 3D Mouse Parallax for Image
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const springConfig = { damping: 25, stiffness: 100 };
  const mouseX = useSpring(0, springConfig);
  const mouseY = useSpring(0, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth) - 0.5;
      const y = (e.clientY / innerHeight) - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-5, 5]);

  // Staggered 3D text animation
  const textVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: { 
      opacity: 1, 
      y: 0, 
      rotateX: 0,
      transition: { duration: 1, ease: [0.25, 1, 0.5, 1] } 
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  return (
    <section className="hero-section">
      {/* The 3D Scene runs in the background */}
      <Hero3DScene />
      
      <div className="hero-container container">
        <motion.div 
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ perspective: 1000 }} // Enable 3D perspective for child rotations
        >
          <motion.div variants={textVariants} className="brand-logo">SUI Dhaga Global</motion.div>
          
          <h1 className="hero-headline" style={{ perspective: 1000 }}>
            <motion.div variants={textVariants} style={{ transformOrigin: 'bottom' }}>Stitched with</motion.div>
            <motion.div variants={textVariants} className="weaving-text-container">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={currentWord}
                  className="highlighted-word"
                  initial={{ y: 40, opacity: 0, rotateX: -90, filter: 'blur(10px)' }}
                  animate={{ y: 0, opacity: 1, rotateX: 0, filter: 'blur(0px)' }}
                  exit={{ y: -40, opacity: 0, rotateX: 90, filter: 'blur(10px)' }}
                  transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                  style={{ display: 'inline-block', transformOrigin: 'center center' }}
                >
                  {words[currentWord]}
                </motion.span>
              </AnimatePresence>
            </motion.div>
          </h1>

          
          <motion.p variants={textVariants} className="hero-subtext">
            Handcrafted by women creating new beginnings.
          </motion.p>
          
          <motion.div variants={textVariants} className="hero-cta-group">
            <button className="btn-primary">Explore Collection</button>
            <button className="btn-secondary">Book Your Fit</button>
          </motion.div>
        </motion.div>
        
        <div className="hero-visual" style={{ perspective: 2000 }}>
          <motion.div 
            className="hero-image-wrapper"
            style={{ 
              y: y1,
              rotateX,
              rotateY,
              transformStyle: "preserve-3d"
            }}
          >
            <img src={heroImage} alt="Artisan Stitching" className="hero-image" />
            <div className="hero-image-overlay"></div>
          </motion.div>
        </div>
      </div>
      
      <motion.div 
        className="scroll-indicator"
        style={{ opacity }}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <span className="scroll-text">Scroll</span>
        <div className="scroll-line"></div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
