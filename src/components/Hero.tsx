import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const frameScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section 
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-navy"
      id="hero"
    >
      {/* Background Layer with Portrait Frame */}
      <div className="absolute inset-0 z-0 flex items-center justify-center p-6 md:p-12 lg:p-20">
        <motion.div 
          style={{ scale: frameScale }}
          className="relative h-full aspect-[3/4] md:aspect-[4/5] lg:aspect-[2/3] max-w-full overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] rounded-sm border border-gold/10"
        >
          <img
            src="https://i.postimg.cc/QxmT9ywb/n7.jpg"
            className="h-full w-full object-cover"
            alt="Wedding Portrait"
            referrerPolicy="no-referrer"
            onError={(e) => {
              // Fallback if postimg direct link guess is wrong
              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=2000";
            }}
          />
          {/* Subtle Overlay on Image Only */}
          <div className="absolute inset-0 bg-navy/20" />
          
          {/* Names at the bottom of the photo */}
          <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 bg-gradient-to-t from-navy/95 via-navy/60 to-transparent text-center">
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 1 }}
              className="text-champagne/90 text-sm md:text-lg mb-2 font-serif"
            >
              ልዩ ቀናችንን ከእኛ ጋር ስለአሳለፋችሁ ከልብ እናመሰግናለን
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="text-gold font-serif text-lg md:text-2xl tracking-widest drop-shadow-md"
            >
              ዲ/ን ብርሃኑ ፍቃዱ & ልዩ ፍቃዱ
            </motion.p>
          </div>
        </motion.div>
      </div>

      {/* Atmospheric Background Grain/Blur */}
      <div className="absolute inset-0 z-[1] bg-navy/30 backdrop-blur-[1px] pointer-events-none" />

      {/* Content */}
      <motion.div 
        style={{ y: textY, opacity }}
        className="absolute top-12 md:top-24 z-10 text-center px-4 w-full"
      >
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-6xl md:text-8xl lg:text-9xl font-cursive text-champagne leading-tight drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
        >
          Thank You
        </motion.h1>
      </motion.div>
    </section>
  );
}
