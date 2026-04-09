'use client';

import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gold-400/20 transform rotate-3 rounded-2xl z-0" />
              <img 
                src="/images/legacy_store_1775740847406.png" 
                alt="Nirmal Prem Wedding Plaza Heritage" 
                className="relative z-10 w-full h-[500px] object-cover rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-10 -right-10 bg-white p-6 rounded-2xl shadow-2xl z-20 hidden md:block">
                <div className="text-center">
                  <span className="block text-5xl font-serif font-bold text-primary-700">75+</span>
                  <span className="block text-stone-600 font-medium uppercase tracking-wider text-sm mt-1">Years of Trust</span>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <div className="inline-block mb-4 px-4 py-1 border-b-2 border-gold-400">
              <span className="text-primary-700 font-bold tracking-wider uppercase text-sm">Our Legacy</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-6">
              1948 से भरोसे की दुकान
            </h2>
            <p className="text-lg text-stone-600 mb-6 leading-relaxed">
              Welcome to <strong className="text-stone-900">Nirmal Prem Wedding Plaza</strong>, the ultimate destination for complete wedding shopping. Situated in the heart of Tohana, we have been a symbol of trust and quality since 1948.
            </p>
            <p className="text-lg text-stone-600 mb-8 leading-relaxed">
              We specialize in exquisite wedding clothes, premium accessories, and are proud manufacturers of authentic Chura. Whether you are looking to purchase or rent, our collection caters to every need with the promise: <span className="font-serif italic text-primary-800">"ठीक लगा लो कहना माना है जी"</span>.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="bg-stone-50 p-6 rounded-xl border border-stone-100 flex-1">
                <h4 className="font-bold text-stone-900 text-xl mb-2 font-serif">Premium Quality</h4>
                <p className="text-stone-600">Handpicked fabrics and master craftsmanship for your special day.</p>
              </div>
              <div className="bg-stone-50 p-6 rounded-xl border border-stone-100 flex-1">
                <h4 className="font-bold text-stone-900 text-xl mb-2 font-serif">Best Prices</h4>
                <p className="text-stone-600">Unmatched value whether you choose to buy or securely rent.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
