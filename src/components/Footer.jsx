import React from 'react';
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Jeeva V</h2>
          <p className="text-gray-600 dark:text-gray-400">Full-stack Developer & AIML Engineer</p>
        </div>

        <div className="flex gap-6">
          <a 
            href="https://github.com/JeevaV2003" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-600 dark:text-gray-400 hover:text-black transition-colors"
          >
            <FaGithub size={24} />
          </a>
          <a 
            href="https://linkedin.com/in/jeeva-v-2003-/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors"
          >
            <FaLinkedin size={24} />
          </a>
          <a 
            href="https://www.instagram.com/jeevaravan8/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-600 dark:text-gray-400 hover:text-pink-600 transition-colors"
          >
            <FaInstagram size={24} />
          </a>
          <a 
            href="https://wa.me/916361154988" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-600 dark:text-gray-400 hover:text-green-500 transition-colors"
          >
            <FaWhatsapp size={24} />
          </a>
        </div>

        <div className="text-center md:text-right text-sm text-gray-500 dark:text-gray-400">
          <p>&copy; {new Date().getFullYear()} Jeeva V. All rights reserved.</p>
          <p>Built with React & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
