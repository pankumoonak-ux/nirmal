'use client';

import { MapPin, Phone, Clock, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-stone-900 text-stone-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <span className="font-serif text-3xl font-bold text-white mb-6 block">
              Nirmal Prem
            </span>
            <p className="mb-6 leading-relaxed text-stone-400">
              1948 से भरोसे की दुकान। <br />
              शादी के कपड़े | एक्सेसरीज <br />
              सेल | रेंट | चूड़ा मैन्युफैक्चरर
            </p>
            <p className="italic text-gold-400 font-serif">"ठीक लगा लो कहना माना है जी"</p>
          </div>
          
          <div>
            <h3 className="text-white font-bold text-lg mb-6 uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#hero" className="hover:text-gold-400 transition">Home</a></li>
              <li><a href="#about" className="hover:text-gold-400 transition">About Us</a></li>
              <li><a href="#services" className="hover:text-gold-400 transition">Collections</a></li>
              <li><a href="#contact" className="hover:text-gold-400 transition">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-bold text-lg mb-6 uppercase tracking-wider">Services</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-gold-400" /> Wedding Clothes</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-gold-400" /> Bridal Accessories</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-gold-400" /> Chura Manufacturing</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-gold-400" /> Outfits on Rent</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6 uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <MapPin className="text-gold-400 mt-1 flex-shrink-0" size={20} />
                <span>
                  Gandhi Gate, Patel Nagar,<br />
                  Tohana, Haryana 125120
                </span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="text-gold-400 flex-shrink-0" size={20} />
                <div className="flex flex-col">
                  <a href="tel:09896730300" className="hover:text-white transition">098967 30300</a>
                  <a href="tel:9253130300" className="hover:text-white transition">92531 30300</a>
                  <a href="tel:9896730300" className="hover:text-white transition">98967 30300</a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <Clock className="text-gold-400 flex-shrink-0" size={20} />
                <span>Open Daily: 9:00 AM - 8:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-stone-500">
          <p>&copy; {new Date().getFullYear()} Nirmal Prem Wedding Plaza. All rights reserved.</p>
          <p className="mt-4 md:mt-0">1948 से भरोसे की दुकान</p>
        </div>
      </div>
    </footer>
  );
}
