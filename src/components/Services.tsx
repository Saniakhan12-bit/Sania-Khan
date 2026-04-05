import React from 'react';
import { motion } from 'motion/react';
import { Layout, Compass, Megaphone, BarChart3 } from 'lucide-react';

const services = [
  {
    icon: <Layout size={40} />,
    title: "Real Estate Development",
    desc: "Crafting iconic landmarks and premium residential spaces with world-class standards in Islamabad."
  },
  {
    icon: <Compass size={40} />,
    title: "Property Consultancy",
    desc: "Expert guidance on buying, selling, and managing properties to ensure maximum value for our clients."
  },
  {
    icon: <Megaphone size={40} />,
    title: "Project Marketing",
    desc: "Innovative marketing strategies that connect premium projects with the right investors globally."
  },
  {
    icon: <BarChart3 size={40} />,
    title: "Investment Planning",
    desc: "Data-driven investment roadmaps designed to secure your financial future through real estate."
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-nexus-blue relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-nexus-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-nexus-gold/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-nexus-gold font-bold tracking-widest uppercase text-sm mb-4 block"
          >
            Our Services
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif text-white mb-6"
          >
            Comprehensive Real Estate <span className="text-nexus-gold italic">Solutions</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/60 text-lg"
          >
            We provide a full spectrum of services to cater to the diverse needs of property investors and developers in Pakistan.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-nexus-gold/50 transition-all duration-500 hover:-translate-y-2"
            >
              <div className="text-nexus-gold mb-6 group-hover:scale-110 transition-transform duration-500">
                {service.icon}
              </div>
              <h3 className="text-xl font-serif text-white mb-4">{service.title}</h3>
              <p className="text-white/60 leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
