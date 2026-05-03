import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import './CustomizationExperience.css';

const fabrics = [
  { id: 'wool', name: 'Merino Wool', color: '#1A1A1A' },
  { id: 'linen', name: 'Italian Linen', color: '#C2A878' },
  { id: 'silk', name: 'Silk Blend', color: '#4A4A4A' },
  { id: 'velvet', name: 'Premium Velvet', color: '#2B2B2B' }
];

const lapels = ['Notch', 'Peak', 'Shawl'];

const CustomizationExperience = () => {
  const [selectedFabric, setSelectedFabric] = useState(fabrics[0]);
  const [selectedLapel, setSelectedLapel] = useState(lapels[0]);

  return (
    <section className="customization-section section" id="customization">
      <div className="container customization-container">
        <div className="customization-visual">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedFabric.id + selectedLapel}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
              className="preview-pane"
              style={{ backgroundColor: selectedFabric.color }}
            >
              <div className="preview-overlay">
                <span className="preview-lapel-text">{selectedLapel} Lapel</span>
                <span className="preview-fabric-text">{selectedFabric.name}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="customization-controls">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="controls-header"
          >
            <h2>Design Your Masterpiece</h2>
            <p>Select your preferences below to begin the tailoring journey.</p>
          </motion.div>

          <div className="control-group">
            <h3 className="control-label">Fabric & Color</h3>
            <div className="fabric-options">
              {fabrics.map(fabric => (
                <button 
                  key={fabric.id}
                  className={`fabric-btn ${selectedFabric.id === fabric.id ? 'active' : ''}`}
                  onClick={() => setSelectedFabric(fabric)}
                >
                  <div className="fabric-swatch" style={{ backgroundColor: fabric.color }}>
                    {selectedFabric.id === fabric.id && <Check size={16} color={fabric.color === '#C2A878' ? '#1A1A1A' : '#F5EFE6'} />}
                  </div>
                  <span className="fabric-name">{fabric.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <h3 className="control-label">Lapel Style</h3>
            <div className="lapel-options">
              {lapels.map(lapel => (
                <button
                  key={lapel}
                  className={`lapel-btn ${selectedLapel === lapel ? 'active' : ''}`}
                  onClick={() => setSelectedLapel(lapel)}
                >
                  {lapel}
                </button>
              ))}
            </div>
          </div>

          <button className="btn-primary start-design-btn">Save Configuration</button>
        </div>
      </div>
    </section>
  );
};

export default CustomizationExperience;
