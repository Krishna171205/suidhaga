import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './ImpactSection.css';

const impacts = [
  { value: "500+", label: "Women Empowered" },
  { value: "10k+", label: "Garments Crafted" },
  { value: "500+", label: "Lives Impacted" }
];

const ImpactSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section className="impact-section section" ref={ref}>
      <div className="container">
        <div className="impact-grid">
          {impacts.map((item, idx) => (
            <motion.div 
              key={idx}
              className="impact-item"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1], delay: idx * 0.2 }}
            >
              <h3 className="impact-value">{item.value}</h3>
              <p className="impact-label">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;
