'use client';

import { motion } from 'framer-motion';

const images = [
  { src: '/images/wedding_lehenga_1775740164361.png', alt: 'Premium Bridal Lehenga' },
  { src: '/images/hero_wedding_1775740066348.png', alt: 'Wedding Plaza Experience' },
  { src: '/images/bridal_jewelry_1775740866091.png', alt: 'Kundan Jewelry' },
  { src: '/images/legacy_store_1775740847406.png', alt: 'Our Legacy Store' },
  { src: '/images/wedding_lehenga_1775740164361.png', alt: 'Bridal Collection' },
  { src: '/images/hero_wedding_1775740066348.png', alt: 'Sherwani Collection' },
];

export default function Gallery() {
  return (
    <section className="py-24 bg-white border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl text-stone-900 font-serif font-bold mb-4">Our Stunning Masterpieces</h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Follow our collections and get inspired for your special day.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {images.map((img, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group overflow-hidden rounded-2xl aspect-[4/5] bg-stone-100 cursor-pointer shadow-sm hover:shadow-xl transition-all"
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-serif font-medium drop-shadow-md text-lg">{img.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
