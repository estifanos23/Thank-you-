import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Heart } from 'lucide-react';

export default function GratitudeMessage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [0.95, 1]);

  return (
    <section 
      ref={sectionRef}
      className="min-h-screen w-full flex items-center justify-center bg-navy px-6 py-24 relative overflow-hidden"
      id="gratitude"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-gold/30 to-transparent" />
      
      <motion.div 
        style={{ opacity, scale }}
        className="max-w-4xl text-center z-10"
      >
        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           transition={{ duration: 1 }}
           className="mb-12 inline-block"
        >
          <Heart className="w-10 h-10 text-gold/40 mx-auto" strokeWidth={1} />
        </motion.div>

        <h2 className="text-3xl md:text-5xl lg:text-6xl text-gold font-serif leading-relaxed mb-12 drop-shadow-sm">
          በጋብቻችን ቀን ተገኝታችሁ ላሳያችሁልን ፍቅርና ክብር በራሴና በባለቤቴ ስም ከልብ አመሰግናለሁ።
        </h2>
        
        <p className="text-xl md:text-2xl text-champagne/80 font-serif leading-loose max-w-3xl mx-auto italic">
          "የእናንተ መገኘት ለደስታችን ትልቅ ትርጉም ሰጥቶታል። በምርቃታችሁና በደስታችሁ ስላጀባችሁን እግዚአብሔር ያክብርልን!"
        </p>

        <div className="mt-16 flex items-center justify-center gap-4 text-gold/40">
          <Heart className="w-5 h-5" strokeWidth={1} />
        </div>
      </motion.div>

      {/* Decorative Gold Elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-gold/5 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-gold/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
    </section>
  );
}
