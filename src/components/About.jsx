import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-12 md:py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:w-2/3 text-lg text-gray-600 dark:text-gray-300 leading-relaxed text-center md:text-left"
          >
            <p className="mb-6">
              I’m an <span className="text-primary font-semibold">AIML, BE Graduate (2025)</span> from East West Institute of Technology, Bangalore.
              I build modern full-stack applications, AI/ML models, and data-driven solutions.
            </p>
            <p>
              I am passionate about creating clean UI, scalable software, automation, and solving real-world problems.
              Whether it's crafting a pixel-perfect frontend with React & Tailwind or training a machine learning model with Python,
              I love bridging the gap between data and user experience.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
