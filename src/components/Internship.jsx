import React from 'react';
import { motion } from 'framer-motion';
import internshipImage from '../assets/images/internship.jpg';

const Internship = () => {
  return (
    <section id="internship" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Internship Experience</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:w-1/2"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
              <img 
                src={internshipImage} 
                alt="Internship at Ocean Oasis" 
                className="w-full h-auto transform group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="md:w-1/2 bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Junior Data Science Intern</h3>
            <h4 className="text-xl text-primary font-medium mb-4">Ocean Oasis (Norway, Remote)</h4>
            
            <ul className="space-y-3 text-gray-600 dark:text-gray-300">
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                Processed real-time sensor data from wave-powered desalination buoy
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                Built Python pipelines for spectral analysis
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                Contributed to predictive ML model to forecast wave behavior
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                Created visualization dashboards & automated scripts
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Internship;
