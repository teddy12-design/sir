import React from 'react';
import { Github, Linkedin, Mail, Instagram } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-12 border-t border-gray-100 dark:border-gray-800">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-xl font-bold tracking-tighter">
            Tewodros<span className="text-purple-accent">.</span>
          </div>

          <div className="flex gap-6">
            <a href="https://github.com/teddy12-design" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-accent transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/tewodros-hulgizie-aa70b838b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-accent transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="https://www.instagram.com/tovitaura?igsh=MWw0d2FvZDQ3aTJ0" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-accent transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="mailto:toshirohitsugaua@gmail.com" className="text-gray-400 hover:text-purple-accent transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        
          <div className="text-sm text-gray-400">
            &copy; {currentYear} Tewodros Worku. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
