import { motion } from 'framer-motion';
import { Scissors, Globe, UserCheck, HeartHandshake } from 'lucide-react';
import './FeaturesSection.css';

const features = [
  {
    icon: <Scissors size={32} strokeWidth={1} />,
    title: "Handcrafted Quality",
    desc: "Every garment is meticulously stitched by master artisans with decades of inherited skill."
  },
  {
    icon: <UserCheck size={32} strokeWidth={1} />,
    title: "Perfect Fit",
    desc: "Precision tailoring that honors your unique shape, ensuring effortless confidence."
  },
  {
    icon: <HeartHandshake size={32} strokeWidth={1} />,
    title: "Purpose-Driven Production",
    desc: "Empowering women to rebuild their lives through dignified, skilled craftsmanship."
  },
  {
    icon: <Globe size={32} strokeWidth={1} />,
    title: "Global Standard Design",
    desc: "Fusing authentic Indian artistry with contemporary global luxury aesthetics."
  }
];

const FeaturesSection = () => {
  return (
    <section className="features-section section">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="features-header"
        >
          <span className="features-subtitle">The Difference</span>
          <h2>Why SUI Dhaga Global</h2>
        </motion.div>

        <div className="features-grid">
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              className="feature-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1], delay: idx * 0.1 }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
