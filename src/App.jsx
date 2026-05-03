import { useEffect } from 'react';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BrandStorySection from './components/BrandStorySection';
import ArtisansSection from './components/ArtisansSection';
import CraftsmanshipSection from './components/CraftsmanshipSection';
import ProductShowcase from './components/ProductShowcase';
import CustomizationExperience from './components/CustomizationExperience';
import ImpactSection from './components/ImpactSection';
import FeaturesSection from './components/FeaturesSection';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Smooth scroll behavior for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth'
          });
        }
      });
    });
  }, []);

  return (
    <>
      <CustomCursor />
      <Navbar />
      <HeroSection />
      <BrandStorySection />
      <ArtisansSection />
      <CraftsmanshipSection />
      <ProductShowcase />
      <CustomizationExperience />
      <ImpactSection />
      <FeaturesSection />
      <Footer />
    </>
  );
}

export default App;
