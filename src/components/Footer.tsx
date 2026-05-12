import { Instagram, Send, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="bg-navy-light pt-24 pb-12 px-6 border-t border-gold/10">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <Heart className="w-12 h-12 text-gold mx-auto mb-8 animate-pulse" />
          <h2 className="text-xl md:text-2xl text-champagne mb-8 font-serif">
            እናንተ ያነሳችሁትን ፎቶ እና ቪዲዮ ከታች ባለው አድራሻ መላክ ትችላላችሁ
          </h2>
          
          <div className="flex justify-center gap-8 md:gap-12">
            <motion.a 
              href="https://t.me/terbenos23"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -5 }}
              className="flex flex-col items-center gap-3 transition-colors group"
            >
              <div className="w-16 h-16 rounded-full border border-gold/20 flex items-center justify-center group-hover:border-gold group-hover:bg-gold/5 transition-all">
                <Send className="w-6 h-6 text-gold group-hover:scale-110 transition-transform" />
              </div>
              <span className="text-gold/60 text-[10px] tracking-widest uppercase">Telegram</span>
            </motion.a>

            <motion.a 
              href="https://www.instagram.com/haile23g?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -5 }}
              className="flex flex-col items-center gap-3 transition-colors group"
            >
              <div className="w-16 h-16 rounded-full border border-gold/20 flex items-center justify-center group-hover:border-gold group-hover:bg-gold/5 transition-all">
                <Instagram className="w-6 h-6 text-gold group-hover:scale-110 transition-transform" />
              </div>
              <span className="text-gold/60 text-[10px] tracking-widest uppercase">Instagram</span>
            </motion.a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-24 pt-8 border-t border-gold/5 flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <span className="text-gold/40 text-sm tracking-widest uppercase font-serif">ብርሃኑ & ልዩ | ግንቦት 2 , 2018 ዓ.ም</span>
          <div className="flex gap-8 text-gold/60 text-[10px] uppercase tracking-[0.3em] font-medium">
            <p className="opacity-40 italic">Sharing the love</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
