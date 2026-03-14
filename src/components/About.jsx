import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-gray-50/50">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl mb-6">About Me</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              I am a passionate Full-Stack Developer with a focus on building scalable web applications. My journey in tech started with a curiosity for how things work, which evolved into a career dedicated to crafting elegant solutions for complex problems.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              I specialize in the MERN stack, delivering robust backend services and interactive frontend experiences. My goal is to always write code that is not just functional, but clean and maintainable.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <span className="tag">MongoDB</span>
              <span className="tag">Express</span>
              <span className="tag">React</span>
              <span className="tag">Node.js</span>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square bg-purple-accent/5 rounded-2xl flex items-center justify-center p-8 border border-purple-accent/10">
              <div className="grid grid-cols-2 gap-4 w-full h-full">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
                  <span className="text-3xl font-bold text-purple-accent">3+</span>
                  <span className="text-sm text-gray-500 font-medium">Years Experience</span>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
                  <span className="text-3xl font-bold text-purple-accent">20+</span>
                  <span className="text-sm text-gray-500 font-medium">Projects Done</span>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
                  <span className="text-3xl font-bold text-purple-accent">15+</span>
                  <span className="text-sm text-gray-500 font-medium">Certifications</span>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
                  <span className="text-3xl font-bold text-purple-accent">100%</span>
                  <span className="text-sm text-gray-500 font-medium">Commitment</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
