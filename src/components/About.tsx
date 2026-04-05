import React from 'react';
import { motion } from 'motion/react';
import { Building2, Users, TrendingUp, ShieldCheck } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000"
                alt="Modern Office"
                className="w-full h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-nexus-gold/10 rounded-full -z-0 blur-3xl" />
            <div className="absolute top-10 -left-10 bg-nexus-blue p-8 rounded-2xl shadow-xl z-20 hidden md:block">
              <div className="text-nexus-gold text-4xl font-bold mb-1">15+</div>
              <div className="text-white/80 text-sm font-medium uppercase tracking-widest">Years of Excellence</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <span className="text-nexus-gold font-bold tracking-widest uppercase text-sm mb-4 block">About Nexus Ideas</span>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 text-nexus-blue leading-tight">
              Trusted Real Estate <span className="text-nexus-gold italic">Visionaries</span> in Islamabad
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Nexus Ideas is more than just a real estate company; we are architects of investment success. Based in the heart of Pakistan's capital, we specialize in identifying high-potential opportunities and delivering premium developments that redefine luxury living.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: <ShieldCheck className="text-nexus-gold" />, title: "Trusted Expertise", desc: "Decades of combined market experience." },
                { icon: <TrendingUp className="text-nexus-gold" />, title: "High ROI", desc: "Proven track record of profitable investments." },
                { icon: <Building2 className="text-nexus-gold" />, title: "Innovation", desc: "Modern architectural and marketing solutions." },
                { icon: <Users className="text-nexus-gold" />, title: "Client Focused", desc: "Personalized consultancy for every investor." },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="mt-1">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-nexus-blue mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
