import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import storyImage from '../assets/hero_cinematic_1777828108148.png';
import './BrandStorySection.css';

const BrandStorySection = () => {
  const sectionRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // Parallax for the image
  const imageY = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  
  // Parallax for the text block (moves faster to create overlap)
  const textY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section ref={sectionRef} className="brand-story-section section" id="story">
      <div className="container">
        
        <div className="brand-story-wrapper">
          {/* Left: Cinematic Image with Parallax */}
          <div className="story-image-column">
            <motion.div 
              className="story-image-container"
              style={{ y: imageY }}
            >
              <img src={storyImage} alt="Tailoring Craftsmanship" className="story-img" />
            </motion.div>
          </div>

          {/* Right: Overlapping Text Box */}
          <div className="story-text-column">
            <motion.div 
              className="story-text-box"
              style={{ y: textY }}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
            >
              <span className="story-label">Our Heritage</span>
              
              <h2 className="story-heading">
                Beyond the <em>Seams.</em>
              </h2>
              
              <div className="story-divider"></div>
              
              <p className="story-paragraph">
                SUI Dhaga Global was born from a singular vision: to merge the pinnacle of global luxury tailoring with the profound generational craftsmanship of Indian women artisans.
              </p>
              
              <p className="story-paragraph">
                Every garment is a testament to resilience. These women, having overcome unimaginable odds, are now mastering bespoke tailoring. They aren't just stitching world-class suits; they are taking back control of their destinies.
              </p>
              
              <div className="story-signature">
                <span className="sig-line"></span>
                <span className="sig-text">Empowerment through Craft</span>
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default BrandStorySection;
