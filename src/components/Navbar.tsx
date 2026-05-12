import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-6 bg-gradient-to-b from-navy/80 to-transparent backdrop-blur-[2px]"
    >
      <div className="flex items-center gap-3">
        <Heart className="text-gold w-5 h-5 fill-gold/20" />
        <span className="text-champagne font-serif tracking-[0.2em] text-xs md:text-sm uppercase">ብርሃኑ & ልዩ</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-[10px] tracking-[0.3em] uppercase text-gold/60">
        <a href="#hero" className="hover:text-gold transition-colors">Home</a>
        <a href="#gallery" className="hover:text-gold transition-colors">Gallery</a>
        <a href="#gratitude" className="hover:text-gold transition-colors">Gratitude</a>
      </div>
    </motion.nav>
  );
}
