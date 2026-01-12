import React from 'react';
import { motion } from 'framer-motion';
import profilePhoto from '../assets/images/profile.png';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-14 md:pt-16 bg-light dark:bg-dark transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row items-center">
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-primary font-semibold text-lg mb-2"
          >
            Hello, I'm
          </motion.h2>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4"
          >
            Jeeva V
          </motion.h1>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl md:text-3xl text-gray-600 dark:text-gray-300 mb-6"
          >
            Full-stack Developer & <span className="text-primary">AIML Engineer</span>
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-gray-600 dark:text-gray-400 text-lg mb-8 max-w-lg mx-auto md:mx-0"
          >
            Frontend dev building responsive web apps using React & Tailwind. Passionate about creating clean UI, scalable software, and data-driven solutions.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
          >
            <a 
              href="#contact" 
              className="px-8 py-3 bg-primary hover:bg-teal-600 text-white rounded-xl font-medium transition-all shadow-lg hover:shadow-primary/30"
            >
              Contact Me
            </a>
            <a 
              href="/resume.pdf" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-primary hover:text-primary dark:hover:text-primary rounded-xl font-medium transition-all"
            >
              Download CV
            </a>
          </motion.div>
        </div>
        
        <div className="md:w-1/2 flex justify-center relative">
          <div className="relative w-80 h-96 md:w-[28rem] md:h-[32rem] flex items-center justify-center">
            {/* Splash Background (Static) */}
            <div className="absolute w-[140%] h-[140%] -z-10 flex items-center justify-center">
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <path
                  fill="currentColor"
                  className="text-blue-500 dark:text-blue-600 transition-colors duration-300"
                  d="M42.7,-74.6C56.2,-68.3,68.6,-59.8,78.9,-49.2C89.2,-38.6,97.4,-25.9,98.6,-12.3C99.8,1.3,94,15.8,85.5,28.3C77,40.8,65.8,51.3,53.4,59.3C40.9,67.3,27.2,72.8,13,74.7C-1.2,76.5,-15.9,74.7,-29.6,70.1C-43.3,65.5,-56,58.1,-66.3,47.8C-76.6,37.5,-84.5,24.3,-87.3,10.1C-90.1,-4.1,-87.8,-19.3,-79.9,-32.1C-72,-44.9,-58.5,-55.3,-44.9,-61.7C-31.3,-68.1,-17.6,-70.5,-3.6,-70.7C10.4,-70.9,29.2,-80.9,42.7,-74.6Z"
                  transform="translate(100 100)"
                />
              </svg>
            </div>

            {/* Profile Image (Clean Frame) */}
            <div className="relative z-10 w-64 h-80 md:w-80 md:h-96 overflow-hidden shadow-xl" style={{ borderRadius: '40% 40% 30% 70% / 26% 30% 70% 30%' }}>
              <img 
                src={profilePhoto} 
                alt="Jeeva V" 
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
