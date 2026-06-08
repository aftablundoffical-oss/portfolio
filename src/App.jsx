import { useState } from 'react';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import ThreeParticlesBg from './components/ThreeParticlesBg';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* 1. Global Custom Magnetic Cursor */}
      <CustomCursor />

      {/* 2. Full-screen site Preloader */}
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      {/* 3. Global Ambient Three.js Particle Background */}
      <ThreeParticlesBg />

      {/* 4. Page Layout Structure */}
      <div className={`relative min-h-screen transition-opacity duration-700 z-10 ${
        loading ? 'opacity-0 h-screen overflow-hidden' : 'opacity-100'
      }`}>
        <Navbar />
        
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Timeline />
          <Testimonials />
          <Contact />
        </main>
        
        <Footer />
      </div>
    </>
  );
}
