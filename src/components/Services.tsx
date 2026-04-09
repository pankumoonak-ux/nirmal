'use client';

import { motion } from 'framer-motion';
import { Sparkles, ShoppingBag, Palette, History } from 'lucide-react';

const features = [
  {
    icon: <ShoppingBag size={32} className="text-gold-500" />,
    title: 'शादी के कपड़े (Wedding Clothes)',
    description: 'Premium collection of bridal lehngas, sherwanis, suits, and complete wedding attire for an unforgettable day.',
    image: '/images/wedding_lehenga_1775740164361.png'
  },
  {
    icon: <Sparkles size={32} className="text-gold-500" />,
    title: 'एक्सेसरीज (Accessories)',
    description: 'Exquisite jewelry, kalire, and perfectly matching accessories to complement your wedding glow.',
    image: '/images/bridal_jewelry_1775740866091.png'
  },
  {
    icon: <Palette size={32} className="text-gold-500" />,
    title: 'चूड़ा मैन्युफैक्चरर (Chura Manufacturer)',
    description: 'Custom-made, high-quality, and authentic chura directly manufactured by experts with decades of experience.',
    image: '/images/legacy_store_1775740847406.png'
  },
  {
    icon: <History size={32} className="text-gold-500" />,
    title: 'सेल & रेंट (Sale & Rent)',
    description: 'Flexible options for everyone. Choose to buy premium outfits or rent our luxury collection for your special occasions.',
    image: '/images/hero_wedding_1775740066348.png'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-6 border-b-2 border-gold-400 inline-block pb-2">
              Our Collections & Services
            </h2>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto italic font-serif">
              "ठीक लगा लो कहना माना है जी" - Providing the best value and premium quality since 1948.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group flex flex-col sm:flex-row border border-stone-100"
            >
              <div className="sm:w-1/2 overflow-hidden h-64 sm:h-auto">
                <img 
                  src={feature.image} 
                  alt={feature.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8 sm:w-1/2 flex flex-col justify-center">
                <div className="mb-4 bg-primary-50 w-16 h-16 rounded-full flex items-center justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-serif font-bold text-stone-900 mb-4">{feature.title}</h3>
                <p className="text-stone-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
