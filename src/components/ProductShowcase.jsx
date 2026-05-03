import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import weddingImg from '../assets/product_wedding_1777828156893.png';
import businessImg from '../assets/product_business_1777828177964.png';
import casualImg from '../assets/product_casual_1777828194662.png';
import './ProductShowcase.css';

const products = [
  { id: 'wedding', title: 'Modern Tailored Wear', image: weddingImg, subtitle: 'Precision & Grace' },
  { id: 'business', title: 'Occasion Wear', image: businessImg, subtitle: 'Celebrate with Purpose' },
  { id: 'casual', title: 'Everyday Elegance', image: casualImg, subtitle: 'Effortless Confidence' }
];

const ProductShowcase = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Map vertical scroll progress to horizontal translation
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66.66%"]);

  return (
    <section ref={targetRef} className="showcase-section">
      <div className="sticky-container">
        <motion.div style={{ x }} className="showcase-scroll-container">
          {products.map((product) => (
            <div key={product.id} className="showcase-panel">
              <div className="showcase-image-wrapper">
                <img src={product.image} alt={product.title} className="showcase-image" />
                <div className="showcase-overlay"></div>
              </div>
              <div className="showcase-content">
                <p className="showcase-subtitle">{product.subtitle}</p>
                <h2 className="showcase-title">{product.title}</h2>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProductShowcase;
