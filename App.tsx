import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Navbar from './components/Navbar';
import Scene3D from './components/Scene3D';
import Services from './components/Services';
import Contact from './components/Contact';

function App() {
  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-blue-500 selection:text-white">
      {/* 3D Background - Lazy loaded to not block UI thread immediately */}
      <Suspense fallback={<div className="fixed inset-0 bg-black z-0" />}>
        <Scene3D />
      </Suspense>

      <Navbar />

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 md:px-6 text-center pt-20 md:pt-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-blue-500/20 blur-[80px] md:blur-[120px] rounded-full pointer-events-none" />
          
          <h2 className="text-blue-500 font-mono text-xs md:text-base tracking-[0.3em] mb-4 md:mb-6 uppercase">
            Architecting the Future
          </h2>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 md:mb-8 leading-[1.1] mix-blend-difference break-words">
            BYTE AXIS <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-gray-400 to-gray-600">
              TECHNOLOGIES
            </span>
          </h1>

          <p className="text-base md:text-xl text-gray-400 max-w-2xl mx-auto mb-8 md:mb-10 leading-relaxed font-light px-2">
            We fuse advanced 3D interfaces, AI-driven logic, and robust cloud infrastructure to build digital ecosystems that defy expectation.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <a 
              href="#contact"
              className="px-8 py-4 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-gray-200 transition-colors w-full sm:w-auto"
            >
              Start Project
            </a>
            <a 
              href="#services"
              className="px-8 py-4 border border-white/20 hover:border-white/50 hover:bg-white/5 backdrop-blur-sm text-white font-bold text-sm tracking-widest uppercase transition-all w-full sm:w-auto flex items-center justify-center gap-2 group"
            >
              Explore Solutions
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-widest text-gray-500">Scroll</span>
          <ChevronDown className="w-4 h-4 text-blue-500 animate-bounce" />
        </motion.div>
      </main>

      {/* Stats Section */}
      <section className="relative z-10 border-y border-white/10 bg-black/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 divide-x-0 md:divide-x divide-white/10">
          {[
            { label: 'Systems Online', value: '99.9%' },
            { label: 'Global Clients', value: '150+' },
            { label: 'Lines of Code', value: '2M+' },
            { label: 'Innovation Rate', value: '100%' },
          ].map((stat, idx) => (
            <div key={idx} className="p-6 md:p-8 text-center border-b border-white/10 md:border-b-0 even:border-l even:md:border-l-0 border-white/10">
              <div className="text-2xl md:text-4xl font-bold text-white mb-2 font-mono">{stat.value}</div>
              <div className="text-[10px] md:text-xs uppercase tracking-widest text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <Services />

      {/* Innovation/Feature Section */}
      <section id="innovation" className="relative py-12 md:py-24 px-6 z-10 overflow-hidden">
        <div className="absolute right-0 top-1/4 w-1/2 h-1/2 bg-blue-900/10 blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <motion.div
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
            <div className="w-full aspect-square relative rounded-2xl overflow-hidden border border-white/10 group">
               <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-black z-0" />
               <img 
                 src="https://picsum.photos/800/800?grayscale" 
                 alt="Future Tech" 
                 className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700 ease-out"
               />
               <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-24 h-24 md:w-32 md:h-32 border border-blue-500/50 rounded-full flex items-center justify-center animate-[spin_10s_linear_infinite]">
                    <div className="w-16 h-16 md:w-24 md:h-24 border border-white/30 rounded-full border-dashed" />
                 </div>
               </div>
            </div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Processing <br />
              <span className="text-blue-500">Infinite Possibilities</span>
            </h2>
            <p className="text-gray-400 text-base md:text-lg mb-8">
              At ByteAxis, we don't just write code; we architect reality. Our proprietary neural networks and distributed computing grids allow us to solve problems before they materialize.
            </p>
            <ul className="space-y-4">
              {['Predictive Algorithms', 'Quantum-Ready Encryption', 'Neural Interface Design'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-300 text-sm md:text-base">
                  <span className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_10px_#3b82f6]" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      <Contact />

      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-white/10 bg-black text-center px-4">
        <div className="flex items-center justify-center gap-2 mb-6 opacity-50 hover:opacity-100 transition-opacity">
           <div className="w-6 h-6 border border-white rounded-sm rotate-45" />
           <span className="text-xl font-bold tracking-widest brand-font">ByteAxis</span>
        </div>
        <p className="text-gray-600 text-xs md:text-sm">
          &copy; {new Date().getFullYear()} ByteAxis Technologies. All systems nominal.
        </p>
      </footer>
    </div>
  );
}

export default App;