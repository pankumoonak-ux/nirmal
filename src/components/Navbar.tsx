'use client';

import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <span className="font-serif text-2xl md:text-3xl font-bold text-primary-800">
              Nirmal Prem
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#hero" className="text-stone-700 hover:text-primary-700 transition">Home</a>
            <a href="#about" className="text-stone-700 hover:text-primary-700 transition">About</a>
            <a href="#services" className="text-stone-700 hover:text-primary-700 transition">Services</a>
            <a href="#contact" className="text-stone-700 hover:text-primary-700 transition">Contact</a>
            <a 
              href="tel:09896730300"
              className="bg-primary-700 text-white px-6 py-2 rounded-full flex items-center gap-2 hover:bg-primary-800 transition shadow-md"
            >
              <Phone size={18} />
              <span>Call Us</span>
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-stone-700 hover:text-primary-700 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-stone-100 shadow-xl">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#hero" className="block px-3 py-2 text-stone-700 hover:text-primary-700 hover:bg-stone-50 rounded-md">Home</a>
            <a href="#about" className="block px-3 py-2 text-stone-700 hover:text-primary-700 hover:bg-stone-50 rounded-md">About</a>
            <a href="#services" className="block px-3 py-2 text-stone-700 hover:text-primary-700 hover:bg-stone-50 rounded-md">Services</a>
            <a href="#contact" className="block px-3 py-2 text-stone-700 hover:text-primary-700 hover:bg-stone-50 rounded-md">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
}
