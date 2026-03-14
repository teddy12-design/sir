import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-purple-accent/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-accent/5 rounded-full blur-3xl -z-10" />

      <div className="container-custom text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h1
            className="text-6xl md:text-8xl lg:text-9xl tracking-tighter mb-4 font-bold"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            TEWODROS <span> HULGIZIE </span>
          </motion.h1>

          <motion.h2
            className="text-xl md:text-3xl text-gray-600 font-medium mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Full-Stack Developer
          </motion.h2>

          <motion.p
            className="max-w-2xl mx-auto text-gray-500 text-lg md:text-xl mb-12 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            Crafting minimal, elegant, and high-performance web experiences with a focus on clean code and user-centric design.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <a href="#projects" className="btn-primary w-full sm:w-auto">
              View Projects
            </a>
            <a href="#contact" className="btn-secondary w-full sm:w-auto">
              Contact Me
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-400"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1.5,
          delay: 2,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      >
        <a href="#about" aria-label="Scroll down">
          <ArrowDown size={32} strokeWidth={1} />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
