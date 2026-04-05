import React from 'react';
import { motion } from 'motion/react';
import { MapPin, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: "H Block, Park View City",
    location: "Islamabad",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
    desc: "5 & 10 Marla residential plots starting from 11,000,000 PKR. Book today and start building your dream home."
  },
  {
    title: "Sector X, Faisal Town Phase 2",
    location: "Islamabad",
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&q=80&w=800",
    desc: "Newly launched Sector X offering a great investment opportunity for both homebuyers and investors. Invest today for a promising future."
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-nexus-gold font-bold tracking-widest uppercase text-sm mb-4 block">Featured Projects</span>
            <h2 className="text-4xl md:text-5xl font-serif text-nexus-blue">
              Our Iconic <span className="text-nexus-gold italic">Developments</span>
            </h2>
          </div>
          <a href="#" className="text-nexus-blue font-bold flex items-center gap-2 hover:text-nexus-gold transition-colors group">
            View All Projects <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-nexus-blue/80 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <MapPin size={12} className="text-nexus-gold" />
                  {project.location}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-serif text-nexus-blue mb-3">{project.title}</h3>
                <p className="text-gray-500 mb-6 line-clamp-2">
                  {project.desc}
                </p>
                <button className="w-full py-3 border border-nexus-blue text-nexus-blue font-bold rounded-xl hover:bg-nexus-blue hover:text-white transition-all duration-300">
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
