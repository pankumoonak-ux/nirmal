'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-stone-50">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("/images/hero_wedding_1775740066348.png")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-stone-900/70 via-stone-900/60 to-stone-900/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-block mb-4 px-6 py-2 border border-gold-400/50 rounded-full bg-stone-900/40 backdrop-blur-sm"
        >
          <span className="text-gold-400 font-medium tracking-wider text-sm uppercase">
            1948 से भरोसे की दुकान
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-serif font-bold mb-6 drop-shadow-xl"
        >
          Nirmal Prem <br className="hidden md:block" />
          <span className="text-gold-400 italic font-light text-4xl md:text-6xl">Wedding Plaza</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-stone-200 mb-10 max-w-3xl mx-auto font-light leading-relaxed"
        >
          🌟 शादी के कपड़े | एक्सेसरीज | सेल | रेंट | चूड़ा मैन्युफैक्चरर
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 hidden-mobile"
        >
          <a shrink-0="true" href="#services" className="px-8 py-4 bg-primary-700 hover:bg-primary-600 text-white rounded-full font-medium transition-all transform hover:scale-105 flex items-center gap-2 shadow-lg hover:shadow-primary-700/50">
            Explore Collection <ArrowRight size={20} />
          </a>
          <a href="tel:09896730300" className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-sm text-white rounded-full font-medium transition-all transform hover:scale-105 flex items-center shadow-lg">
            Contact Us
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-stone-50 to-transparent z-10" />
    </section>
  );
}
