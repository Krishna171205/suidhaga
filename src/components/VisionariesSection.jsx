import { motion } from 'framer-motion';
import visionaryImage from '../assets/visionary_portrait_1777830903128.png';
import './VisionariesSection.css';

const VisionariesSection = () => {
  return (
    <section className="visionaries-section section" id="visionaries">
      <div className="container visionaries-container">
        
        <motion.div 
          className="visionaries-image-column"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, ease: [0.25, 1, 0.5, 1] }}
        >
          <div className="visionary-pill-frame">
            <img src={visionaryImage} alt="Founder Portrait" className="visionary-img" />
          </div>
          {/* Decorative element to match reference site aesthetic */}
          <div className="visionary-decoration"></div>
        </motion.div>

        <motion.div 
          className="visionaries-text-column"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1], delay: 0.2 }}
        >
          <span className="section-subtitle">The Visionaries</span>
          <h2 className="visionaries-title">
            Crafting a Legacy of <span className="italic-gold">Empowerment.</span>
          </h2>
          
          <div className="visionaries-quote">
            <p>
              "We didn't just want to create another luxury tailoring brand. We wanted to create a platform where unparalleled craftsmanship meets unwavering dignity. Our artisans don't just sew fabric—they weave the very fabric of their own independence."
            </p>
          </div>
          
          <div className="visionaries-profile">
            <h3 className="profile-name">NavneetJit Kaur</h3>
            <p className="profile-title">Founder & Creative Director</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default VisionariesSection;
