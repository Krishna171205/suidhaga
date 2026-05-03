import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import craftsmanshipImage from '../assets/craftsmanship_1777828139005.png';
import './CraftsmanshipSection.css';

const CraftsmanshipSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Ken Burns scale effect based on scroll
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  
  // Parallax for text
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section className="craftsmanship-section" ref={containerRef}>
      <div className="craftsmanship-image-container">
        <motion.img 
          src={craftsmanshipImage} 
          alt="Craftsmanship" 
          className="craftsmanship-image"
          style={{ scale }}
        />
        <div className="craftsmanship-overlay"></div>
      </div>
      
      <motion.div 
        className="craftsmanship-text-container"
        style={{ y }}
      >
        <h2 className="craftsmanship-text">Precision.<br/>Patience.<br/>Purpose.</h2>
      </motion.div>
    </section>
  );
};

export default CraftsmanshipSection;
