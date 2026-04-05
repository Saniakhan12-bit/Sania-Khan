import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';
import { cn } from '../lib/utils';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        isScrolled ? 'glass-nav py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-nexus-gold rounded-full flex items-center justify-center text-nexus-blue font-bold text-xl">
            N
          </div>
          <div className="flex flex-col">
            <span className={cn("font-serif font-bold text-xl tracking-tight leading-none", isScrolled ? "text-nexus-blue" : "text-white")}>
              NEXUS IDEAS
            </span>
            <span className={cn("text-[10px] tracking-[0.2em] font-medium uppercase", isScrolled ? "text-nexus-gold" : "text-nexus-gold-light")}>
              The Next Generation
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-nexus-gold",
                isScrolled ? "text-nexus-blue" : "text-white"
              )}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-nexus-gold hover:bg-nexus-gold-light text-nexus-blue px-6 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105 shadow-lg"
          >
            Get Advice
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-nexus-gold"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-nexus-blue p-6 flex flex-col gap-4 md:hidden shadow-2xl"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white text-lg font-medium hover:text-nexus-gold transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="bg-nexus-gold text-nexus-blue px-6 py-3 rounded-xl text-center font-bold"
            >
              Contact Us
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
