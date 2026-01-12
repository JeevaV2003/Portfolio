import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaPython, FaHtml5, FaCss3Alt, FaBootstrap, FaGitAlt, FaDatabase, FaChartLine, FaRobot } from 'react-icons/fa';
import { SiDjango, SiMongodb, SiTailwindcss, SiMysql, SiPandas, SiNumpy, SiScikitlearn, SiJavascript, SiTensorflow, SiOpenai, SiMui, SiDocker, SiRedux, SiAxios } from 'react-icons/si';

const skills = [
  { name: 'React', icon: FaReact },
  { name: 'Django', icon: SiDjango },
  { name: 'MongoDB', icon: SiMongodb},
  { name: 'HTML/CSS', icon: FaHtml5 },
  { name: 'Tailwind', icon: SiTailwindcss },
  { name: 'Bootstrap', icon: FaBootstrap},
  { name: 'Material UI', icon: SiMui },
  { name: 'MySQL', icon: SiMysql},
  { name: 'Git', icon: FaGitAlt},
  { name: 'Docker', icon: SiDocker },
  { name: 'NoSQL', icon: FaDatabase},
  { name: 'Python', icon: FaPython},
  { name: 'JavaScript', icon: SiJavascript},
  { name: 'Redux', icon: SiRedux },
  { name: 'Axios', icon: SiAxios },
  { name: 'Pandas', icon: SiPandas},
  { name: 'NumPy', icon: SiNumpy},
  { name: 'Matplotlib', icon: FaPython}, // Using Python icon as placeholder or generic chart icon
  { name: 'Scikit-Learn', icon: SiScikitlearn},
  { name: 'Deep Learning', icon: SiTensorflow },
  { name: 'Predictive Modeling', icon: FaChartLine },
  { name: 'NLP', icon: FaRobot },
  { name: 'LLM Integration', icon: SiOpenai },
  { name: 'REST API', icon: FaDatabase},
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-light dark:bg-dark transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Technical Skills</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-light dark:from-dark to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-light dark:from-dark to-transparent z-10"></div>
        
        <div className="flex">
          <motion.div 
            className="flex gap-8 py-4 px-4"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ 
              repeat: Infinity, 
              ease: "linear", 
              duration: 30 
            }}
          >
            {[...skills, ...skills].map((skill, index) => (
              <div 
                key={index} 
                className="flex items-center gap-3 px-6 py-3 bg-white dark:bg-gray-800 rounded-full shadow-md border border-gray-100 dark:border-gray-700 whitespace-nowrap min-w-max"
              >
                <skill.icon className="text-2xl text-primary" />
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200">{skill.name}</h4>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{skill.level}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
