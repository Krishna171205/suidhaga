import { motion } from 'framer-motion';
import weddingImg from '../assets/product_wedding_1777828156893.png';
import businessImg from '../assets/product_business_1777828177964.png';
import casualImg from '../assets/product_casual_1777828194662.png';
import './ProductShowcase.css';

const collections = [
  { 
    id: 'wedding', 
    title: 'Modern Tailored Wear', 
    image: weddingImg, 
    subtitle: 'Precision & Grace', 
    desc: 'Crafted for life\'s most defining moments. Every stitch is meticulously planned to celebrate purpose.' 
  },
  { 
    id: 'business', 
    title: 'Occasion Wear', 
    image: businessImg, 
    subtitle: 'Celebrate with Purpose', 
    desc: 'Command the room with effortless dignity. Our occasion wear is designed to make a quiet yet powerful statement.' 
  },
  { 
    id: 'casual', 
    title: 'Everyday Elegance', 
    image: casualImg, 
    subtitle: 'Effortless Confidence', 
    desc: 'Luxury that moves with you, every day. Blending heritage techniques with contemporary global aesthetics.' 
  }
];

const ProductShowcase = () => {
  return (
    <section className="collection-section" id="collection">
      <div className="collection-header container">
        <motion.span 
          className="collection-label"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
        >
          The Collection
        </motion.span>
        <motion.h2 
          className="collection-main-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1], delay: 0.1 }}
        >
          Curated for the <span className="italic-gold">Modern Silhouette.</span>
        </motion.h2>
      </div>

      <div className="collection-grid">
        {collections.map((item, index) => (
          <div key={item.id} className={`collection-row ${index % 2 !== 0 ? 'reverse' : ''}`}>
            
            <div className="collection-image-wrapper">
              <motion.div 
                className="collection-image-inner"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.5, ease: [0.25, 1, 0.5, 1] }}
              >
                <img src={item.image} alt={item.title} className="collection-image" loading="lazy" />
              </motion.div>
            </div>

            <div className="collection-text-wrapper">
              <motion.div 
                className="collection-text-content"
                initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1], delay: 0.2 }}
              >
                <div className="collection-number">0{index + 1}</div>
                <span className="collection-subtitle">{item.subtitle}</span>
                <h3 className="collection-title">{item.title}</h3>
                <p className="collection-desc">{item.desc}</p>
                <button className="btn-secondary collection-btn">Explore</button>
              </motion.div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductShowcase;
