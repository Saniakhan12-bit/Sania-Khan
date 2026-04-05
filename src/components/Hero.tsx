import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=2000"
          alt="Islamabad Skyline"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-nexus-blue/70 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-r from-nexus-blue via-nexus-blue/40 to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1 rounded-full bg-nexus-gold/20 text-nexus-gold text-sm font-bold tracking-widest uppercase mb-6 border border-nexus-gold/30">
              Premium Real Estate Group
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight mb-6">
              Redefining <span className="text-nexus-gold italic">Property Investment</span> in Pakistan
            </h1>
            <p className="text-xl text-white/80 mb-10 leading-relaxed max-w-2xl">
              Nexus Ideas brings innovation to real estate development, consultancy, and project marketing. We turn your investment dreams into premium realities in the heart of Islamabad.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#projects"
                className="bg-nexus-gold hover:bg-nexus-gold-light text-nexus-blue px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all group shadow-xl"
              >
                View Projects
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center transition-all shadow-xl"
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-nexus-gold to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
