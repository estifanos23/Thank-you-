/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Hero from './components/Hero';
import GratitudeMessage from './components/GratitudeMessage';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="relative selection:bg-gold selection:text-navy">
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gold z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar />

      <Hero />
      
      <GratitudeMessage />
      
      <Gallery />
      <Footer />

      {/* Luxury Border Frame (Decorative) */}
      <div className="fixed inset-4 border border-gold/10 pointer-events-none z-[100] hidden md:block" />
    </main>
  );
}
