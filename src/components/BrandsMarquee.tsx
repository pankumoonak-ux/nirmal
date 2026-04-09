'use client';

import { motion } from 'framer-motion';

const statements = [
  "🌟 शादी के कपड़े | एक्सेसरीज",
  "🌟 सेल | रेंट | चूड़ा मैन्युफैक्चरर",
  "🌟 ठीक लगा लो कहना माना है जी",
  "🌟 1948 से भरोसे की दुकान",
  "🌟 Gandhi Gate, Tohana",
  "✨ Premium Bridal Lehengas",
  "✨ Authentic Chura Collection",
  "✨ Best Prices Promised"
];

export default function BrandsMarquee() {
  return (
    <div className="py-6 bg-primary-800 overflow-hidden border-y border-gold-500/30 shadow-inner">
      <div className="flex w-[200%] md:w-[150%] lg:w-[120%] h-10 items-center overflow-hidden relative">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 20,
            ease: "linear",
          }}
          className="flex gap-16 whitespace-nowrap whitespace-pre items-center"
        >
          {statements.map((stmt, i) => (
            <span key={i} className="text-gold-400 font-serif font-bold tracking-widest text-lg md:text-xl md:mx-10 whitespace-nowrap uppercase">
              {stmt}
            </span>
          ))}
          {/* Duplicate for seamless infinite loop */}
          {statements.map((stmt, i) => (
            <span key={`dup-${i}`} className="text-gold-400 font-serif font-bold tracking-widest text-lg md:text-xl md:mx-10 whitespace-nowrap uppercase">
              {stmt}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
