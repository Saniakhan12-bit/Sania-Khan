import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-nexus-gold selection:text-nexus-blue">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        
        {/* Why Choose Us Section - Inline for simplicity or could be separate */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="bg-nexus-blue rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-0 left-0 w-96 h-96 bg-nexus-gold rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
              </div>
              
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                  <span className="text-nexus-gold font-bold tracking-widest uppercase text-sm mb-4 block">Why Choose Us</span>
                  <h2 className="text-4xl md:text-5xl font-serif text-white mb-8 leading-tight">
                    Your Partner in <span className="text-nexus-gold italic">Strategic</span> Real Estate Growth
                  </h2>
                  <p className="text-white/70 text-lg mb-10">
                    We combine deep market knowledge with a commitment to excellence, ensuring every project we undertake meets the highest standards of quality and profitability.
                  </p>
                  <div className="space-y-6">
                    {[
                      "Expert Market Analysis & Insights",
                      "Transparent & Trustworthy Consultancy",
                      "Premium Development Standards",
                      "Proven Track Record of High ROI"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-4 text-white">
                        <div className="w-6 h-6 rounded-full bg-nexus-gold flex items-center justify-center text-nexus-blue">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        </div>
                        <span className="font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl text-center">
                      <div className="text-nexus-gold text-4xl font-bold mb-2">500+</div>
                      <div className="text-white/60 text-xs uppercase tracking-widest">Happy Clients</div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl text-center translate-x-4">
                      <div className="text-nexus-gold text-4xl font-bold mb-2">25+</div>
                      <div className="text-white/60 text-xs uppercase tracking-widest">Projects Done</div>
                    </div>
                  </div>
                  <div className="space-y-4 pt-8">
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl text-center">
                      <div className="text-nexus-gold text-4xl font-bold mb-2">10B+</div>
                      <div className="text-white/60 text-xs uppercase tracking-widest">Assets Managed</div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl text-center translate-x-4">
                      <div className="text-nexus-gold text-4xl font-bold mb-2">15+</div>
                      <div className="text-white/60 text-xs uppercase tracking-widest">Years Exp</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
