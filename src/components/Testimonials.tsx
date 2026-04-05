import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Ahmed Hassan",
    role: "Property Investor",
    text: "Nexus Ideas helped me secure a prime spot in Gulberg Greens. Their consultancy is top-notch and they truly understand the Islamabad market dynamics.",
    rating: 5
  },
  {
    name: "Sarah Khan",
    role: "Homeowner",
    text: "The professionalism of the team at Nexus Ideas is unmatched. They made my first home buying experience smooth and stress-free.",
    rating: 5
  },
  {
    name: "Zubair Malik",
    role: "Business Owner",
    text: "Investing in their Business Square project was the best decision for my company. High ROI and excellent construction quality.",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-nexus-gold font-bold tracking-widest uppercase text-sm mb-4 block">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-serif text-nexus-blue">
            What Our <span className="text-nexus-gold italic">Clients</span> Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-3xl shadow-xl relative"
            >
              <Quote className="absolute top-6 right-8 text-nexus-gold/20" size={48} />
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-nexus-gold text-nexus-gold" />
                ))}
              </div>
              <p className="text-gray-600 mb-8 italic leading-relaxed">
                "{t.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-nexus-blue rounded-full flex items-center justify-center text-white font-bold">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-nexus-blue">{t.name}</h4>
                  <p className="text-xs text-gray-400 uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
