import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillsData = [
    {
      category: 'Frontend',
      skills: ['React', 'Vue', 'HTML', 'CSS', 'JavaScript', 'Tailwind'],
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Express'],
    },
    {
      category: 'Database',
      skills: ['MongoDB', 'SQL'],
    },
    {
      category: 'Tools',
      skills: ['Git', 'VS Code'],
    },
  ];

  return (
    <section id="skills" className="py-24 bg-gray-50/50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4">My Skills</h2>
          <div className="w-16 h-1 bg-purple-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillsData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm"
            >
              <h3 className="text-lg font-bold mb-6 text-black border-b border-gray-50 pb-4">
                {item.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-purple-accent/5 text-purple-accent text-sm font-medium rounded-lg border border-purple-accent/10 hover:bg-purple-accent hover:text-white transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
