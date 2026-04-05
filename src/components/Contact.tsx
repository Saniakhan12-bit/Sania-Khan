import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'motion/react';
import { Send, Phone, Mail, MapPin, Loader2, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

const Contact = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("https://formspree.io/f/xykbbqll", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        setIsSuccess(true);
        reset();
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        alert("Something went wrong. Please try again later.");
      }
    } catch (error) {
      alert("An error occurred. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Contact Info */}
          <div className="lg:w-1/2">
            <span className="text-nexus-gold font-bold tracking-widest uppercase text-sm mb-4 block">Contact Us</span>
            <h2 className="text-4xl md:text-5xl font-serif text-nexus-blue mb-8">
              Start Your <span className="text-nexus-gold italic">Investment</span> Journey
            </h2>
            <p className="text-gray-600 text-lg mb-12">
              Have questions about our projects or need expert investment advice? Our team is ready to help you make the right move in Islamabad's real estate market.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-nexus-blue/5 rounded-full flex items-center justify-center text-nexus-gold shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-nexus-blue mb-1">Our Office</h4>
                  <p className="text-gray-500">Chanab Center, G-7/2 Blue Area, Islamabad, Pakistan</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-nexus-blue/5 rounded-full flex items-center justify-center text-nexus-gold shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-nexus-blue mb-1">Phone</h4>
                  <p className="text-gray-500">+92 311 1777794</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-nexus-blue/5 rounded-full flex items-center justify-center text-nexus-gold shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-nexus-blue mb-1">Email</h4>
                  <p className="text-gray-500">info@nexusideas.pk</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-12 rounded-2xl overflow-hidden h-64 bg-gray-100 relative grayscale hover:grayscale-0 transition-all duration-500">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3319.281861343543!2d73.0645!3d33.71!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbf9c90000001%3A0x645e75776617437b!2sBlue%20Area%2C%20Islamabad%2C%20Pakistan!5e0!3m2!1sen!2s!4v1712345678901!5m2!1sen!2s"
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Form */}
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-nexus-blue p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-nexus-gold/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              
              <h3 className="text-2xl font-serif text-white mb-8">Get Investment Advice</h3>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label className="block text-white/60 text-sm font-medium mb-2">Full Name</label>
                  <input
                    {...register("name", { required: true })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-nexus-gold outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white/60 text-sm font-medium mb-2">Email Address</label>
                    <input
                      {...register("email", { required: true })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-nexus-gold outline-none transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 text-sm font-medium mb-2">Phone Number</label>
                    <input
                      {...register("phone", { required: true })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-nexus-gold outline-none transition-all"
                      placeholder="+92 300 0000000"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-white/60 text-sm font-medium mb-2">Message</label>
                  <textarea
                    {...register("message", { required: true })}
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-nexus-gold outline-none transition-all resize-none"
                    placeholder="I am interested in..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting || isSuccess}
                  className={cn(
                    "w-full font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all transform",
                    isSuccess 
                      ? "bg-green-500 text-white cursor-default" 
                      : "bg-nexus-gold hover:bg-nexus-gold-light text-nexus-blue hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed"
                  )}
                >
                  {isSubmitting ? (
                    <>
                      Sending...
                      <Loader2 size={18} className="animate-spin" />
                    </>
                  ) : isSuccess ? (
                    <>
                      Message Sent!
                      <CheckCircle2 size={18} />
                    </>
                  ) : (
                    <>
                      Get Investment Advice
                      <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
