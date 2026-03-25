import { Background } from './components/Background';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { WhyChooseMe } from './components/WhyChooseMe';
import { Services } from './components/Services';
import { Experience } from './components/Experience';
import { Portfolio } from './components/Portfolio';
import { Reviews } from './components/Reviews';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Admin } from './components/Admin';
import { ServiceMethod } from './components/ServiceMethod';
import { CustomCursor } from './components/CustomCursor';
import { motion, useScroll, useSpring } from 'motion/react';
import { useState, useEffect } from 'react';

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isServiceMethod, setIsServiceMethod] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleHash = () => {
      setIsAdmin(window.location.hash === '#admin');
      setIsServiceMethod(window.location.hash === '#service-method');
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  if (isAdmin) return <Admin />;
  if (isServiceMethod) return <ServiceMethod />;

  return (
    <div className="relative">
      <CustomCursor />
      <Background />
      <Navbar />
      
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-indigo-500 origin-left z-[60]" 
        style={{ scaleX }} 
      />

      <main>
        <Hero />
        <About />
        <WhyChooseMe />
        <Services />
        <Experience />
        <Portfolio />
        <Reviews />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
