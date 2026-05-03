import { useEffect } from 'react';
import Lenis from 'lenis';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero3DScene from './components/Hero3DScene';
import HeroSection from './components/HeroSection';
import BrandStorySection from './components/BrandStorySection';
import VisionariesSection from './components/VisionariesSection';
import ArtisansSection from './components/ArtisansSection';
import CraftsmanshipSection from './components/CraftsmanshipSection';
import ProductShowcase from './components/ProductShowcase';
import CustomizationExperience from './components/CustomizationExperience';
import ImpactSection from './components/ImpactSection';
import FeaturesSection from './components/FeaturesSection';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Initialize Lenis for buttery smooth scrolling
    const lenis = new Lenis({
      lerp: 0.06, // Lower value = smoother, buttery momentum
      wheelMultiplier: 1,
      smoothWheel: true,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Smooth scroll behavior for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          lenis.scrollTo(targetElement);
        }
      });
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Hero3DScene />
      <CustomCursor />
      <Navbar />
      <HeroSection />
      <BrandStorySection />
      <ImpactSection />
      <VisionariesSection />
      <ArtisansSection />
      <CraftsmanshipSection />
      <ProductShowcase />
      <CustomizationExperience />

      <FeaturesSection />
      <Footer />
    </>
  );
}

export default App;
