import React from 'react';
import { Facebook, Instagram, Linkedin, Twitter, ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-nexus-blue text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-nexus-gold rounded-full flex items-center justify-center text-nexus-blue font-bold text-xl">
                N
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-xl tracking-tight leading-none">
                  NEXUS IDEAS
                </span>
                <span className="text-[10px] tracking-[0.2em] font-medium uppercase text-nexus-gold">
                  The Next Generation
                </span>
              </div>
            </div>
            <p className="text-white/60 leading-relaxed">
              Redefining property investment in Pakistan with innovation, trust, and premium real estate solutions.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Linkedin, Twitter].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-nexus-gold hover:text-nexus-blue transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif mb-6 border-b border-white/10 pb-2 inline-block">Quick Links</h4>
            <ul className="space-y-4 text-white/60">
              {['Home', 'About Us', 'Our Services', 'Featured Projects', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-nexus-gold transition-colors flex items-center gap-2 group">
                    <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-serif mb-6 border-b border-white/10 pb-2 inline-block">Our Services</h4>
            <ul className="space-y-4 text-white/60">
              {['Development', 'Consultancy', 'Marketing', 'Investment Planning'].map((service) => (
                <li key={service}>
                  <a href="#" className="hover:text-nexus-gold transition-colors">{service}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-serif mb-6 border-b border-white/10 pb-2 inline-block">Newsletter</h4>
            <p className="text-white/60 mb-6 text-sm">Subscribe to get the latest investment opportunities.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email address"
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm outline-none focus:border-nexus-gold w-full"
              />
              <button className="bg-nexus-gold text-nexus-blue p-2 rounded-lg hover:bg-nexus-gold-light transition-colors">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-sm">
          <p>© 2024 Nexus Ideas | The Next Generation. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
