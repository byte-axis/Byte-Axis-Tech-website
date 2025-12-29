import React from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="relative py-12 md:py-24 px-6 z-10 border-t border-white/10 bg-black/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8">
              Initiate <span className="text-blue-500">Contact</span>
            </h2>
            <p className="text-gray-400 mb-12 text-base md:text-lg">
              Ready to transcend the ordinary? Connect with our engineers to build the infrastructure of your future.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded border border-white/10">
                  <Mail className="text-blue-500" />
                </div>
                <div className="overflow-hidden">
                  <h4 className="text-lg font-bold">Email Interface</h4>
                  <p className="text-gray-400 text-sm md:text-base break-all">Byteaxistech.zw@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded border border-white/10">
                  <MapPin className="text-blue-500" />
                </div>
                <div>
                  <h4 className="text-lg font-bold">Base of Operations</h4>
                  <p className="text-gray-400 text-sm md:text-base">Harare, Zimbabwe</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded border border-white/10">
                  <Phone className="text-blue-500" />
                </div>
                <div>
                  <h4 className="text-lg font-bold">Secure Line</h4>
                  <p className="text-gray-400 text-sm md:text-base">+263 8677212381</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-6 md:p-10 relative"
          >
             {/* Decorative corner accents */}
             <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-blue-500" />
             <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-blue-500" />

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500">Identity</label>
                  <input type="text" className="w-full bg-black/50 border border-white/10 p-3 text-white focus:border-blue-500 focus:outline-none transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500">Organization</label>
                  <input type="text" className="w-full bg-black/50 border border-white/10 p-3 text-white focus:border-blue-500 focus:outline-none transition-colors" placeholder="Corp Inc." />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-500">Coordinates (Email)</label>
                <input type="email" className="w-full bg-black/50 border border-white/10 p-3 text-white focus:border-blue-500 focus:outline-none transition-colors" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-500">Transmission</label>
                <textarea rows={4} className="w-full bg-black/50 border border-white/10 p-3 text-white focus:border-blue-500 focus:outline-none transition-colors" placeholder="Describe your mission parameters..." />
              </div>
              <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 uppercase tracking-widest transition-all hover:scale-[1.02] flex items-center justify-center gap-2 group">
                Transmit Data
                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;