import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { GALLERY_ITEMS } from '../constants';
import { GalleryItem } from '../types';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const navigateGallery = (direction: 'prev' | 'next') => {
    if (!selectedItem) return;
    const currentIndex = GALLERY_ITEMS.findIndex(item => item.id === selectedItem.id);
    let nextIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;
    
    if (nextIndex < 0) nextIndex = GALLERY_ITEMS.length - 1;
    if (nextIndex >= GALLERY_ITEMS.length) nextIndex = 0;
    
    setSelectedItem(GALLERY_ITEMS[nextIndex]);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20
      }
    }
  };

  return (
    <section className="bg-navy py-12 md:py-32 px-4 md:px-6 overflow-hidden" id="gallery">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-24 px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-4xl sm:text-6xl md:text-8xl text-gold font-serif mb-8 md:mb-4">The Wedding Gallery</h2>
            <div className="w-24 h-px bg-gold/30 mx-auto mt-12" />
          </motion.div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="masonry-grid"
        >
          <AnimatePresence mode="popLayout">
            {GALLERY_ITEMS.map((item) => (
              <motion.div
                layoutId={item.id}
                key={item.id}
                variants={itemVariants}
                exit={{ opacity: 0, scale: 0.9 }}
                className="masonry-item group relative overflow-hidden rounded-sm cursor-pointer bg-navy-light mb-6 h-full"
                onClick={() => setSelectedItem(item)}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="relative h-full"
                >
                  <img
                    src={item.thumbnailUrl}
                    alt={item.title}
                    className="w-full h-auto object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-navy/40 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center backdrop-blur-[2px]">
                  <div className="text-center p-6 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="w-16 h-16 border border-gold/50 rounded-full flex items-center justify-center mx-auto mb-2">
                       <Maximize2 className="text-gold w-6 h-6" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-navy/80 backdrop-blur-[20px]"
            onClick={() => setSelectedItem(null)}
          >
            <motion.button
              className="absolute top-8 right-8 z-[110] p-4 text-gold hover:bg-gold/10 rounded-full transition-colors"
              onClick={() => setSelectedItem(null)}
            >
              <X size={32} strokeWidth={1.5} />
            </motion.button>

            <motion.div
              layoutId={selectedItem.id}
              className="relative max-w-6xl w-full h-full flex flex-col items-center justify-center"
            >
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative rounded-lg overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-gold/10"
              >
                <img
                  src={selectedItem.url}
                  alt={selectedItem.title}
                  className="max-h-[75vh] w-auto object-contain max-w-full"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              
              <div className="mt-12 text-center max-w-2xl px-6">
                <div className="w-16 h-px bg-gold/30 mx-auto" />
              </div>

              {/* Navigation Controls */}
              <div className="absolute inset-y-0 left-0 hidden md:flex items-center">
                <button 
                  onClick={(e) => { e.stopPropagation(); navigateGallery('prev'); }}
                  className="p-12 text-gold/20 hover:text-gold transition-all hover:scale-110"
                >
                  <ChevronLeft size={64} strokeWidth={1} />
                </button>
              </div>
              <div className="absolute inset-y-0 right-0 hidden md:flex items-center">
                <button 
                  onClick={(e) => { e.stopPropagation(); navigateGallery('next'); }}
                  className="p-12 text-gold/20 hover:text-gold transition-all hover:scale-110"
                >
                  <ChevronRight size={64} strokeWidth={1} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
