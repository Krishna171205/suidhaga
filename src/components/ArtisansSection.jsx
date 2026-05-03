import { motion } from 'framer-motion';
import artisanImage from '../assets/artisan_portrait_1777828769754.png';
import './ArtisansSection.css';

const ArtisansSection = () => {
  return (
    <section className="artisans-section section">
      <div className="container">
        <div className="artisans-grid">
          
          <motion.div 
            className="artisan-text-col"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
          >
            <h2 className="section-title">The Artisans</h2>
            <div className="section-divider"></div>
            <p className="artisan-quote">
              "This craft gave me a new beginning."
            </p>
            <p className="artisan-desc">
              Meet the masters behind every stitch. Women who are rewriting their stories through unparalleled craftsmanship and dedication to the art of tailoring.
            </p>
          </motion.div>

          <motion.div 
            className="artisan-image-col"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.25, 1, 0.5, 1] }}
          >
            <div className="artisan-portrait-wrapper">
              <img src={artisanImage} alt="Confident Indian Artisan" className="artisan-portrait" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ArtisansSection;
