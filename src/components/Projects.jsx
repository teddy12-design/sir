import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured online store with payment integration and admin dashboard.',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      github: '#',
      live: '#',
    },
    {
      title: 'Task Management App',
      description: 'Collaborative tool for teams to manage projects and track time efficiently.',
      tags: ['React', 'Firebase', 'Tailwind'],
      github: '#',
      live: '#',
    },
    {
      title: 'AI Image Generator',
      description: 'Leveraging AI models to generate stunning visuals from text prompts.',
      tags: ['React', 'OpenAI API', 'Node.js'],
      github: '#',
      live: '#',
    },
  ];

  return (
    <section id="projects" className="py-24">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4">Featured Projects</h2>
          <div className="w-16 h-1 bg-purple-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="project-card flex flex-col"
            >
              <div className="flex-1">
                <h3 className="text-xl mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-6 line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center gap-4 border-t border-gray-50 pt-6">
                <a
                  href={project.github}
                  className="flex items-center gap-2 text-sm font-medium hover:text-purple-accent transition-colors"
                >
                  <Github size={18} /> Code
                </a>
                <a
                  href={project.live}
                  className="flex items-center gap-2 text-sm font-medium hover:text-purple-accent transition-colors"
                >
                  <ExternalLink size={18} /> Demo
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
