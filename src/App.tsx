import { useEffect } from 'react';
import Lenis from 'lenis';
import { motion, useScroll, useVelocity, useTransform, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import './index.css';

function App() {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  const skewVelocity = useSpring(useTransform(scrollVelocity, [-2000, 2000], [-5, 5]), {
    stiffness: 100,
    damping: 30
  });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      lerp: 0.1, // Added for extra buttery smoothness
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="app" style={{ overflow: 'hidden' }}>
      <CustomCursor />
      <Navbar />
      <motion.main
        style={{
          skewY: skewVelocity,
          willChange: 'transform', // Hardware acceleration
          transform: 'translateZ(0)' // Force 3D context
        }}
      >
        <Hero />
        <Portfolio />
        <About />
        <Testimonials />
        <Pricing />
      </motion.main>
      <Footer />
    </div>
  );
}

export default App;
