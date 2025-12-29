import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Globe, Database, Shield, Bot, Cpu } from 'lucide-react';

const services = [
  {
    icon: <Globe className="w-8 h-8" />,
    title: "Web Evolution",
    desc: "Next-gen web applications built on React and WebGL for immersive experiences."
  },
  {
    icon: <Bot className="w-8 h-8" />,
    title: "AI Integration",
    desc: "Leveraging Gemini and large language models for intelligent automation."
  },
  {
    icon: <Database className="w-8 h-8" />,
    title: "Cloud Architecture",
    desc: "Scalable, serverless infrastructure designed for high-availability enterprise needs."
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Cyber Security",
    desc: "Advanced encryption and threat detection systems protecting your digital assets."
  },
  {
    icon: <Cpu className="w-8 h-8" />,
    title: "IoT Solutions",
    desc: "Connecting physical hardware to digital intelligence for smart ecosystems."
  },
  {
    icon: <Code2 className="w-8 h-8" />,
    title: "Custom DevOps",
    desc: "Streamlined CI/CD pipelines ensuring rapid and reliable software delivery."
  }
];

const Services = () => {
  return (
    <section id="services" className="relative py-12 md:py-24 px-6 z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 md:mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
              Core Capabilities
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
            Deploying futuristic tech stacks to solve modern business challenges.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative p-8 glass-panel overflow-hidden hover:bg-white/5 transition-all duration-300"
            >
              {/* Hover Glow Effect */}
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-blue-600/20 blur-3xl group-hover:bg-blue-500/30 transition-all duration-500" />
              
              <div className="relative z-10">
                <div className="mb-6 p-3 inline-flex items-center justify-center border border-blue-500/30 rounded-lg text-blue-400 group-hover:text-white group-hover:border-blue-400 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;