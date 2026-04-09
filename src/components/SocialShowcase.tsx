'use client';

import { motion } from 'framer-motion';
import { Play, Heart, MessageCircle } from 'lucide-react';

const feedItems = [
  {
    type: 'image',
    src: '/images/legacy_store_1775740847406.png',
    likes: '1.2k',
    comments: '45'
  },
  {
    type: 'video',
    src: '/images/wedding_lehenga_1775740164361.png',
    likes: '856',
    comments: '23'
  },
  {
    type: 'image',
    src: '/images/bridal_jewelry_1775740866091.png',
    likes: '2.4k',
    comments: '112'
  },
  {
    type: 'video',
    src: '/images/hero_wedding_1775740066348.png',
    likes: '945',
    comments: '34'
  }
];

export default function SocialShowcase() {
  return (
    <section className="py-24 bg-white border-t border-stone-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Profile Section */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-16">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-tr from-gold-400 to-primary-600 p-1 flex-shrink-0">
            <div className="w-full h-full bg-white rounded-full p-1">
              <div className="w-full h-full bg-stone-100 rounded-full overflow-hidden">
                <img src="/images/legacy_store_1775740847406.png" alt="Profile" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
              <h2 className="text-2xl font-bold text-stone-900">@nirmalprem_wedding_plaza</h2>
              <div className="flex gap-3 justify-center">
                <a href="https://www.instagram.com/nirmalprem_wedding_plaza/" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-2 bg-stone-900 text-white rounded-lg hover:bg-stone-800 transition font-medium text-sm">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg> Follow
                </a>
                <a href="https://www.facebook.com/nirmalprembridalchura/" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-2 bg-[#1877F2] text-white rounded-lg hover:bg-[#166fe5] transition font-medium text-sm">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg> Like
                </a>
              </div>
            </div>
            
            <div className="flex justify-center md:justify-start gap-8 mb-4">
              <div><span className="font-bold text-stone-900">456</span> <span className="text-stone-600">posts</span></div>
              <div><span className="font-bold text-stone-900">45.2k</span> <span className="text-stone-600">followers</span></div>
            </div>
            
            <div className="space-y-1">
              <h3 className="font-bold text-stone-900">Nirmal Prem Wedding Plaza</h3>
              <p className="text-stone-600">🛍 Wedding Outfits | Rentals | Chura Manufacturer</p>
              <p className="text-stone-600">✨ 1948 से भरोसे की दुकान</p>
              <p className="text-stone-600">📍 Gandhi Gate, Tohana</p>
            </div>
          </div>
        </div>

        {/* Grid Feed Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
          {feedItems.map((item, index) => (
            <motion.a 
              href="https://www.instagram.com/nirmalprem_wedding_plaza/"
              target="_blank"
              rel="noreferrer"
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative aspect-square bg-stone-100 group cursor-pointer overflow-hidden block"
            >
              <img 
                src={item.src} 
                alt={`Instagram Post ${index}`} 
                className="w-full h-full object-cover"
              />
              
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6 text-white font-medium">
                <div className="flex items-center gap-2">
                  <Heart size={20} className="fill-white" />
                  <span>{item.likes}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MessageCircle size={20} className="fill-white" />
                  <span>{item.comments}</span>
                </div>
              </div>

              {/* Video Icon if Reel/Video */}
              {item.type === 'video' && (
                <div className="absolute top-3 right-3 text-white drop-shadow-md">
                  <Play className="fill-white" size={24} />
                </div>
              )}
            </motion.a>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href="https://www.instagram.com/nirmalprem_wedding_plaza/" target="_blank" rel="noreferrer" className="inline-block px-8 py-3 text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-full font-medium transition-colors">
            View full gallery on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
