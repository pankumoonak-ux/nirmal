'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: "Do you offer wedding clothes on rent?",
    answer: "Yes, we offer a flexible rental service for our premium collection of bridal lehngas, sherwanis, and other wedding attire. You can look your best on your special day without the commitment of a full purchase."
  },
  {
    question: "Are you direct manufacturers of Chura?",
    answer: "Absolutely! We take pride in being direct manufacturers of authentic Chura. This allows us to provide custom designs, ensure the highest quality, and offer you the direct benefits of our traditional craftsmanship."
  },
  {
    question: "Where is Nirmal Prem Wedding Plaza located?",
    answer: "We are located at Gandhi Gate, Patel Nagar, Tohana, Haryana 125120. We have been serving from this location proudly since 1948."
  },
  {
    question: "Can I book a consultation or viewing?",
    answer: "Yes, we encourage you to visit our store to see our complete collection. For a personalized experience, you can call us at 098967 30300 to let us know you're visiting."
  },
  {
    question: "What does 'ठीक लगा लो कहना माना है जी' mean?",
    answer: "It is our core philosophy since 1948 reflecting our commitment to fair pricing and supreme customer satisfaction. We believe in providing the absolute best value without any bargaining stress."
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white border-t border-stone-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-stone-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-stone-600">Everything you need to know about our services, rentals, and collections.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border border-stone-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition bg-stone-50"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
              >
                <span className="font-bold font-serif text-lg text-stone-900">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="text-primary-600" />
                ) : (
                  <ChevronDown className="text-stone-400" />
                )}
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-stone-600 border-t border-stone-100 leading-relaxed bg-white">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
