'use client';

import { Send } from 'lucide-react';

export default function ContactLocation() {
  return (
    <section className="py-24 bg-stone-50 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-stone-900 mb-4">Visit Us or Get in Touch</h2>
          <p className="text-stone-600">We would love to help you find your dream wedding attire.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Map */}
          <div className="lg:w-1/2 h-[500px] border border-stone-200 rounded-2xl overflow-hidden shadow-lg bg-stone-200">
            <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13854.897097721868!2d75.8778401!3d29.6841262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39116dc25be54b4f%3A0xe54e6dd354f9a0c!2sGandhi%20Gate%2C%20Patel%20Nagar%2C%20Tohana%2C%20Haryana%20125120!5e0!3m2!1sen!2sin!4v1700543264426!5m2!1sen!2sin" 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen={false} 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Contact Form */}
          <div className="lg:w-1/2 bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-stone-100">
            <h3 className="text-2xl font-serif font-bold text-stone-900 mb-6">Send us a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-2">Full Name</label>
                  <input type="text" id="name" className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition" placeholder="Your Name" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-stone-700 mb-2">Phone Number</label>
                  <input type="tel" id="phone" className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition" placeholder="Your Phone" />
                </div>
              </div>
              
              <div>
                <label htmlFor="interest" className="block text-sm font-medium text-stone-700 mb-2">I am interested in</label>
                <select id="interest" className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition bg-white text-stone-700">
                  <option>Bridal Lehengas</option>
                  <option>Sherwanis</option>
                  <option>Wedding Outfit Rental</option>
                  <option>Chura Manufacturing</option>
                  <option>Bridal Jewelry/Accessories</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-2">Message</label>
                <textarea id="message" rows={4} className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition resize-none" placeholder="How can we help you?"></textarea>
              </div>

              <button className="w-full py-4 bg-primary-700 hover:bg-primary-800 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2 shadow-md">
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
